import { render } from "preact";
import { useState as state, useEffect as effect } from "preact/hooks";
import { Site } from "./site";
import {
  keys,
  ui,
  palette,
  products,
  states,
  groups,
  tr,
  catalog,
} from "./texts";
const request = async (route, data) => {
  const r = await fetch(
    "/api/" + route,
    data === undefined
      ? { cache: "no-store" }
      : {
          method: "POST",
          headers: { "X-Oring": "1" },
          body:
            typeof data === "string" || data instanceof Blob
              ? data
              : JSON.stringify(data),
        },
  );
  if (!r.ok)
    throw Error(
      {
        401: "Proverite pristupni ključ ili se prijavite ponovo.",
        409: "Sadržaj je u međuvremenu promenjen. Osvežite stranicu.",
        413: "Prevelika datoteka.",
        429: "Više pokušaja zaredom. Sačekajte nekoliko minuta.",
        403: "Funkcija nije dostupna za vaš nalog.",
      }[r.status] || "Proverite podatke i vezu pa pokušajte ponovo.",
    );
  return r.json();
};
const roles = { owner: "Vlasnik", editor: "Urednik", sales: "Prodaja" };
function Trans({ label, value = "", change, ai }) {
  const [busy, wait] = state(false);
  const vals = value.includes("|") ? value.split("|") : [value];
  const patch = (i, x) =>
    change(
      keys
        .map((_, j) => (j === i ? x.replaceAll("|", "/") : vals[j] || ""))
        .join("|"),
    );
  return (
    <details>
      <summary>{label}</summary>
      {keys.map((k, i) => (
        <label>
          {k.toUpperCase()}
          <textarea
            rows={2}
            value={vals[i] || ""}
            onInput={(e) => patch(i, e.target.value)}
          />
        </label>
      ))}
      {ai && (
        <button
          disabled={busy || !vals[0]}
          onClick={async () => {
            if (!confirm("Zameniti četiri prevoda novim predlogom?")) return;
            wait(true);
            try {
              change((await request("translate", { text: vals[0] })).value);
            } catch (e) {
              alert(e.message);
            } finally {
              wait(false);
            }
          }}
        >
          {busy ? "Prevodim…" : "Predloži prevode"}
        </button>
      )}
    </details>
  );
}
async function optimise(file) {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file),
    canvas = document.createElement("canvas");
  const ratio = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  canvas.width = Math.round(bitmap.width * ratio);
  canvas.height = Math.round(bitmap.height * ratio);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.88));
}
function Upload({
  done,
  video = false,
  multiple = false,
  label = "Fotografija",
}) {
  const [busy, set] = state(false);
  return (
    <label>
      {busy ? "Otpremam…" : label}
      <input
        type="file"
        accept={video ? "video/mp4" : "image/jpeg,image/webp,image/png"}
        multiple={multiple}
        disabled={busy}
        onChange={async (e) => {
          const el = e.target,
            files = Array.from(el.files);
          set(true);
          try {
            let urls = [];
            for (const f of files)
              urls.push(
                (await request("upload", video ? f : await optimise(f))).url,
              );
            if (urls.length) done(multiple ? urls : urls[0]);
          } catch (err) {
            alert(err.message);
          } finally {
            el.value = "";
            set(false);
          }
        }}
      />
    </label>
  );
}
async function subscribe(push) {
  if (!push || !("PushManager" in window))
    throw Error(
      "Nema podrške za obaveštenja. Na iPhone-u prvo dodajte panel na početni ekran.",
    );
  if ((await Notification.requestPermission()) !== "granted")
    throw Error("Potrebna je saglasnost za obaveštenja.");
  await navigator.serviceWorker.register("/sw.js");
  const sw = await navigator.serviceWorker.ready;
  const sub =
    (await sw.pushManager.getSubscription()) ||
    (await sw.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: push,
    }));
  await request("subscribe", sub.toJSON());
  alert("Obaveštenja su uključena.");
}
function Leads({ data, run, refresh, more }) {
  const [q, search] = state(""),
    [status, select] = state("");
  return (
    <>
      <div class="bar">
        <button onClick={() => run(refresh)}>Osveži upite</button>
        <button onClick={() => run(() => subscribe(data.push))}>
          Uključi obaveštenja
        </button>
      </div>
      {!data.mail && <p>Automatska e-pošta čeka povezivanje pošiljaoca.</p>}
      <div class="options">
        <label>
          Pretraga
          <input
            type="search"
            value={q}
            onInput={(e) => search(e.target.value)}
          />
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => select(e.target.value)}>
            <option value="">Svi upiti</option>
            {states.map((x) => (
              <option>{x}</option>
            ))}
          </select>
        </label>
      </div>
      {data.leads
        .filter(
          (r) =>
            (!status || r.state === status) &&
            JSON.stringify(r).toLowerCase().includes(q.toLowerCase()),
        )
        .map((r) => (
          <details class="lead" key={r.id}>
            <summary>
              {r.number} · {r.name} · {r.state}
            </summary>
            <div class="sheet">
              <div class="smallLogo">
                <img src="/oring.webp" width="100" alt="ORING" />
              </div>
              <p>
                ORING d.o.o. Niš · {data.contact.phone} · {data.contact.email}
                <br />
                {data.contact.address}
              </p>
              <h2>{r.number}</h2>
              <p>
                {new Date(r.created).toLocaleString("sr-Latn", {
                  timeZone: "Europe/Belgrade",
                })}{" "}
                · {r.locale.toUpperCase()} ·{" "}
                {r.type === "biz" ? "Investitor" : "Privatni kupac"}
              </p>
              <h3>
                {r.name} · {r.area}
              </h3>
              <p>
                <a href={"tel:" + r.phone}>{r.phone}</a>{" "}
                {r.email && <a href={"mailto:" + r.email}>{r.email}</a>}
              </p>
              {r.openings.map((x, i) => (
                <p>
                  {i + 1}. {x}
                </p>
              ))}
              <p>{r.notes}</p>
            </div>
            <div class="bar">
              {r.files.map((id, i) => (
                <a href={"/api/private/" + id}>Prilog {i + 1}</a>
              ))}
            </div>
            <label>
              Status upita
              <select
                value={r.state}
                onChange={(e) =>
                  run(async () => {
                    await request("status", {
                      id: r.id,
                      state: e.target.value,
                    });
                    await refresh();
                  })
                }
              >
                {states.map((x) => (
                  <option>{x}</option>
                ))}
              </select>
            </label>
            <p>
              {r.mail
                ? "Potvrđeno slanje e-pošte"
                : "Dostava e-pošte nije potvrđena"}
            </p>
            <div class="bar">
              <button
                onClick={(e) => {
                  const d = e.target.closest("details");
                  d.classList.add("print");
                  window.print();
                  d.classList.remove("print");
                }}
              >
                Štampaj / Sačuvaj kao PDF
              </button>
              {data.role === "owner" && (
                <button
                  onClick={() =>
                    confirm("Trajno obrisati upit i njegove priloge?") &&
                    run(async () => {
                      await request("delete", { id: r.id });
                      await refresh();
                    })
                  }
                >
                  Obriši upit
                </button>
              )}
            </div>
          </details>
        ))}
      {!data.leads.length && <p>Nema primljenih upita.</p>}
      {data.more && (
        <button onClick={() => run(more)}>Učitaj starije upite</button>
      )}
    </>
  );
}
function Panel() {
  const [pending, rotate] = state(""),
    [user, load] = state(),
    [tab, show] = state(""),
    [c, update] = state(),
    [dirty, mark] = state(false),
    [busy, wait] = state(false),
    [note, report] = state(""),
    [preview, peek] = state(false),
    [key, issue] = state("");
  async function run(fn) {
    if (busy) return;
    report("");
    wait(true);
    try {
      await fn();
    } catch (e) {
      report(e.message);
    } finally {
      wait(false);
    }
  }
  const refresh = async (force = false) => {
    const d = await request("panel");
    if (user?.leads && d.leads && user.leads.length > 50 && !force) {
      while (d.more && d.leads.length < user.leads.length) {
        const next = await request("panel?before=" + d.leads.at(-1).id);
        d.leads.push(...next.leads);
        d.more = next.more;
      }
    }
    load(dirty && !force ? { ...d, rev: user.rev } : d);
    if (!dirty || force) {
      update(d.c);
      mark(false);
    }
    if (!tab) show(d.role === "sales" ? "Upiti" : "Pregled");
  };
  effect(() => {
    refresh().catch(() => load(null));
  }, []);
  effect(() => {
    function leave(e) {
      if (dirty) {
        e.preventDefault();
        e.returnValue = true;
      }
    }
    window.addEventListener("beforeunload", leave);
    return () => window.removeEventListener("beforeunload", leave);
  }, [dirty]);
  if (user === undefined) return <p>Učitavanje…</p>;
  if (!user)
    return (
      <section class="login">
        <div class="smallLogo">
          <img width="100" src="/oring.webp" alt="ORING" />
        </div>
        <h2>Upravljanje sajtom</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            let v = e.target.elements.access.value;
            run(async () => {
              await request("login", v);
              await refresh();
            });
          }}
        >
          <label>
            Pristupni ključ
            <input
              type="password"
              name="access"
              autoComplete="current-password"
              required
            />
          </label>
          <button disabled={busy}>Prijavi se</button>
          <p role="status">{note}</p>
        </form>
      </section>
    );
  if (preview)
    return (
      <>
        <button class="leave" onClick={() => peek(false)}>
          Nazad na uređivanje
        </button>
        <Site c={c} lang="sr" slug="" preview />
      </>
    );
  const owner = user.role === "owner",
    edit = user.role !== "sales",
    sales = user.role !== "editor";
  const patch = (x) => {
    update((old) => ({ ...old, ...x }));
    mark(true);
  };
  const save = (publish = false, restore) =>
    run(async () => {
      await request("save", { rev: user.rev, c, publish, restore });
      await refresh(true);
      report(publish ? "Sajt je ažuriran." : "Nacrt je sačuvan.");
    });
  const field = (label, v, change) => (
    <label>
      {label}
      <input value={v || ""} onInput={(e) => change(e.target.value)} />
    </label>
  );
  const tx = (label, value, change) => (
    <Trans {...{ label, value, change, ai: user.ai }} />
  );
  const all = c
    ? catalog({
        ...c,
        items: Object.fromEntries(
          Object.entries(c.items).map(([id, x]) => [
            id,
            { ...x, hidden: false },
          ]),
        ),
      })
    : [];
  const groupSelect = (v, change) => (
    <label>
      Grupa
      <select value={v} onChange={(e) => change(+e.target.value)}>
        {groups.map((g, i) => (
          <option value={i}>{tr(g, "sr")}</option>
        ))}
      </select>
    </label>
  );
  return (
    <main class="panel">
      <div class="bar">
        <b>ORING · {roles[user.role]}</b>
        <button
          onClick={() =>
            run(async () => {
              if (dirty && !confirm("Odbaciti nesačuvane izmene?")) return;
              if ("serviceWorker" in navigator) {
                try {
                  const registration =
                    await navigator.serviceWorker.getRegistration();
                  const subscription =
                    await registration?.pushManager?.getSubscription();
                  if (subscription) await subscription.unsubscribe();
                } catch {}
              }
              await request("logout", {});
              mark(false);
              location.href = user.access ? "/cdn-cgi/access/logout" : "/admin";
            })
          }
        >
          Odjava
        </button>
      </div>
      <div class="bar">
        {[
          ...(edit
            ? [
                "Pregled",
                "Proizvodi",
                "Projekti",
                "Tekstovi",
                ...(owner ? ["Podešavanja", "Verzije"] : []),
              ]
            : []),
          ...(sales ? ["Upiti"] : []),
          ...(owner ? ["Tim"] : []),
        ].map((x) => (
          <button
            aria-pressed={tab === x}
            onClick={() => {
              show(x);
              report("");
              issue("");
              rotate("");
            }}
          >
            {x}
          </button>
        ))}
      </div>
      {edit && (
        <div class="bar save">
          <button onClick={() => peek(true)}>Pogledaj sajt</button>
          <button disabled={busy || !dirty} onClick={() => save()}>
            Sačuvaj nacrt
          </button>
          <button
            disabled={busy}
            onClick={() =>
              confirm("Objaviti sadržaj na svih pet jezika?") && save(true)
            }
          >
            Objavi
          </button>
          {dirty ? "Nesačuvane izmene" : ""}
        </div>
      )}
      <p role="status">{busy ? "Obrada…" : note}</p>
      <h2>{tab}</h2>
      {tab === "Pregled" && (
        <>
          <p>
            Otvaranja stranica u poslednjih 30 dana ·{" "}
            {user.stats.reduce((n, x) => n + x.visits, 0)}
          </p>
          {sales && <p>Novi upiti · {user.newCount}</p>}
          {user.stats.map((x) => (
            <p>
              {tr(all.find((a) => a.id === x.page)?.title || x.page, "sr")} ·{" "}
              {x.visits}
            </p>
          ))}
          <p>
            Slike i prilozi ·{" "}
            {user.r2 ? "Cloudflare R2" : "Cloudflare D1, do 8 MB po unosu"}
          </p>
          <p>
            Prevodi ·{" "}
            {user.ai
              ? "Predlozi su dostupni. Proverite ih pre objave."
              : "Ručno uređivanje"}
          </p>
        </>
      )}
      {tab === "Upiti" && (
        <Leads
          data={user}
          run={run}
          refresh={() => refresh()}
          more={async () => {
            const page = await request("panel?before=" + user.leads.at(-1).id);
            load({
              ...user,
              leads: [...user.leads, ...page.leads],
              more: page.more,
            });
          }}
        />
      )}
      {tab === "Tekstovi" &&
        Object.keys(ui).map((k) =>
          tx(tr(ui[k], "sr").slice(0, 65), c.copy[k] || ui[k], (v) =>
            patch({ copy: { ...c.copy, [k]: v } }),
          ),
        )}
      {tab === "Podešavanja" && (
        <>
          <div class="options">
            {Object.entries({
              phone: "Telefon 1",
              second: "Telefon 2",
              email: "E-pošta",
              ig: "Instagram bez @",
              address: "Salon i mapa",
              office: "Sedište",
              hours: "Vreme pon–sub",
            }).map(([k, v]) => field(v, c[k], (x) => patch({ [k]: x })))}
            <label>
              Paleta
              <select
                value={c.theme}
                onChange={(e) => patch({ theme: e.target.value })}
              >
                {Object.keys(palette).map((x) => (
                  <option>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Naslovi
              <select
                value={Number(c.serif)}
                onChange={(e) => patch({ serif: !!+e.target.value })}
              >
                <option value="0">Manrope</option>
                <option value="1">Georgia</option>
              </select>
            </label>
            <label>
              <input
                type="checkbox"
                checked={c.motion}
                onChange={(e) => patch({ motion: e.target.checked })}
              />{" "}
              Animacije
            </label>
            <Upload
              label="Naslovna fotografija"
              done={(hero) => patch({ hero })}
            />
            <Upload label="Slika firme" done={(story) => patch({ story })} />
            <Upload label="Logo" done={(logo) => patch({ logo })} />
          </div>
          {tx("Praznici i dopune radnog vremena", c.hoursNote, (hoursNote) =>
            patch({ hoursNote }),
          )}
        </>
      )}
      {tab === "Proizvodi" && (
        <>
          <button
            onClick={() =>
              patch({
                items: {
                  ...c.items,
                  ["nov-" + crypto.randomUUID()]: {
                    group: 0,
                    title: "Novi proizvod",
                    body: "",
                    hidden: true,
                    image: c.hero,
                  },
                },
              })
            }
          >
            ＋ Novi proizvod
          </button>
          {all.map((p) => {
            let item = c.items[p.id] || {},
              change = (x) =>
                patch({ items: { ...c.items, [p.id]: { ...item, ...x } } });
            return (
              <details key={p.id}>
                <summary>
                  {tr(p.title, "sr")} {item.hidden ? "· skriven" : ""}
                </summary>
                <label>
                  <input
                    type="checkbox"
                    checked={!item.hidden}
                    onChange={(e) => change({ hidden: !e.target.checked })}
                  />{" "}
                  Vidljivo
                </label>
                {groupSelect(p.group, (group) => change({ group }))}
                {tx("Naziv", p.title, (title) => change({ title }))}
                {tx("Opis i karakteristike", p.body, (body) =>
                  change({ body }),
                )}
                <Upload
                  label="Promeni sliku"
                  done={(image) => change({ image })}
                />
              </details>
            );
          })}
        </>
      )}
      {tab === "Projekti" && (
        <>
          <button
            onClick={() =>
              patch({
                projects: [
                  {
                    id: "projekat-" + crypto.randomUUID(),
                    title: "Novi projekat",
                    kind: "",
                    images: [],
                    year: String(new Date().getFullYear()),
                    place: "",
                    body: "",
                    product: "pvc",
                    visible: false,
                  },
                  ...c.projects,
                ],
              })
            }
          >
            ＋ Dodaj projekat
          </button>
          {c.projects.map((x) => {
            const change = (o) =>
              patch({
                projects: c.projects.map((y) =>
                  y.id === x.id ? { ...y, ...o } : y,
                ),
              });
            return (
              <details key={x.id}>
                <summary>
                  {tr(x.title, "sr")} {x.visible ? "" : "· skriven"}
                </summary>
                {tx("Naziv", x.title, (title) => change({ title }))}
                {tx("Opis, sistemi i boje", x.body, (body) => change({ body }))}
                {tx("Vrsta objekta", x.kind, (kind) => change({ kind }))}
                <div class="options">
                  {field("Grad i država", x.place, (place) =>
                    change({ place }),
                  )}
                  {field("Godina", x.year, (year) => change({ year }))}
                  <label>
                    Proizvod
                    <select
                      value={x.product}
                      onChange={(e) => change({ product: e.target.value })}
                    >
                      {all.map((p) => (
                        <option value={p.id}>{tr(p.title, "sr")}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div class="thumbs">
                  {x.images.map((url, i) => (
                    <div>
                      <img src={url} alt="" />
                      <button
                        onClick={() =>
                          change({
                            images: [url, ...x.images.filter((y) => y !== url)],
                          })
                        }
                      >
                        Prva
                      </button>
                      <button
                        onClick={() =>
                          change({ images: x.images.filter((y) => y !== url) })
                        }
                      >
                        Ukloni
                      </button>
                    </div>
                  ))}
                </div>
                <Upload
                  label="Slike radova"
                  multiple
                  done={(urls) => change({ images: [...x.images, ...urls] })}
                />
                <Upload
                  video
                  label="Video MP4"
                  done={(video) => change({ video })}
                />
                {x.video && (
                  <button onClick={() => change({ video: "" })}>
                    Ukloni video
                  </button>
                )}
                <label class="check">
                  <input
                    type="checkbox"
                    checked={x.compare}
                    onChange={(e) => change({ compare: e.target.checked })}
                  />{" "}
                  Prve dve slike su pre i posle
                </label>
                <label class="check">
                  <input
                    type="checkbox"
                    checked={x.visible}
                    disabled={!x.images.length && !x.visible}
                    onChange={(e) => change({ visible: e.target.checked })}
                  />{" "}
                  Imam dozvolu za prikaz i želim da projekat bude vidljiv
                </label>
                <button
                  onClick={() =>
                    confirm("Ukloniti projekat iz nacrta?") &&
                    patch({ projects: c.projects.filter((y) => y.id !== x.id) })
                  }
                >
                  Ukloni projekat
                </button>
              </details>
            );
          })}
        </>
      )}
      {tab === "Verzije" &&
        user.versions.map((v) => (
          <div>
            <button
              onClick={() =>
                confirm("Učitati stariju verziju kao novi nacrt?") &&
                save(false, v.id)
              }
            >
              Vrati u nacrt · {v.id} ·{" "}
              {new Date(v.ts).toLocaleString("sr-Latn")}
            </button>
          </div>
        ))}
      {tab === "Tim" && (
        <>
          {!user.access && (
            <details>
              <summary>Promena ključa vlasnika</summary>
              {pending ? (
                <>
                  <p>
                    Sačuvajte novi ključ pre aktivacije. Stari ključ prestaje da
                    važi i sve sesije vlasnika se zatvaraju.
                  </p>
                  <code>{pending}</code>
                  <div class="bar">
                    <button onClick={() => rotate("")}>Otkaži</button>
                    <button
                      onClick={() =>
                        confirm(
                          "Sačuvali ste novi ključ? Aktivirati ga i odjaviti vas?",
                        ) &&
                        run(async () => {
                          await request("rotate", { key: pending });
                          location.reload();
                        })
                      }
                    >
                      Aktiviraj ključ
                    </button>
                  </div>
                </>
              ) : (
                <button
                  disabled={dirty}
                  onClick={() =>
                    rotate(crypto.randomUUID() + crypto.randomUUID())
                  }
                >
                  Pripremi novi ključ vlasnika
                </button>
              )}
            </details>
          )}
          {user.staff.map((u) => (
            <p>
              {u.label} · {roles[u.role]}{" "}
              {u.role !== "owner" && (
                <button
                  onClick={() =>
                    confirm("Ukinuti pristup?") &&
                    run(async () => {
                      await request("team", { remove: u.id });
                      await refresh();
                    })
                  }
                >
                  Ukloni
                </button>
              )}
            </p>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              let fields = Object.fromEntries(new FormData(e.target));
              run(async () => {
                issue((await request("team", fields)).key);
                await refresh();
              });
            }}
          >
            <label>
              E-pošta zaposlenog
              <input required type="email" name="label" />
            </label>
            <label>
              Ovlašćenje
              <select name="role">
                <option value="sales">Prodaja</option>
                <option value="editor">Urednik</option>
              </select>
            </label>
            <button>Dodaj člana</button>
          </form>
          {key && (
            <p>
              Ključ se prikazuje samo sada. Podelite ga privatno.
              <br />
              <code>{key}</code>
            </p>
          )}
        </>
      )}
    </main>
  );
}
render(<Panel />, document.getElementById("root"));
