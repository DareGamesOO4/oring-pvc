import {
  palette,
  defaults,
  keys,
  states,
  products,
  isAlurisModel,
  catalog,
  ui,
  tr,
} from "./texts";
import { buildPushHTTPRequest } from "@pushforge/builder";
import { createRemoteJWKSet, jwtVerify } from "jose";
const now = () => Date.now(),
  day = 86400000;
const result = (o, status = 200) =>
  Response.json(o, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
function check(ok, code = 400) {
  if (!ok) throw result({ error: code }, code);
}
const sha = async (s) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)),
    ),
    (n) => n.toString(16).padStart(2, "0"),
  ).join("");
const run = (db, q, ...p) => db.prepare(q).bind(...p);
const rows = async (q) => (await q.all()).results;
export async function config(db, draft = false) {
  const row = await db
    .prepare(
      "SELECT * FROM content " +
        (draft ? "" : "WHERE live=1 ") +
        "ORDER BY id DESC LIMIT 1",
    )
    .first();
  return {
    c: row ? { ...defaults, ...JSON.parse(row.data) } : { ...defaults },
    rev: row?.id || 0,
  };
}
const validEmail = (x) =>
  typeof x === "string" && /^[^\s@<>?&#]+@[^\s@<>?&#]+\.[^\s@<>?&#]+$/.test(x);
function validate(c) {
  check(
    c &&
      Object.keys(c).every((k) => Object.hasOwn(defaults, k)) &&
      Object.hasOwn(palette, c.theme) &&
      Array.isArray(c.projects) &&
      typeof c.email === "string" &&
      c.email.length < 151 &&
      validEmail(c.email) &&
      /^[+0-9 ()-]{6,35}$/.test(c.phone) &&
      (!c.second || /^[+0-9 ()-]{6,35}$/.test(c.second)) &&
      /^[\w.]{1,40}$/.test(c.ig),
  );
  const image = (u) =>
    typeof u === "string" &&
    /^\/(?:media\/[\da-f-]{36}|foto\/[a-z]+\.webp|oring\.webp)$/.test(u);
  const str = (s) => typeof s === "string" && s.length <= 10000;
  check(
    [c.hero, c.story].every(image) &&
      (c.logo === defaults.logo || image(c.logo)) &&
      [c.address, c.office, c.hours, c.hoursNote].every(str),
  );
  check(
    Object.values(c.copy).every(str) &&
      Object.keys(c.copy).every((k) => Object.hasOwn(ui, k)),
  );
  check(
    c.projects.every(
      (p) =>
        /^projekat-[a-f0-9-]+$/.test(p.id) &&
        [p.title, p.body, p.kind, p.place, p.year].every(str) &&
        (!p.visible || (p.images.length && p.title)) &&
        p.images.every(image) &&
        (!p.video || image(p.video)),
    ),
  );
  for (let [id, item] of Object.entries(c.items)) {
    check(
      (products.some((p) => p.id === id) || /^nov-[\da-f-]+$/.test(id)) &&
        Object.keys(item).every((k) =>
          ["title", "body", "image", "hidden", "group"].includes(k),
        ),
    );
  }
  const all = catalog({
    ...c,
    items: Object.fromEntries(
      Object.entries(c.items).map(([k, v]) => [k, { ...v, hidden: false }]),
    ),
  });
  check(
    catalog(c).length &&
      all.every(
        (p) =>
          str(p.title) &&
          p.title &&
          str(p.body) &&
          image(p.image) &&
          [0, 1, 2, 3].includes(p.group),
      ),
  );
}
async function limit(req, env, k, n, ttl) {
  const slot = Math.floor(now() / ttl),
    hash = await sha(
      [slot, k, req.headers.get("cf-connecting-ip") || "local"].join("/"),
    );
  const hit = await run(
    env.DB,
    "INSERT INTO throttle VALUES (?,1,?) ON CONFLICT(k) DO UPDATE SET count=count+1 RETURNING count",
    hash,
    (slot + 1) * ttl,
  ).first();
  check(hit.count <= n, 429);
}
async function actor(req, env) {
  const db = env.DB;
  if (env.ACCESS_DOMAIN && env.ACCESS_AUD) {
    try {
      const host = "https://" + env.ACCESS_DOMAIN;
      const { payload } = await jwtVerify(
        req.headers.get("Cf-Access-Jwt-Assertion") || "",
        createRemoteJWKSet(new URL("/cdn-cgi/access/certs", host)),
        { issuer: host, audience: env.ACCESS_AUD },
      );
      const email = payload.email.toLowerCase();
      if (env.OWNER_EMAIL?.toLowerCase() === email)
        return { role: "owner", id: "owner" };
      return await run(
        db,
        "SELECT id,role FROM staff WHERE label=?",
        email,
      ).first();
    } catch {
      return null;
    }
  }
  let s = req.headers
    .get("Cookie")
    ?.match(/(?:^|; )oring_session=([\da-f-]+)/)?.[1];
  return s
    ? run(
        db,
        "SELECT id,role FROM staff JOIN sessions ON staff.id=sessions.staff WHERE sid=? AND expiry>?",
        await sha(s),
        now(),
      ).first()
    : null;
}
async function fileBytes(f, privateFile) {
  const a = new Uint8Array(await f.arrayBuffer()),
    h = String.fromCharCode(...a.slice(0, 16));
  const mime = h.startsWith("\xff\xd8\xff")
    ? "image/jpeg"
    : h.startsWith("\x89PNG\r\n\x1a\n")
      ? "image/png"
      : h.startsWith("RIFF") && h.slice(8, 12) === "WEBP"
        ? "image/webp"
        : privateFile && h.startsWith("%PDF-")
          ? "application/pdf"
          : !privateFile && h.slice(4, 8) === "ftyp"
            ? "video/mp4"
            : "";
  check(mime && mime === f.type && a.length > 16);
  return { a, mime };
}
// D1 serializes bound BLOBs as JSON number arrays. Base64 chunks limit peak memory for large PDFs.
function encode(bytes) {
  if (bytes.toBase64) return bytes.toBase64();
  let s = "";
  for (let i = 0; i < bytes.length; i += 16384)
    s += String.fromCharCode(...bytes.subarray(i, i + 16384));
  return btoa(s);
}
export function decode(s) {
  if (typeof s !== "string") return new Uint8Array(s);
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s);
  const raw = atob(s),
    out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}
