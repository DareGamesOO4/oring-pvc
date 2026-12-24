import { createHash } from "node:crypto";
import { build } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
const dist = "dist/";
mkdirSync(dist, { recursive: true });
const bundle = (entry, out, extra = {}) =>
  build({
    entryPoints: [entry],
    bundle: true,
    minify: true,
    jsx: "automatic",
    jsxImportSource: "preact",
    target: "es2022",
    format: "iife",
    outfile: dist + out,
    ...extra,
  });
await bundle("client.jsx", "app.js");
await bundle("admin.jsx", "panel.js");
const assets = {};
const mime = {
  webp: "image/webp",
  js: "text/javascript",
  css: "text/css",
  svg: "image/svg+xml",
  png: "image/png",
  woff: "font/woff",
  webmanifest: "application/manifest+json",
};
const add = (path, prefix) =>
  (assets["/" + path] = [
    mime[path.split(".").pop()],
    readFileSync(prefix + path).toString("base64"),
  ]);
for (const file of ["app.js", "panel.js"]) add(file, dist);
for (const file of ["base.css", "sw.js", "admin.webmanifest"]) add(file, "");
for (const file of [
  "oring.svg",
  "oring.webp",
  "oring-share.png",
  "favicon.svg",
  ...["foto", "font", "partneri", "profili"].flatMap((d) =>
    readdirSync("../public/" + d)
      .filter((x) => /\.(webp|woff|png|svg)$/.test(x))
      .map((x) => d + "/" + x),
  ),
])
  add(file, "../public/");
writeFileSync(
  dist + "assets.js",
  "export const assets=" +
    JSON.stringify(assets) +
    "; export const revision=" +
    JSON.stringify(
      createHash("sha256")
        .update(JSON.stringify(assets))
        .digest("hex")
        .slice(0, 12),
    ),
);
await bundle("worker.jsx", "worker.js", {
  format: "esm",
  conditions: ["worker", "browser"],
});
