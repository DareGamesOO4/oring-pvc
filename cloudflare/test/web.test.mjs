import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { simulator } from "../simulator.mjs";
import { keys, defaults, products, ui, tr } from "../texts.js";

const host = "http://localhost";
async function instance(t, local = true) {
  const { mf, db } = await simulator({ local });
  t.after(() => mf.dispose());
  const req = async (path, body, cookie = "", origin = host) => {
    const headers = { Origin: origin, "X-Oring": "1", Cookie: cookie };
    if (body instanceof FormData || body instanceof Blob) {
      const serialized = new Response(body);
      headers["Content-Type"] = serialized.headers.get("Content-Type");
      body = new Uint8Array(await serialized.arrayBuffer());
    } else if (body && typeof body !== "string") body = JSON.stringify(body);
    const response = await mf.dispatchFetch(host + path, {
      method: body ? "POST" : "GET",
      redirect: "manual",
      headers,
      body,
    });
    return new Response(await response.arrayBuffer(), {
      status: response.status,
      headers: response.headers,
    });
  };
  const login = async (role) => {
    const r = await req("/api/login", "test-" + role);
    assert.equal(r.status, 200);
    return r.headers.get("Set-Cookie").split(";")[0];
  };
  const panel = async (cookie) =>
    (await req("/api/panel", undefined, cookie)).json();
  return { req, db, login, panel };
}
function form(rows = [], nonce = randomUUID()) {
  let data = new FormData();
  for (let [k, v] of Object.entries({
    name: "Test",
    phone: "+381600000000",
    locale: "de",
    consent: "on",
    nonce,
    rows: JSON.stringify(rows),
  }))
    data.set(k, v);
  return data;
}
test("all languages, catalog, route links, metadata and asset responses", async (t) => {
  const { req } = await instance(t);
  for (const [id, value] of Object.entries(ui))
    assert.equal(value.split("|").length, 5, id);
  for (const p of products)
    for (const l of keys) assert.ok(tr(p.title, l) && tr(p.body, l));
  const xml = await (await req("/sitemap.xml")).text();
  const routes = [...xml.matchAll(/<loc>http:\/\/localhost(.*?)<\/loc>/g)].map(
    (x) => x[1],
  );
  assert.equal(routes.length, 75);
  const card = await req("/oring-share.png");
  assert.equal(card.status, 200);
  assert.equal(card.headers.get("Content-Type"), "image/png");
  const png = Buffer.from(await card.arrayBuffer());
  assert.deepEqual(png, readFileSync("../public/oring-share.png"));
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  const logo = await req(defaults.logo);
  assert.match(logo.headers.get("Content-Type"), /^image\/svg\+xml/);
  assert.equal(await logo.text(), readFileSync("../public/oring.svg", "utf8"));
  assert.deepEqual(
    products.map((p) => p.id),
    [
      "pvc",
      "alu",
      "ulazna",
      "klizni",
      "roletne",
      "komarnici",
      "garaza",
      "sigurnosna",
      "sobna",
      "fasade",
    ],
  );
  const fields = Object.fromEntries(products.map((p) => [p.id, p.fields]));
  assert.deepEqual(fields.garaza.finish, fields.alu.finish);
  assert.deepEqual(fields.roletne.finish, fields.alu.finish);
  assert.deepEqual(Object.keys(fields.sigurnosna), ["size"]);
  assert.deepEqual(Object.keys(fields.garaza), ["option", "finish"]);
  assert.equal(fields.roletne.drive.length, 2);
  assert.equal(fields.roletne.option.length, 2);
  assert.equal(fields.komarnici.option.length, 3);
  for (const lang of keys) {
    const home = await (await req("/" + lang)).text();
    const hero = home.indexOf('class="hero"'),
      catalog = home.indexOf('id="ponuda"');
    assert.ok(hero >= 0 && hero < catalog);
    assert.ok(home.slice(hero, catalog).includes(tr(ui.since, lang)));
    assert.doesNotMatch(home.slice(hero, catalog), /Niš/);
    assert.ok(home.includes('href="/' + lang + '/radovi"'));
    assert.ok(home.includes(tr(ui.illustration, lang)));
    assert.doesNotMatch(home, /class="study"|<canvas/);
    assert.match(
      home.slice(hero, catalog),
      /<\/section>\s*<section class="wrap pad" $/,
    );
    assert.equal((home.match(/class="group"/g) || []).length, 10);
    assert.doesNotMatch(home, /ponuda-[0-3]/);
  }
  for (let n = 0; n < 4; n++) {
    const redirect = await req("/sr/ponuda-" + n);
    assert.equal(redirect.status, 301);
    assert.equal(redirect.headers.get("Location"), host + "/sr/ponuda");
  }
  for (let path of routes) {
    const r = await req(path);
    assert.equal(r.status, 200, path);
    const html = await r.text();
    assert.match(html, /<header>.*?<img[^>]*src="\/oring\.svg"/s, path);
    const [, lang, slug = ""] = path.split("/");
    const product = products.find((item) => item.id === slug);
    const image = host + (product?.image || "/oring-share.png");
    assert.ok(html.includes(`property="og:image" content="${image}"`), path);
    assert.ok(html.includes(`name="twitter:image" content="${image}"`), path);
    if (!slug) {
      assert.ok(
        html.includes(`rel="preload" as="image" href="${defaults.hero}"`),
      );
      assert.ok(html.includes('property="og:image:width" content="1200"'));
      assert.ok(html.includes('property="og:image:height" content="630"'));
    }
    for (const id of ["sigurnosna", "fasade"]) {
      if (slug === id || !slug || slug === "ponuda") {
        const { image } = products.find((item) => item.id === id);
        assert.ok(html.includes('src="' + image + '"'), path);
      }
    }
    if (slug === "radovi") {
      assert.ok(html.includes(tr(ui.preparing, lang)));
      assert.doesNotMatch(html, /class="group"/);
    }
    if (slug === "pvc") {
      for (const model of ["Carisma", "Elegant", "Legend"])
        assert.ok(html.includes(model));
      assert.match(html, /70 mm/);
      assert.match(html, /76 mm/);
      assert.match(html, /80 mm/);
      assert.doesNotMatch(html, /82 mm|Vision/);
      for (const coefficient of ["1.3", "0.93", "0.92"])
        assert.ok(
          html.includes(
            (lang === "en" ? coefficient : coefficient.replace(".", ",")) +
              " W/(m²·K)",
          ),
        );
    }
    if (slug === "alu")
      for (const model of ["H 5700", "T 6700", "T 7700", "PKS 6000"])
        assert.ok(html.includes(model));
    if (slug === "klizni") assert.doesNotMatch(html, /\b(PSK|HST)\b|90°/);
    if (["pvc", "alu", "klizni"].includes(slug)) {
      assert.match(html, /class="lever"/);
      assert.doesNotMatch(html, /class="sky"/);
      if (slug !== "klizni")
        assert.equal(html.match(/class="hinges"/g)?.length, 2);
    }
    const hasPhoto = ["sigurnosna", "fasade"].includes(slug);
    assert.equal(html.includes('class="photoDialog"'), hasPhoto, path);
    if (hasPhoto) assert.ok(html.includes(tr(ui.fullPhoto, lang)), path);
    const faq =
      html.split('class="wrap pad faq"')[1]?.split("</section>")[0] || "";
    if (["", "o-nama", "pvc", "alu", "ulazna", "klizni"].includes(slug)) {
      assert.ok(faq.includes(tr(ui.removal, lang)), path);
      assert.ok(faq.includes(tr(ui.removalHelp, lang)), path);
    }
    const glass = "<summary>" + tr(ui.glass, lang) + "</summary>";
    assert.ok(!faq.includes(glass), path);
    if (fields[slug]?.glass) assert.ok(html.includes(glass), path);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
    assert.equal((html.match(/hreflang=/g) || []).length, 6);
    assert.ok(!html.includes("test-owner"));
    assert.match(html, /rel="canonical"/);
  }
  for (const path of new Set([
    "/app.js",
    "/base.css",
    "/panel.js",
    defaults.logo,
    defaults.hero,
    ...products.map((p) => p.image),
    ...[
      "carisma",
      "elegant",
      "legend",
      "h5700",
      "t6700",
      "t7700",
      "pks6000",
    ].map((x) => "/profili/" + x + ".webp"),
  ]))
    assert.equal((await req(path)).status, 200, path);
  assert.equal((await req("/sr/not-found")).status, 404);
});
test("quick and detailed requests, duplicate retry, attachments and roles", async (t) => {
  const { req, login, panel } = await instance(t);
  const owner = await login("owner"),
    sales = await login("sales"),
    editor = await login("editor");
  assert.equal((await req("/api/panel")).status, 401);
  assert.equal(
    (await req("/api/inquiry", form(), "", "https://example.org")).status,
    403,
  );
  assert.equal((await req("/api/inquiry", form())).status, 201);
  const body = form([
    {
      id: "pvc",
      width: 111.5,
      height: 152,
      quantity: 2,
      profile: "1",
      hardware: "0",
    },
    { id: "sigurnosna", size: "0" },
    { id: "alu", brand: "0", profile: "4" },
    { id: "pvc", profile: "2" },
  ]);
  const pdf = Buffer.concat([
    Buffer.from("%PDF-1.4\n"),
    Buffer.alloc(1200000, 65),
  ]);
  body.append(
    "attachment",
    new Blob([pdf], { type: "application/pdf" }),
    "example.pdf",
  );
  const first = await req("/api/inquiry", body);
  assert.equal(first.status, 201);
  assert.deepEqual(
    await first.json(),
    await (await req("/api/inquiry", body)).json(),
  );
  const a = await panel(sales);
  assert.equal(a.leads.length, 2);
  assert.equal(a.staff, undefined);
  assert.equal(a.c, undefined);
  const [r] = a.leads;
  assert.match(r.openings[0], /111.5 × 152 cm.*6 komora.*MACO/);
  assert.match(r.openings[1], /90 × 202 cm/);
  assert.match(r.openings[0], /Elegant 76 mm/);
  assert.match(r.openings[2], /Aluris T 7700/);
  assert.match(r.openings[3], /Legend 80 mm/);
  const resource = "/api/private/" + r.files[0];
  assert.equal((await req(resource)).status, 401);
  assert.equal((await req(resource, undefined, editor)).status, 403);
  assert.equal((await req("/media/" + r.files[0])).status, 404);
  assert.equal((await panel(editor)).leads, undefined);
  const download = await req(resource, undefined, sales);
  assert.equal(download.status, 200);
  assert.deepEqual(Buffer.from(await download.arrayBuffer()), pdf);
  assert.equal(
    (await req("/api/status", { id: r.id, state: "U obradi" }, sales)).status,
    200,
  );
  assert.equal((await panel(owner)).leads[0].state, "U obradi");
  assert.equal((await req("/api/delete", { id: r.id }, sales)).status, 403);
  assert.equal((await req("/api/delete", { id: r.id }, owner)).status, 200);
  assert.equal((await req(resource, undefined, sales)).status, 404);
  assert.equal(
    (await req("/api/inquiry", form([{ id: "sigurnosna", size: "3" }]))).status,
    400,
  );
  const bad = form();
  bad.append(
    "attachment",
    new Blob(["invalid file example"], { type: "image/jpeg" }),
    "bad.jpg",
  );
  assert.equal((await req("/api/inquiry", bad)).status, 400);
  assert.equal(
    (await req("/api/inquiry", form(Array(11).fill({ id: "pvc" })))).status,
    400,
  );
});
test("owner, editor, drafts, publication, conflicts, restore and rotation", async (t) => {
  const { req, login, panel } = await instance(t);
  const owner = await login("owner"),
    sales = await login("sales"),
    editor = await login("editor");
  const c = {
    ...defaults,
    copy: { hero: "Test nacrt" },
    items: { pvc: { hidden: true, title: "skriveno" } },
  };
  const save = (who, rev, publish = false, restore) =>
    req("/api/save", { c, rev, publish, restore }, who);
  assert.equal((await save(sales, 0)).status, 403);
  assert.equal(
    (
      await req(
        "/api/save",
        { c: { ...c, email: "test@example.org" }, rev: 0 },
        editor,
      )
    ).status,
    403,
  );
  assert.equal((await save(editor, 0)).status, 200);
  assert.ok(!(await (await req("/sr")).text()).includes("Test nacrt"));
  assert.equal((await save(owner, 0, true)).status, 409);
  assert.equal((await save(owner, 1, true)).status, 200);
  const live = await (await req("/sr")).text();
  assert.ok(live.includes("Test nacrt") && !live.includes("skriveno"));
  assert.equal((await req("/sr/pvc")).status, 404);
  c.copy.hero = "drugi";
  assert.equal((await save(owner, 2, true)).status, 200);
  assert.equal((await save(owner, 3, false, 2)).status, 200);
  assert.equal((await panel(owner)).c.copy.hero, "Test nacrt");
  assert.ok((await (await req("/sr")).text()).includes("drugi"));
  assert.equal(
    (await req("/api/rotate", { key: randomUUID() + randomUUID() }, owner))
      .status,
    200,
  );
  assert.equal((await req("/api/panel", undefined, owner)).status, 401);
});
test("production fails closed without Turnstile configuration", async (t) => {
  const { req } = await instance(t, false);
  assert.equal((await req("/api/inquiry", form())).status, 503);
});
test("staged gallery assets and team access", async (t) => {
  const { req, panel, login } = await instance(t);
  const owner = await login("owner"),
    editor = await login("editor"),
    sales = await login("sales");
  const file = new Blob([readFileSync("../public/oring.webp")], {
    type: "image/webp",
  });
  const uploaded = await req("/api/upload", file, editor);
  assert.equal(uploaded.status, 200);
  const { url } = await uploaded.json();
  assert.equal((await req(url)).status, 404);
  assert.equal((await req(url, undefined, sales)).status, 404);
  assert.equal((await req(url, undefined, editor)).status, 200);
  const c = {
    ...defaults,
    projects: [
      {
        id: "projekat-" + randomUUID(),
        title: "Test",
        body: "",
        kind: "",
        year: "2026",
        place: "Niš",
        images: [url],
        product: "pvc",
        visible: true,
      },
    ],
  };
  assert.equal(
    (await req("/api/save", { c, rev: 0, publish: true }, editor)).status,
    200,
  );
  assert.equal((await req(url)).status, 200);
  const gallery = await req("/sr/radovi");
  assert.equal(gallery.status, 200);
  const published = await gallery.text();
  assert.ok(published.includes(c.projects[0].id));
  assert.ok(!published.includes(tr(ui.preparing, "sr")));
  const data = { label: "example@example.org", role: "sales" };
  assert.equal((await req("/api/team", data, editor)).status, 403);
  const { key } = await (await req("/api/team", data, owner)).json();
  const cookie = (await req("/api/login", key)).headers
    .get("set-cookie")
    .split(";")[0];
  assert.equal((await panel(cookie)).role, "sales");
  const remove = (await panel(owner)).staff.find(
    (x) => x.label === data.label,
  ).id;
  assert.equal((await req("/api/team", { remove }, owner)).status, 200);
  assert.equal((await req("/api/panel", undefined, cookie)).status, 401);
});