async function saveFile(env, file, owner = null) {
  const { a, mime } = file,
    db = env.DB,
    id = crypto.randomUUID(),
    storage = env.BUCKET ? "r2" : "db",
    type = owner ? "private" : "public";
  check(a.length <= (env.BUCKET ? 48000000 : 8388608), 413);
  if (storage === "r2") await env.BUCKET.put(type + "/" + id, a);
  let queries = [
    run(
      db,
      "INSERT INTO files VALUES(?,?,?,?,?,?,?)",
      id,
      owner,
      type,
      a.length,
      storage,
      now(),
      mime,
    ),
  ];
  if (storage === "db") {
    check(a.length <= 8 * 1024 * 1024, 413);
    for (let i = 0; i < a.length; i += 384000)
      queries.push(
        run(
          db,
          "INSERT INTO chunks VALUES(?,?,?)",
          id,
          i,
          encode(a.subarray(i, i + 384000)),
        ),
      );
  }
  return { id, queries };
}
async function readFile(req, env, id, priv) {
  const f = await run(
    env.DB,
    "SELECT * FROM files WHERE id=? AND type=?",
    id,
    priv ? "private" : "public",
  ).first();
  check(f, 404);
  let published = false;
  if (!priv) {
    const { c } = await config(env.DB),
      path = "/media/" + id;
    published =
      [c.hero, c.logo, c.story].includes(path) ||
      catalog(c).some((p) => p.image === path) ||
      c.projects.some(
        (p) => p.visible && (p.images.includes(path) || p.video === path),
      );
    if (!published) {
      const user = await actor(req, env);
      check(user && ["owner", "editor"].includes(user.role), 404);
    }
  }
  const h = {
    "Content-Type": f.mime,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": published ? "public,max-age=300" : "private,no-store",
    "Content-Security-Policy": "default-src 'none';sandbox",
  };
  if (priv)
    h["Content-Disposition"] =
      'attachment; filename="ORING-' + id + "." + f.mime.split("/")[1] + '"';
  const range = req.headers.get("Range");
  const partial = range && f.mime === "video/mp4";
  let start = 0,
    end = f.size - 1;
  if (partial) {
    const pair = /^bytes=(\d*)-(\d*)$/.exec(range);
    check(pair && (pair[1] || pair[2]), 416);
    if (pair[1]) {
      start = +pair[1];
      if (pair[2]) end = Math.min(end, +pair[2]);
    } else start = Math.max(0, f.size - Number(pair[2]));
    check(start <= end, 416);
    h["Content-Range"] = "bytes " + start + "-" + end + "/" + f.size;
  }
  if (f.mime === "video/mp4") h["Accept-Ranges"] = "bytes";
  let body;
  if (f.stored === "r2") {
    const r = await env.BUCKET.get(
      f.type + "/" + id,
      partial ? { range: { offset: start, length: end - start + 1 } } : {},
    );
    check(r, 404);
    body = r.body;
  } else {
    const first = Math.floor(start / 384000) * 384000;
    const parts = await rows(
      run(
        env.DB,
        "SELECT data FROM chunks WHERE file=? AND seq>=? AND seq<=? ORDER BY seq",
        id,
        first,
        end,
      ),
    );
    body = new Blob(parts.map((p) => decode(p.data))).slice(
      start - first,
      end - first + 1,
    );
  }
  return new Response(body, { status: partial ? 206 : 200, headers: h });
}
function number(id, created) {
  return (
    "ORING-" +
    new Date(created).getUTCFullYear() +
    "-" +
    String(id).padStart(4, "0")
  );
}
function details(r, c) {
  check(r && typeof r === "object");
  let p = catalog(c).find((x) => x.id === r.id);
  check(p);
  const dim = (k) => {
    const v = r[k];
    if (!v) return "";
    check(Number(v) > 0 && Number(v) <= 9999 && /^\d{1,4}(\.\d)?$/.test(v));
    return v;
  };
  if (p.id === "alu" && isAlurisModel(r.profile)) check(r.brand === "0");
  const lines = [tr(p.title, "sr")];
  if (!p.fields.size && (r.width || r.height))
    lines.push((dim("width") || "?") + " × " + (dim("height") || "?") + " cm");
  check(
    !r.quantity || (/^\d{1,4}$/.test(r.quantity) && Number(r.quantity) > 0),
  );
  lines.push((r.quantity || 1) + " kom.");
  for (const [k, opts] of Object.entries(p.fields)) {
    if (r[k] != null && r[k] !== "") {
      check(/^\d+$/.test(r[k]) && opts[r[k]]);
      lines.push(tr(ui[k], "sr") + " · " + tr(opts[r[k]], "sr"));
    }
  }
  if (r.extra) {
    check(typeof r.extra === "string" && r.extra.length <= 240);
    lines.push(r.extra);
  }
  return lines.join(" / ");
}
async function inquiry(req, env, ctx) {
  const db = env.DB;
  check(Number(req.headers.get("content-length")) < 9 * 1024 * 1024, 413);
  await limit(req, env, "inquiry", 8, 600000);
  let f;
  try {
    f = await req.formData();
  } catch {
    check(false);
  }
  const val = (k) => String(f.get(k) || "").trim();
  const nonce = val("nonce"),
    locale = val("locale"),
    d = {
      name: val("name"),
      phone: val("phone"),
      email: val("email"),
      area: val("area"),
      notes: val("notes"),
      type: val("type"),
      locale,
      files: [],
    };
  check(
    /^[a-f0-9-]{36}$/.test(nonce) &&
      keys.includes(locale) &&
      val("consent") === "on" &&
      !val("website") &&
      d.name &&
      d.name.length <= 80 &&
      d.notes.length <= 2000 &&
      d.area.length <= 100 &&
      d.type.length <= 10,
  );
  check(
    /^[0-9 +()./-]{6,32}$/.test(d.phone) &&
      d.phone.replace(/\D/g, "").length >= 6 &&
      (!d.email || (d.email.length <= 150 && validEmail(d.email))),
  );
  const existing = () =>
    run(db, "SELECT id,created FROM leads WHERE nonce=?", nonce).first();
  check(["", "home", "biz"].includes(d.type));
  const prev = await existing();
  if (prev) return result({ number: number(prev.id, prev.created) });
  if (env.TURN_SECRET) {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: env.TURN_SECRET,
          response: val("token"),
        }),
      },
    );
    const proof = await res.json();
    check(proof.success && proof.hostname === new URL(req.url).hostname, 403);
  } else check(env.LOCAL === "1", 503);
  const { c } = await config(db);
  let openings;
  try {
    openings = JSON.parse(val("rows"));
  } catch {
    check(false);
  }
  check(Array.isArray(openings) && openings.length <= 10);
  d.openings = openings.map((r) => details(r, c));
  const files = f.getAll("attachment").filter((x) => x.size);
  check(
    files.length <= 4 && files.reduce((s, f) => s + f.size, 0) <= 8388608,
    413,
  );
  const checked = await Promise.all(files.map((x) => fileBytes(x, true)));
  const statements = [];
  for (let item of checked) {
    let { id, queries } = await saveFile(env, item, nonce);
    statements.push(...queries);
    d.files.push(id);
  }
  const created = now();
  let lead;
  try {
    const batch = await db.batch([
      run(
        db,
        "INSERT INTO leads(nonce,data,created) VALUES(?,?,?) RETURNING id",
        nonce,
        JSON.stringify(d),
        created,
      ),
      ...statements,
    ]);
    lead = batch[0].results[0];
  } catch (e) {
    lead = await existing();
    if (!lead) throw e;
    return result({ number: number(lead.id, lead.created) });
  }
  const ref = number(lead.id, created);
  ctx.waitUntil(notify(env, c, lead.id, d, ref).catch(() => {}));
  return result({ number: ref }, 201);
}
async function notify(env, c, id, d, ref, retry = false) {
  if (!retry && env.VAPID_PRIVATE) {
    const subs = await rows(
      env.DB.prepare("SELECT data FROM subscriptions LIMIT 25"),
    );
    await Promise.allSettled(
      subs.map(async (s) => {
        const subscription = JSON.parse(s.data);
        const { endpoint, headers, body } = await buildPushHTTPRequest({
          privateJWK: JSON.parse(env.VAPID_PRIVATE),
          subscription,
          message: {
            payload: { title: "ORING", body: "Novi upit · " + ref },
            adminContact: "mailto:" + c.email,
          },
        });
        const r = await fetch(endpoint, {
          method: "POST",
          headers,
          body,
          redirect: "error",
        });
        if ([404, 410].includes(r.status))
          await run(
            env.DB,
            "DELETE FROM subscriptions WHERE endpoint=?",
            endpoint,
          ).run();
      }),
    );
  }
  if (!env.MAIL_KEY || !env.MAIL_FROM) return;
  const send = async (to, text, kind) => {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.MAIL_KEY,
        "Content-Type": "application/json",
        "Idempotency-Key": "oring-" + kind + "-" + id,
      },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: [to],
        subject: ref,
        reply_to: c.email,
        text,
      }),
    });
    check(r.ok, 502);
  };
  await send(c.email, "Upit " + ref + " čeka u panelu ORING.", "team");
  if (d.email)
    await send(d.email, tr(ui.success, d.locale) + " " + ref, "confirm");
  await run(env.DB, "UPDATE leads SET mail=1 WHERE id=?", id).run();
}
export async function scheduled(env) {
  const db = env.DB;
  await db.batch([
    run(db, "DELETE FROM throttle WHERE expiry<?", now()),
    run(db, "DELETE FROM sessions WHERE expiry<?", now()),
    run(
      db,
      "DELETE FROM stats WHERE day<?",
      new Date(now() - 365 * day).toISOString().slice(0, 10),
    ),
  ]);
  if (env.MAIL_KEY) {
    const { c } = await config(db);
    for (const r of await rows(
      run(
        db,
        "SELECT * FROM leads WHERE mail=0 AND created>? ORDER BY id DESC LIMIT 8",
        now() - day,
      ),
    ))
      await notify(
        env,
        c,
        r.id,
        JSON.parse(r.data),
        number(r.id, r.created),
        true,
      ).catch(() => {});
  }
}
const secureCookie = (v, age, env) =>
  "oring_session=" +
  v +
  "; HttpOnly; Path=/; SameSite=Strict; Max-Age=" +
  age +
  (env.LOCAL === "1" ? "" : "; Secure");
