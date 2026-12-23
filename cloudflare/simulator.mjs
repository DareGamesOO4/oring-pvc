import { Miniflare } from "miniflare";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Only used by the local server and tests. No production resources are loaded.
export async function simulator({ local = true, port = 0 } = {}) {
  const mainModule = "dist/worker.js";
  const mf = new Miniflare({
    host: "127.0.0.1",
    port,
    cf: false,
    enableDevRegistry: false,
    workers: [
      {
        config: {
          name: "oring",
          compatibilityDate: "2026-04-01",
          manifest: {
            mainModule,
            modulesRoot: process.cwd(),
            modules: {
              [mainModule]: {
                type: "esm",
                contents: readFileSync(mainModule, "utf8"),
              },
            },
          },
          env: {
            DB: { type: "d1", id: "DB" },
            ...(local ? { LOCAL: { type: "text", value: "1" } } : {}),
          },
          exports: {},
        },
      },
    ],
  });
  try {
    const db = await mf.getD1Database("DB");
    await db.exec(readFileSync("schema.sql", "utf8").trim());
    for (const role of ["owner", "editor", "sales"])
      await db
        .prepare("INSERT INTO staff VALUES(?,?,?,?)")
        .bind(
          role,
          role,
          role,
          createHash("sha256")
            .update("test-" + role)
            .digest("hex"),
        )
        .run();
    return { mf, db };
  } catch (e) {
    await mf.dispose();
    throw e;
  }
}
