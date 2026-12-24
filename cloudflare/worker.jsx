import { renderToString } from "preact-render-to-string";
import { Site, title } from "./site";
import { decode, api, config, scheduled } from "./api";
import { keys, ui, tr, catalog } from "./texts";
import { assets, revision } from "./dist/assets.js";

const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const json = (x) => JSON.stringify(x).replaceAll("<", "\\u003c");
const text = (s, type = "text/plain", status = 200, headers = {}) =>
  new Response(s, {
    status,
    headers: { "content-type": type + "; charset=utf-8", ...headers },
  });
const html = (s, status = 200) =>
  text(s, "text/html", status, {
    "cache-control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Content-Security-Policy":
      "default-src 'self';script-src 'self' https://challenges.cloudflare.com;frame-src https://challenges.cloudflare.com https://www.google.com;style-src 'self' 'unsafe-inline';img-src 'self' blob: data:;connect-src 'self' https://challenges.cloudflare.com;frame-ancestors 'none';base-uri 'none';object-src 'none';form-action 'self'",
  });
const meta =
  '<meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/base.css?v=' +
  revision +
  '">';
function file(path) {
  const [type, b64] = assets[path];
  const data = decode(b64);
  return new Response(data, {
    headers: {
      "Content-Type": type,
      "Cache-Control": /\.(webp|woff)$/.test(path)
        ? "public,max-age=604800"
        : "no-cache",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
const route = (l, x) => "/" + l + (x ? "/" + x : "");
async function handle(req, env, ctx) {
  const url = new URL(req.url),
    { pathname: path, origin } = url;
  if (Object.hasOwn(assets, path)) return file(path);
  if (path.startsWith("/api/") || path.startsWith("/media/"))
    return api(req, env, ctx);
  if (!["GET", "HEAD"].includes(req.method))
    return text("405", "text/plain", 405);
  if (path === "/robots.txt")
    return text(
      "User-agent: *\nDisallow: /admin\nDisallow: /api/\nSitemap: " +
        origin +
        "/sitemap.xml",
    );
  if (path === "/admin" || path === "/admin/")
    return html(
      '<!doctype html><html lang="sr-Latn"><head>' +
        meta +
        '<meta name="robots" content="noindex,nofollow"><link rel="manifest" href="/admin.webmanifest"><title>ORING · Administracija</title></head><body><div id="root"></div><script src="/panel.js?v=' +
        revision +
        '" defer></script></body></html>',
    );
  if (path === "/") {
    const saved = req.headers
      .get("Cookie")
      ?.match(/(?:^|; *)oring_lang=([a-z]{2})(?:;|$)/)?.[1];
    return new Response(null, {
      status: 302,
      headers: {
        Location: origin + "/" + (keys.includes(saved) ? saved : "sr"),
        "Cache-Control": "private,no-store",
      },
    });
  }
  if (path.endsWith("/"))
    return Response.redirect(origin + path.slice(0, -1), 301);
  const [, lang, slug = "", ...extra] = path.split("/");
  if (path !== "/sitemap.xml" && (!keys.includes(lang) || extra.length))
    return text("404", "text/plain", 404);
  if (/^ponuda-[0-3]$/.test(slug))
    return Response.redirect(origin + route(lang, "ponuda"), 301);
  const { c } = await config(env.DB);
  c.projects = c.projects.filter((x) => x.visible);
  c.items = Object.fromEntries(
    Object.entries(c.items).map(([id, v]) => [
      id,
      v.hidden ? { hidden: true } : v,
    ]),
  );
  const items = catalog(c),
    slugs = [
      "",
      "o-nama",
      "ponuda",
      "upit",
      ...items.map((x) => x.id),
      "radovi",
      ...c.projects.map((x) => x.id),
    ];
  if (path === "/sitemap.xml")
    return text(
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        keys
          .flatMap((l) =>
            slugs.map(
              (x) => "<url><loc>" + origin + route(l, x) + "</loc></url>",
            ),
          )
          .join("") +
        "</urlset>",
      "application/xml",
    );
  if (!slugs.includes(slug))
    return html(
      "<!doctype html>" +
        meta +
        '<main class="wrap pad"><h1>404</h1><a href="/' +
        lang +
        '">← ORING</a></main>',
      404,
    );
  if (!slug)
    ctx.waitUntil(
      env.DB.prepare(
        "INSERT INTO stats(day,page) VALUES(?, 'ORING') ON CONFLICT(day,page) DO UPDATE SET hits=hits+1",
      )
        .bind(new Date().toISOString().slice(0, 10))
        .run(),
    );
  const props = { c, lang, slug, sitekey: env.TURN_SITEKEY || "" };
  const content = renderToString(<Site {...props} />),
    name = esc(title(c, lang, slug)),
    current =
      items.find((x) => x.id === slug) || c.projects.find((x) => x.id === slug);
  const desc = esc(
    tr(current?.body || c.copy.story || ui.story, lang).slice(0, 190),
  );
  const pageUrl = origin + route(lang, slug);
  const photo = current?.image || current?.images?.[0];
  const shareImage = esc(origin + (photo || "/oring-share.png"));
  const imageAlt = photo ? esc(tr(current.title, lang)) : "ORING";
  const social = [
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="ORING">',
    `<meta property="og:url" content="${pageUrl}">`,
    `<meta property="og:title" content="${name}">`,
    `<meta property="og:description" content="${desc}">`,
    `<meta property="og:image" content="${shareImage}">`,
    `<meta property="og:image:alt" content="${imageAlt}">`,
    ...(photo
      ? []
      : [
          '<meta property="og:image:type" content="image/png">',
          '<meta property="og:image:width" content="1200">',
          '<meta property="og:image:height" content="630">',
        ]),
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:image" content="${shareImage}">`,
    `<meta name="twitter:image:alt" content="${imageAlt}">`,
  ].join("");
  const alt = keys
    .concat("x-default")
    .map(
      (l) =>
        '<link rel="alternate" hreflang="' +
        l +
        '" href="' +
        origin +
        route(l === "x-default" ? "sr" : l, slug) +
        '">',
    )
    .join("");
  const business = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "ORING d.o.o. Niš",
    telephone: c.phone,
    email: c.email,
    foundingDate: "2001",
    address: c.address,
    url: origin + route(lang, ""),
    image: origin + c.hero,
    sameAs: ["https://www.instagram.com/" + c.ig + "/"],
  };
  return html(
    '<!doctype html><html lang="' +
      (lang === "sr" ? "sr-Latn" : lang) +
      '"><head>' +
      meta +
      "<title>" +
      name +
      '</title><meta name="description" content="' +
      desc +
      '">' +
      social +
      '<link rel="canonical" href="' +
      pageUrl +
      '">' +
      alt +
      '<link rel="preload" as="image" href="' +
      (photo || c.hero) +
      '"><script type="application/ld+json">' +
      json(business) +
      '</script></head><body id="top"><div id="root">' +
      content +
      '</div><script id="props" type="application/json">' +
      json(props) +
      '</script><script defer src="/app.js?v=' +
      revision +
      '"></script></body></html>',
  );
}
export default {
  async fetch(req, env, ctx) {
    try {
      return await handle(req, env, ctx);
    } catch (e) {
      if (e instanceof Response) return e;
      console.error("ORING", e.name, String(e.message).slice(0, 110));
      return Response.json({ error: "unavailable" }, { status: 503 });
    }
  },
  async scheduled(event, env) {
    await scheduled(env);
  },
};