export async function api(req, env, ctx) {
  const { pathname: path, origin, searchParams } = new URL(req.url),
    db = env.DB,
    post = req.method === "POST";
  check(post || req.method === "GET", 405);
  if (post) check(req.headers.get("Origin") === origin, 403);
  if (path === "/api/stats" && post) {
    check(Number(req.headers.get("content-length")) <= 60, 413);
    const page = await req.text();
    check(
      products.some((p) => p.id === page) ||
        /^(o-nama|ponuda(-[0-3])?|upit|radovi|(?:nov|projekat)-[a-f0-9-]{36})$/.test(
          page,
        ),
    );
    await run(
      db,
      "INSERT INTO stats(day,page) VALUES(?,?) ON CONFLICT(day,page) DO UPDATE SET hits=hits+1",
      new Date().toISOString().slice(0, 10),
      page,
    ).run();
    return result({ ok: true });
  }
  if (post) check(req.headers.get("X-Oring") === "1", 403);
  if (path === "/api/inquiry" && post) return inquiry(req, env, ctx);
  if (path.startsWith("/media/"))
    return readFile(req, env, path.slice(7), false);
  if (path === "/api/login" && post) {
    check(!env.ACCESS_DOMAIN, 403);
    await limit(req, env, "login", 12, 600000);
    check(Number(req.headers.get("content-length")) <= 1024, 413);
    const hash = await sha((await req.text()).trim());
    const u = await run(
      db,
      "SELECT id FROM staff WHERE keyhash=?",
      hash,
    ).first();
    check(u, 401);
    const s = crypto.randomUUID() + crypto.randomUUID();
    await run(
      db,
      "INSERT INTO sessions VALUES (?,?,?)",
      await sha(s),
      u.id,
      now() + day,
    ).run();
    const r = result({ ok: true });
    r.headers.set("set-cookie", secureCookie(s, 86400, env));
    return r;
  }
  const u = await actor(req, env);
  check(u, 401);
  const owner = u.role === "owner",
    sales = owner || u.role === "sales",
    editor = owner || u.role === "editor";
  if (path === "/api/logout" && post) {
    const s =
      req.headers.get("Cookie")?.match(/oring_session=([\da-f-]+)/)?.[1] || "";
    await run(db, "DELETE FROM sessions WHERE sid=?", await sha(s)).run();
    const r = result({ ok: true });
    r.headers.set("set-cookie", secureCookie("", 0, env));
    return r;
  }
  if (path === "/api/panel") {
    const profile = {
      role: u.role,
      mail: !!(env.MAIL_FROM && env.MAIL_KEY),
      ai: !!env.AI,
      r2: !!env.BUCKET,
      push: env.VAPID_PUBLIC,
      access: !!env.ACCESS_DOMAIN,
    };
    if (editor)
      Object.assign(profile, await config(db, true), {
        versions: await rows(
          db.prepare(
            "SELECT id,ts FROM content WHERE live=1 ORDER BY id DESC LIMIT 15",
          ),
        ),
        stats: await rows(
          run(
            db,
            "SELECT page,sum(hits) AS visits FROM stats WHERE day>=? GROUP BY page ORDER BY visits DESC LIMIT 60",
            new Date(now() - 29 * day).toISOString().slice(0, 10),
          ),
        ),
      });
    if (owner)
      profile.staff = await rows(db.prepare("SELECT id,label,role FROM staff"));
    if (sales) {
      const { c } = await config(db);
      profile.contact = { email: c.email, phone: c.phone, address: c.address };
    }
    if (sales) {
      const before =
        Number(searchParams.get("before")) || Number.MAX_SAFE_INTEGER;
      const batch = await rows(
        run(
          db,
          "SELECT id,data,state,created,mail FROM leads WHERE id<? ORDER BY id DESC LIMIT 51",
          before,
        ),
      );
      profile.more = batch.length > 50;
      profile.newCount = (
        await db
          .prepare("SELECT COUNT(*) AS count FROM leads WHERE state='Nov'")
          .first()
      ).count;
      profile.leads = batch.slice(0, 50).map((r) => ({
        ...JSON.parse(r.data),
        ...r,
        data: undefined,
        number: number(r.id, r.created),
      }));
    }
    return result(profile);
  }
  if (path.startsWith("/api/private/")) {
    check(sales, 403);
    return readFile(req, env, path.split("/").pop(), true);
  }
  check(post, 405);
  if (path === "/api/upload") {
    check(editor, 403);
    check(
      Number(req.headers.get("content-length")) <=
        (env.BUCKET ? 48000000 : 8388608),
      413,
    );
    const { id, queries } = await saveFile(
      env,
      await fileBytes(await req.blob(), false),
    );
    await db.batch(queries);
    return result({ url: "/media/" + id });
  }
  check(Number(req.headers.get("content-length")) < 600000, 413);
  let v;
  try {
    v = await req.json();
  } catch {
    check(false);
  }
  check(v && typeof v === "object");
  if (path === "/api/rotate") {
    check(
      owner &&
        !env.ACCESS_DOMAIN &&
        typeof v.key === "string" &&
        /^[a-f0-9-]{72}$/.test(v.key),
      403,
    );
    await db.batch([
      run(db, "UPDATE staff SET keyhash=? WHERE id=?", await sha(v.key), u.id),
      run(db, "DELETE FROM sessions WHERE staff=?", u.id),
    ]);
  } else if (path === "/api/status") {
    check(sales && states.includes(v.state), 403);
    await run(db, "UPDATE leads SET state=? WHERE id=?", v.state, v.id).run();
  } else if (path === "/api/delete") {
    check(owner, 403);
    const attachments = await rows(
      run(
        db,
        "SELECT * FROM files WHERE owner=(SELECT nonce FROM leads WHERE id=?)",
        v.id,
      ),
    );
    for (const f of attachments)
      if (f.stored === "r2") await env.BUCKET.delete("private/" + f.id);
    await db.batch([
      run(
        db,
        "DELETE FROM files WHERE owner=(SELECT nonce FROM leads WHERE id=?)",
        v.id,
      ),
      run(db, "DELETE FROM leads WHERE id=?", v.id),
    ]);
  } else if (path === "/api/subscribe") {
    check(sales, 403);
    const host = new URL(v.endpoint);
    check(
      host.protocol === "https:" &&
        !host.port &&
        !host.username &&
        !host.password &&
        [
          "fcm.googleapis.com",
          "updates.push.services.mozilla.com",
          "web.push.apple.com",
          "wns2-par02p.notify.windows.com",
        ].includes(host.hostname) &&
        v.keys?.p256dh &&
        v.keys?.auth,
    );
    await run(
      db,
      "INSERT OR REPLACE INTO subscriptions VALUES(?,?,?)",
      v.endpoint,
      u.id,
      JSON.stringify(v),
    ).run();
  } else if (path === "/api/team") {
    check(owner, 403);
    if (v.remove) {
      check(v.remove !== "owner");
      await run(
        db,
        "DELETE FROM staff WHERE id=? AND role!='owner'",
        v.remove,
      ).run();
    } else {
      check(
        ["sales", "editor"].includes(v.role) &&
          validEmail(v.label) &&
          v.label.length < 150,
      );
      check(
        !(await run(
          db,
          "SELECT id FROM staff WHERE label=?",
          v.label.toLowerCase(),
        ).first()),
        409,
      );
      const key = crypto.randomUUID() + crypto.randomUUID();
      await run(
        db,
        "INSERT INTO staff VALUES(?,?,?,?)",
        crypto.randomUUID(),
        v.label.toLowerCase(),
        v.role,
        await sha(key),
      ).run();
      return result({ key: env.ACCESS_DOMAIN ? "" : key });
    }
  } else if (path === "/api/save") {
    check(editor, 403);
    const data = v.restore
      ? JSON.parse(
          (
            await run(
              db,
              "SELECT data FROM content WHERE live=1 AND id=?",
              v.restore,
            ).first()
          ).data,
        )
      : v.c;
    if (!owner) {
      const current = await config(db, true);
      for (let k of [
        "email",
        "phone",
        "second",
        "ig",
        "address",
        "office",
        "hours",
        "hoursNote",
        "logo",
        "theme",
        "motion",
        "serif",
        "hero",
        "story",
      ])
        check(data[k] === current.c[k], 403);
    }
    validate(data);
    const r = await run(
      db,
      "INSERT INTO content(data,live,ts) SELECT ?,?,? WHERE COALESCE((SELECT MAX(id) FROM content),0)=?",
      JSON.stringify(data),
      v.publish ? 1 : 0,
      now(),
      v.rev,
    ).run();
    check(r.meta.changes === 1, 409);
  } else if (path === "/api/translate") {
    check(editor && env.AI, 403);
    check(typeof v.text === "string" && v.text.length <= 4000);
    const translations = [v.text];
    for (const lang of ["English", "Croatian", "German", "Italian"]) {
      const out = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          {
            role: "system",
            content:
              "Translate the following Serbian window and door catalogue text into " +
              lang +
              ". Return translation only. Keep numbers, units, product codes and brand names unchanged.",
          },
          { role: "user", content: v.text },
        ],
        max_tokens: 1500,
      });
      check(out.response, 502);
      translations.push(out.response.replaceAll("|", "/").trim());
    }
    return result({ value: translations.join("|") });
  } else check(false, 404);
  return result({ ok: true });
}
