import { useState as state, useEffect as effect, useRef } from "preact/hooks";
import {
  languages,
  defaults,
  keys,
  tr,
  ui,
  swatches,
  pvcProfiles,
  aluProfiles,
  isAlurisModel,
  catalog,
  palette,
} from "./texts.js";
const partners = [
  ["Deceuninck – Inoutic", "deceuninck.svg", "https://www.deceuninck.hr/"],
  ["Aluris", "aluris.png", "https://aluris.rs/"],
  ["Alumil", "alumil.webp", "https://www.alumil.com/serbia"],
  ["MACO", "maco.svg", "https://www.maco.eu/en-GB"],
  ["Vorne", "vorne.svg", "https://www.vorne.com.tr/en"],
];
function Partners({ t }) {
  return (
    <section class="partners wrap" aria-label={t("partners")}>
      <h2>{t("partners")}</h2>
      <div>
        {partners.map(([name, file, href], i) => (
          <a
            key={file}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
          >
            <img src={"/partneri/" + file} alt={name} loading="lazy" />
            {!i && <span>Inoutic</span>}
          </a>
        ))}
      </div>
    </section>
  );
}
export const arrow = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width="20"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
  >
    <path d="M3 12h17M13 5l7 7-7 7" />
  </svg>
);
const tel = (s) => s.replace(/[^+0-9]/g, "").replace(/^0(?!0)/, "+381");
const link = (l, id = "") => "/" + l + (id ? "/" + id : "");
const dict = (c, l) => (k) => tr(c.copy[k] || ui[k] || k, l);
export function Site({ c, lang, slug, sitekey, preview }) {
  const [mapOpen, showMap] = state(false);
  const [l, setLang] = state(lang),
    [page, go] = state(slug),
    [menu, toggle] = state(false),
    [dark, night] = state(false),
    [suggest, offer] = state(""),
    [chosen, pick] = state({}),
    [rows, edit] = state([]),
    [detail, choose] = state(false);
  const t = dict(c, l),
    name = (x) => tr(x, l),
    items = catalog(c),
    p = items.find((x) => x.id === page),
    projects = c.projects.filter((x) => x.visible),
    proj = projects.find((x) => x.id === page);
  const navigate = (to, lc = l, replace = false) => {
    toggle(false);
    go(to);
    setLang(lc);
    if (!preview) {
      history[replace ? "replaceState" : "pushState"]({}, "", link(lc, to));
      if (!replace) window.scrollTo({ top: 0, behavior: "instant" });
    }
  };
  function locale(code) {
    if (!keys.includes(code)) return;
    offer("");
    try {
      if (!preview) {
        localStorage.lang = code;
        document.cookie =
          "oring_lang=" + code + ";Path=/;SameSite=Lax;Max-Age=31536000";
      }
    } catch {}
    navigate(page, code, true);
  }
  effect(() => {
    const pop = () => {
      let [, x, y] = location.pathname.split("/");
      setLang(keys.includes(x) ? x : lang);
      go(y || "");
      toggle(false);
    };
    const close = (e) => {
      if (
        e.key === "Escape" ||
        (e.type === "click" && !e.target.closest("header"))
      )
        toggle(false);
    };
    try {
      night(
        localStorage.dark === "true" ||
          (!localStorage.dark &&
            matchMedia("(prefers-color-scheme:dark)").matches),
      );
      const lc = localStorage.lang ? l : navigator.language.split("-")[0];
      if (!preview && !slug && location.hash) {
        const legacy = {
          galerija: "radovi",
          "o-nama": "o-nama",
          ponude: "upit",
          kontaktForma: "upit",
        };
        const hash = location.hash.slice(1);
        if (Object.hasOwn(legacy, hash) || items.some((x) => x.id === hash))
          navigate(Object.hasOwn(legacy, hash) ? legacy[hash] : hash, l, true);
      }
      if (!preview && lc !== l && keys.includes(lc) && !localStorage.dismissed)
        offer(lc);
    } catch {}
    window.addEventListener("popstate", pop);
    document.addEventListener("keydown", close);
    document.addEventListener("click", close);
    return () => {
      window.removeEventListener("popstate", pop);
      document.removeEventListener("keydown", close);
      document.removeEventListener("click", close);
    };
  }, []);
  effect(() => {
    if (preview) return;
    document.documentElement.lang = l === "sr" ? "sr-Latn" : l;
    document.title = title(c, l, page);
    document
      .querySelectorAll("link[hreflang],link[rel=canonical]")
      .forEach(
        (a) =>
          (a.href = link(
            keys.includes(a.hreflang)
              ? a.hreflang
              : a.hreflang === "x-default"
                ? "sr"
                : l,
            page,
          )),
      );
  }, [l, page]);
  effect(() => {
    if (!preview && page)
      fetch("/api/stats", { method: "POST", body: page }).catch(() => {});
  }, [page]);
  const A = ({ to = "", children, ...props }) => (
    <a
      href={link(l, to)}
      {...props}
      onClick={(e) => {
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          navigate(to);
        }
      }}
    >
      {children}
    </a>
  );
  function quote(product) {
    if (product && rows.length < 10) {
      edit([...rows, { id: product.id, ...chosen[product.id] }]);
      choose(true);
    }
    navigate("upit");
  }
  const quoteButton = (
    <button class="primary" onClick={() => quote(p)}>
      {t("quote")}
      {arrow}
    </button>
  );
  const Heading = page ? "h1" : "h2";

  const bio = (
    <div class="wrap story">
      <div>
        <Heading class="sectionTitle">{t("company")}</Heading>
        <p>{t("story")}</p>
        {page === "o-nama" ? (
          <p>{t("service")}</p>
        ) : (
          <A class="dial" to="o-nama">
            {t("more")} →
          </A>
        )}
      </div>
      <img src={c.story} alt={t("company")} loading="lazy" />
    </div>
  );
  const gallery = projects.length > 0;
  const logo = c.logo === "/oring.webp" ? defaults.logo : c.logo;
  return (
    <div
      class={
        "site" +
        (dark ? " night" : "") +
        (!c.motion ? " calm" : "") +
        (c.serif ? " serif" : "")
      }
      style={{ "--brand": palette[c.theme] }}
    >
      <header>
        <div class="wrap">
          <A class={logo === defaults.logo ? "wordmark" : "customLogo"}>
            <img alt="ORING" src={logo} />
          </A>
          <nav id="nav" class={menu ? "open" : ""}>
            <A to="ponuda">{t("offer")}</A>
            <A to="radovi">{t("work")}</A>
            <A to="o-nama">{t("about")}</A>
            <a href="#kontakt" onClick={() => toggle(false)}>
              {t("contact")}
            </a>
          </nav>
          <div class="tools">
            <a class="call" href={"tel:" + tel(c.phone)} aria-label={c.phone}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path d="M6 2H4a2 2 0 0 0-2 2c.8 9.8 8 17 18 18a2 2 0 0 0 2-2v-3a2 2 0 0 0-1.6-2l-4-1a2 2 0 0 0-2 .6l-1.5 1.5a15 15 0 0 1-5-5L9.4 9.6a2 2 0 0 0 .6-2l-1-4A2 2 0 0 0 7 2Z" />
              </svg>
              {c.phone}
            </a>
            <label class="lang">
              {l.toUpperCase()} ⌄
              <select
                aria-label={t("lang")}
                value={l}
                onChange={(e) => locale(e.target.value)}
              >
                {keys.map((k) => (
                  <option value={k}>{languages[k]}</option>
                ))}
              </select>
            </label>
            <button
              class="mode"
              aria-label={t("theme")}
              aria-pressed={dark}
              onClick={() => {
                night(!dark);
                try {
                  localStorage.dark = String(!dark);
                } catch {}
              }}
            >
              <svg
                width="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
              >
                {dark ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
                  </>
                ) : (
                  <path d="M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14Z" />
                )}
              </svg>
            </button>
            <button
              class="menu"
              aria-label={t("offer")}
              aria-controls="nav"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                <path
                  d={menu ? "M4 4L20 20M4 20L20 4" : "M2 6H22M2 12H22M2 18H22"}
                />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {suggest && (
        <div class="suggest">
          <button onClick={() => locale(suggest)}>
            {languages[suggest]} →
          </button>
          <button
            aria-label={t("close")}
            onClick={() => {
              offer("");
              try {
                localStorage.dismissed = "1";
              } catch {}
            }}
          >
            ×
          </button>
        </div>
      )}
      <main key={page}>
        {!page && (
          <section class="hero" style={{ "--house": 'url("' + c.hero + '")' }}>
            <div class="wrap">
              <div class="eyebrow">{t("since")}</div>
              <h1>{t("hero")}</h1>
              <div class="choices">
                <a
                  href={link(l, "ponuda")}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey) return;
                    e.preventDefault();
                    const catalog = document.getElementById("ponuda");
                    catalog.focus({ preventScroll: true });
                    catalog.scrollIntoView({
                      behavior: c.motion ? "auto" : "instant",
                    });
                  }}
                >
                  {t("browse")}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="20"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                  >
                    <path d="M12 3v17m-7-7 7 7 7-7" />
                  </svg>
                </a>
                <A to="radovi">
                  {t("work")}
                  {arrow}
                </A>
              </div>
            </div>
          </section>
        )}
        {(!page || page === "ponuda") && (
          <section class="wrap pad" id="ponuda" tabIndex={-1}>
            <Heading class="sectionTitle">{t("catalog")}</Heading>
            <div class="groups catalog">
              {items.map((x, i) => (
                <A key={x.id} class="group" to={x.id}>
                  <img
                    class={"pic-" + x.id}
                    src={x.image}
                    alt=""
                    loading={page && i < 5 ? "eager" : "lazy"}
                  />
                  <span>
                    {name(x.title)}
                    {arrow}
                  </span>
                </A>
              ))}
            </div>
            <p class="imageNote">{t("illustration")}</p>
            {quoteButton}
          </section>
        )}
        {p && (
          <Product
            key={p.id}
            related={items.filter((x) => ["ulazna", "klizni"].includes(x.id))}
            {...{ p, t, name, quoteButton, A }}
            lang={l}
            value={chosen[p.id] || {}}
            update={(v) => pick({ ...chosen, [p.id]: v })}
          />
        )}
        {((gallery && !page) || page === "radovi") && (
          <Gallery {...{ t, name, projects, A, items, page }} />
        )}
        {proj && <Project {...{ proj, t, name, A, quoteButton }} />}
        {(!page || page === "o-nama") && (
          <section id="about" class="pad">
            {bio}
          </section>
        )}
        {(!page || page === "o-nama" || p) && (
          <section class="wrap pad faq">
            <h2>{t("faq")}</h2>
            <div>
              {[
                ["measure", "guide"],
                ["when", "time"],
                ...(!p || ["pvc", "alu", "ulazna", "klizni"].includes(p.id)
                  ? [["removal", "removalHelp"]]
                  : []),
              ].map(([k, v]) => (
                <details>
                  <summary>{t(k)}</summary>
                  <p>{t(v)}</p>
                </details>
              ))}
              {(page === "o-nama" || !page) && quoteButton}
            </div>
          </section>
        )}
        {page === "upit" && (
          <Quote
            {...{
              rows,
              edit,
              t,
              l,
              items,
              name,
              sitekey,
              preview,
              detail,
              choose,
              c,
            }}
          />
        )}
      </main>
      <Partners t={t} />
      <footer id="kontakt">
        <div class="wrap pad contactGrid">
          <div>
            <h2>{t("contact")}</h2>
            {page !== "upit" && (
              <A to="upit" class="footQuote">
                {t("quote")} {arrow}
              </A>
            )}
          </div>
          <div>
            <h3>{t("showroom")}</h3>
            <address>{c.address}</address>
            <p class="hours">
              {t("days")} {c.hours}
              <br />
              {t("sun")}
            </p>
            {c.hoursNote && <p>{name(c.hoursNote)}</p>}
            <a
              href={
                "https://www.google.com/maps/dir/?api=1&destination=" +
                encodeURIComponent(c.address)
              }
            >
              {t("map")} ↗
            </a>
            <button
              class="maplink"
              aria-expanded={mapOpen}
              onClick={() => showMap(!mapOpen)}
            >
              {mapOpen ? t("close") : t("showMap")}
            </button>
          </div>
          <div class="reach">
            <h3>{t("phone")}</h3>
            {[c.phone, c.second].filter(Boolean).map((n) => (
              <div class="number" key={n}>
                <a href={"tel:" + tel(n)}>{n}</a>
                <a
                  href={"https://wa.me/" + tel(n).slice(1)}
                  aria-label={"WhatsApp " + n}
                >
                  WhatsApp
                </a>
                <a
                  href={"viber://chat?number=" + encodeURIComponent(tel(n))}
                  aria-label={"Viber " + n}
                >
                  Viber
                </a>
              </div>
            ))}
            <a class="email" href={"mailto:" + c.email}>
              {c.email}
            </a>
            <a class="insta" href={"https://www.instagram.com/" + c.ig + "/"}>
              Instagram · @{c.ig} ↗
            </a>
          </div>
        </div>
        {mapOpen && (
          <div class="wrap">
            <iframe
              class="map"
              loading="lazy"
              title={c.address}
              referrerPolicy="no-referrer-when-downgrade"
              src={
                "https://www.google.com/maps?q=" +
                encodeURIComponent(c.address) +
                "&hl=" +
                l +
                "&z=17&output=embed"
              }
            />
          </div>
        )}
        <div class="wrap">
          <details>
            <summary>{t("privacy")}</summary>
            <p>
              {t("policy")} {c.email}.
            </p>
          </details>
        </div>
        <div class="wrap foot">
          ORING d.o.o. · {c.office}
          <a href="#top">{t("top")} ↑</a>
        </div>
      </footer>
    </div>
  );
}
export function title(c, l, slug) {
  const t = dict(c, l),
    p =
      catalog(c).find((x) => x.id === slug) ||
      c.projects.find((x) => x.id === slug && x.visible);
  return (
    (p
      ? tr(p.title, l)
      : t(
          {
            ponuda: "catalog",
            "o-nama": "about",
            upit: "quote",
            radovi: "work",
          }[slug] || "hero",
        ).replace("\n", " ")) + " | ORING Niš"
  );
}
function Options({ p, t, name, value, update, form = false }) {
  const change = (k, v) => {
    const next = { ...value, [k]: v };
    if (p.id === "alu" && isAlurisModel(next.profile)) {
      if (k === "brand" && v !== "0") next.profile = "";
      else next.brand = "0";
    }
    update(next);
  };
  return (
    <div class="options">
      {Object.entries(p.fields).map(([k, opts]) => (
        <label>
          {t(k)}
          <select
            value={value[k] ?? ""}
            onChange={(e) => change(k, e.target.value)}
          >
            <option value="">—</option>
            {opts.map(
              (opt, i) =>
                !(
                  p.id === "alu" &&
                  k === "profile" &&
                  value.brand === "1" &&
                  isAlurisModel(i)
                ) && <option value={String(i)}>{name(opt)}</option>,
            )}
          </select>
          {k === "finish" && (
            <div class="swatches">
              {opts.map(
                (o, i) =>
                  swatches.includes(o) && (
                    <button
                      type="button"
                      title={name(o)}
                      aria-label={name(o)}
                      aria-pressed={String(i) === value[k]}
                      style={{ background: colors[swatches.indexOf(o)] }}
                      onClick={(e) => {
                        e.preventDefault();
                        change(k, String(i));
                      }}
                    />
                  ),
              )}
            </div>
          )}
          {p.id === "alu" && k === "finish" && (
            <small class="ral">{t("ral")}</small>
          )}
        </label>
      ))}
      {form && (
        <label class="wide">
          {t("extra")}
          <input
            maxLength={240}
            value={value.extra || ""}
            onInput={(e) => change("extra", e.target.value)}
          />
        </label>
      )}
    </div>
  );
}
const colors = [
  "#f4f3ed",
  "#343a40",
  "#6b3f24",
  "#bd7c38",
  "#9ca1a7",
  "#543328",
];
function ProductPhoto({ p, title, t }) {
  const dialog = useRef();
  const photo = <img class={"cover pic-" + p.id} src={p.image} alt={title} />;
  if (!["sigurnosna", "fasade"].includes(p.id)) return photo;
  return (
    <>
      <button
        class="photoOpen"
        type="button"
        aria-haspopup="dialog"
        aria-label={t("fullPhoto") + " · " + title}
        onClick={() => dialog.current.showModal()}
      >
        {photo}
        <span aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
          </svg>
        </span>
      </button>
      <dialog
        ref={dialog}
        class="photoDialog"
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        <img src={p.image} alt={title} />
        <button
          type="button"
          aria-label={t("close")}
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
      </dialog>
    </>
  );
}
function Profiles({ id, t, name, lang }) {
  const pvc = id === "pvc",
    sliding = id === "klizni";
  const list = pvc
    ? pvcProfiles
    : sliding
      ? aluProfiles.filter((x) => x.file === "pks6000")
      : aluProfiles;
  const dialog = useRef();
  const [active, show] = state(null);
  function label(item) {
    return item.model + (item.depth ? " · " + item.depth + " mm" : "");
  }
  function specs(item) {
    return (
      <>
        <strong>{label(item)}</strong>
        <span>{name(item.spec)}</span>
        {item.uf && (
          <span class="uf">
            U<sub>f</sub> {lang === "en" ? item.uf : item.uf.replace(".", ",")}{" "}
            W/(m²·K)
          </span>
        )}
      </>
    );
  }
  return (
    <section class="profiles">
      <h2>{t(pvc ? "pvcSystems" : "aluSystems")}</h2>
      {list.map((item) => (
        <button
          type="button"
          class="sectionRow"
          key={item.file}
          aria-haspopup="dialog"
          onClick={() => {
            show(item);
            dialog.current.showModal();
          }}
        >
          <img src={"/profili/" + item.file + ".webp"} alt="" loading="lazy" />
          <span class="spec">{specs(item)}</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.6"
            fill="none"
            stroke-linecap="round"
            role="img"
            aria-label={t("sectionView")}
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6M7 10h6m-3-3v6" />
          </svg>
        </button>
      ))}
      {pvc && <p class="sub">{t("ufHelp")}</p>}
      <dialog
        ref={dialog}
        class="sectionDialog"
        aria-label={active ? label(active) : t("sectionView")}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        {active && (
          <figure>
            <img src={"/profili/" + active.file + ".webp"} alt={active.model} />
            <figcaption class="spec">
              {specs(active)}
              {active.note && <span>{name(active.note)}</span>}
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          aria-label={t("close")}
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
      </dialog>
    </section>
  );
}
function Product({ p, lang, related, t, name, A, quoteButton, value, update }) {
  return (
    <section class="wrap pad">
      <A to="ponuda">← {t("catalog")}</A>
      <div class="product">
        <div>
          <ProductPhoto p={p} title={name(p.title)} t={t} />
          <Demo {...{ p, t, name, value, update }} />
        </div>
        <article>
          <h1 class="sectionTitle">{name(p.title)}</h1>
          <p>{name(p.body)}</p>
          {["pvc", "alu", "klizni"].includes(p.id) && (
            <Profiles id={p.id} {...{ t, name, lang }} />
          )}
          {p.id === "alu" && (
            <details>
              <summary>{t("breakLabel")}</summary>
              <svg viewBox="0 0 368 92" width="100%" aria-hidden="true">
                <g
                  fill="#99abbc"
                  stroke="#526376"
                  stroke-width="3"
                  fill-rule="evenodd"
                >
                  <path d="M30 15H149V76H30Z M40 25H139V66H40Z" />
                  <path d="M219 15H338V76H219Z M229 25H328V66H229Z" />
                </g>
                <path
                  stroke="#c2843a"
                  stroke-width="9"
                  d="M140 24H228M140 67H228"
                />
              </svg>
              <p>{t("breakText")}</p>
            </details>
          )}
          {p.fields.hardware && (
            <details>
              <summary>
                {t("hardware")} · {p.fields.hardware.join(", ")}
              </summary>
              <p>
                <b>MACO</b>
                <br />
                {t("maco")}
              </p>
              <p>
                <b>Vorne</b>
                <br />
                {t("vorne")}
              </p>
              <p>{t("hinges")}</p>
            </details>
          )}
          {p.fields.glass && (
            <details>
              <summary>{t("glass")}</summary>
              <div class="panes">
                {p.fields.layers.map((opt, i) => (
                  <figure>
                    <div>
                      {Array.from({ length: i + 2 }, () => (
                        <i />
                      ))}
                    </div>
                    <figcaption>{name(opt)}</figcaption>
                  </figure>
                ))}
              </div>
              <p>{t("glassHelp")}</p>
            </details>
          )}
          <Options {...{ p, t, name, value, update }} />
          {p.id !== "fasade" && <p class="sub">{t("hint")}</p>}
          {quoteButton}
          {["pvc", "alu"].includes(p.id) && (
            <div class="related">
              {related.map((r) => (
                <A to={r.id}>
                  {name(r.title)} {arrow}
                </A>
              ))}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
function Demo({ p, t, name, value, update }) {
  const [step, move] = state("close"),
    id = p.id,
    kind = {
      klizni: +value.how ? "lift" : "slide",
      garaza: +value.option ? "sectional" : "roller",
      roletne: "roller",
      komarnici: ["fixed", "roller", "pleat"][value.option || 0],
      sigurnosna: "door",
      ulazna: "door",
      sobna: "door",
      pvc: "window",
      alu: "window",
    }[id];
  const timer = useRef();
  const [requested, request] = state("close");
  const [fromTilt, rememberTilt] = state(false);
  effect(() => {
    request("close");
    rememberTilt(false);
    move("close");
    return () => clearTimeout(timer.current);
  }, [kind]);
  function operate(next, e) {
    if (requested === next) return;
    clearTimeout(timer.current);
    request(next);
    rememberTilt(step === "tilt");
    // Reseat the sash before switching between turn/slide and tilt.
    if (
      step !== "close" &&
      next !== "close" &&
      !e.currentTarget.closest(".calm") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      move("close");
      timer.current = setTimeout(
        () => move(next),
        kind === "slide" && step === "open"
          ? 1450
          : kind === "slide"
            ? 1070
            : 980,
      );
    } else move(next);
  }
  if (!kind) return null;
  let col =
    colors[swatches.indexOf(p.fields.finish?.[value.finish])] || "#e1e4e5";
  return (
    <div class="demo">
      {id === "klizni" && (
        <div class="choiceset slideType">
          {p.fields.how.map((code, i) => (
            <button
              type="button"
              key={code}
              aria-pressed={kind === (i ? "lift" : "slide")}
              onClick={() => update({ ...value, how: String(i) })}
            >
              {name(code)}
            </button>
          ))}
        </div>
      )}
      <div
        key={kind}
        class={
          "scene " +
          kind +
          " " +
          step +
          " " +
          id +
          (fromTilt && step === "close" ? " fromTilt" : "")
        }
        aria-hidden="true"
        style={{ "--frame": col }}
      >
        {kind !== "window" && id !== "klizni" && <div class="sky" />}
        <div class="track">
          <span>
            {kind === "door" && (
              <>
                <i class={"infill " + (+value.panel ? "inox" : "")} />
                <i class="pull" />
                <i class="cylinder" />
              </>
            )}
            {(id === "klizni" || kind === "window") && <i class="lever" />}
            {kind === "window" && <i class="hinges" />}
          </span>
          <span>{kind === "window" && <i class="hinges" />}</span>
        </div>
      </div>
      {kind !== "fixed" && (
        <div class="choiceset">
          {[
            "close",
            "open",
            ...(["slide", "window"].includes(kind) ? ["tilt"] : []),
          ].map((x) => (
            <button
              type="button"
              onClick={(e) => operate(x, e)}
              aria-pressed={requested === x}
            >
              {t(x)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function Gallery({ projects, t, name, A, items, page }) {
  const [prod, filter] = state(""),
    [kind, building] = state("");
  const Heading = page ? "h1" : "h2";
  if (!projects.length)
    return (
      <section class="wrap pad upcoming">
        <div class="eyebrow">{t("preparing")}</div>
        <h1 class="sectionTitle">{t("work")}</h1>
        <p>{t("projectIntro")}</p>
        <A class="dial" to="ponuda">
          {t("catalog")}
          {arrow}
        </A>
      </section>
    );
  const list = page
    ? projects.filter(
        (x) => (!prod || x.product === prod) && (!kind || x.kind === kind),
      )
    : projects.slice(0, 4);
  return (
    <section class="wrap pad">
      <Heading class="sectionTitle">{t("work")}</Heading>
      {page && (
        <div class="options">
          <label>
            {t("item")}
            <select onChange={(e) => filter(e.target.value)}>
              <option value="">{t("all")}</option>
              {items.map((x) => (
                <option value={x.id}>{name(x.title)}</option>
              ))}
            </select>
          </label>
          <label>
            {t("building")}
            <select onChange={(e) => building(e.target.value)}>
              <option value="">{t("all")}</option>
              {[...new Set(projects.map((x) => x.kind).filter(Boolean))].map(
                (k) => (
                  <option value={k}>{name(k)}</option>
                ),
              )}
            </select>
          </label>
        </div>
      )}
      <div class="groups">
        {list.map((x) => (
          <A class="group" to={x.id}>
            <img loading="lazy" src={x.images[0]} alt="" />
            <span>
              {name(x.title)}
              {arrow}
            </span>
          </A>
        ))}
      </div>
      {!list.length && t("none")}
      {!page && (
        <A class="dial" to="radovi">
          {t("more")} →
        </A>
      )}
    </section>
  );
}
function Project({ proj: x, t, name, A, quoteButton }) {
  const [i, set] = state(0),
    [before, slide] = state(50);
  return (
    <section class="wrap pad">
      <A to="radovi">← {t("work")}</A>
      <h1 class="sectionTitle">{name(x.title)}</h1>
      <p>{[x.place, x.year].filter(Boolean).join(" · ")}</p>
      <p>{name(x.body)}</p>
      <div class="project">
        <img class="cover" src={x.images[i]} alt={name(x.title)} />
        {x.images.length > 1 && (
          <div class="thumbs">
            {x.images.map((url, k) => (
              <button onClick={() => set(k)}>
                <img src={url} alt={String(k + 1)} />
              </button>
            ))}
          </div>
        )}
        {x.compare && x.images.length > 1 && (
          <label>
            {t("before")} / {t("after")}
            <div class="compare">
              <img src={x.images[1]} alt={t("after")} />
              <img
                style={{ clipPath: "inset(0 " + (100 - before) + "% 0 0)" }}
                src={x.images[0]}
                alt={t("before")}
              />
            </div>
            <input
              type="range"
              value={before}
              onInput={(e) => slide(e.target.value)}
            />
          </label>
        )}
        {x.video && <video src={x.video} controls playsInline preload="none" />}
      </div>
      {quoteButton}
    </section>
  );
}
function Quote({
  c,
  rows,
  edit,
  l,
  t,
  items,
  name,
  preview,
  detail,
  choose,
  sitekey,
}) {
  const [busy, set] = state(false),
    [receipt, done] = state(""),
    [fail, error] = state(false),
    [token, verify] = state(""),
    box = useRef(),
    nonce = useRef(""),
    widget = useRef();
  effect(() => {
    if (!sitekey || preview || receipt) return;
    verify("");
    let cancelled = false;
    const render = () => {
      if (cancelled || !box.current) return;
      widget.current = window.turnstile.render(box.current, {
        sitekey,
        language: l === "sr" ? "sr" : l,
        size: window.innerWidth < 340 ? "compact" : "flexible",
        callback: (x) => {
          verify(x);
          error(false);
        },
        "error-callback": () => {
          error(true);
          verify("");
        },
        "expired-callback": () => verify(""),
      });
    };
    if (window.turnstile) render();
    else {
      let s = document.createElement("script");
      s.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.onload = render;
      s.onerror = () => error(true);
      document.head.append(s);
    }
    return () => {
      cancelled = true;
      if (widget.current !== undefined)
        window.turnstile?.remove(widget.current);
    };
  }, [receipt, l]);
  function add() {
    edit([...rows, { id: items[0]?.id }]);
  }
  async function submit(e) {
    e.preventDefault();
    if (busy || preview) return;
    const form = e.currentTarget,
      data = new FormData(form);
    const files = data.getAll("attachment").filter((x) => x.size);
    if (files.length > 4 || files.reduce((a, x) => a + x.size, 0) > 8388608) {
      error(true);
      return;
    }
    if (!nonce.current) nonce.current = crypto.randomUUID();
    data.set("nonce", nonce.current);
    data.set("locale", l);

    data.set("token", token);
    data.set("rows", JSON.stringify(detail ? rows : []));
    set(true);
    error(false);
    try {
      let r = await fetch("/api/inquiry", {
        method: "POST",
        body: data,
        headers: { "X-Oring": "1" },
      });
      const result = await r.json();
      if (!r.ok || !result.number) throw Error();
      done(result.number);
      edit([]);
      nonce.current = "";
      window.scrollTo(0, 0);
    } catch {
      error(true);
      if (sitekey) window.turnstile?.reset(widget.current);
      verify("");
    } finally {
      set(false);
    }
  }
  return (
    <section class="wrap pad inquiry">
      <h1 class="sectionTitle">{t("quote")}</h1>
      {receipt ? (
        <div role="status">
          <h3>{t("success")}</h3>
          <p>{receipt}</p>
          <button
            class="primary"
            onClick={() => {
              done("");
              choose(false);
              verify("");
            }}
          >
            {t("quick")}
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <div class="choiceset">
            {["quick", "detail"].map((k, i) => (
              <button
                type="button"
                aria-pressed={!!i === detail}
                onClick={() => {
                  choose(!!i);
                  if (i && !rows.length) add();
                }}
              >
                {t(k)}
              </button>
            ))}
          </div>
          {detail && (
            <div>
              <details>
                <summary>{t("measure")}</summary>
                <p>{t("guide")}</p>
              </details>
              {rows.map((row, i) => {
                const p = items.find((x) => x.id === row.id) || items[0],
                  update = (v) => edit(rows.map((r, j) => (j === i ? v : r)));
                return (
                  <fieldset>
                    <legend>
                      {t("opening")} {i + 1}
                    </legend>
                    <label>
                      {t("item")}
                      <select
                        value={p.id}
                        onChange={(e) => update({ id: e.target.value })}
                      >
                        {items.map((x) => (
                          <option value={x.id}>{name(x.title)}</option>
                        ))}
                      </select>
                    </label>
                    <div class="options">
                      {(p.fields.size
                        ? ["quantity"]
                        : ["width", "height", "quantity"]
                      ).map((k) => (
                        <label>
                          {t(k)} {k === "quantity" ? "" : "(cm)"}
                          <input
                            type="number"
                            min="1"
                            max="9999"
                            step={k === "quantity" ? 1 : 0.1}
                            inputMode="decimal"
                            value={row[k] ?? (k === "quantity" ? "1" : "")}
                            onInput={(e) =>
                              update({ ...row, [k]: e.target.value })
                            }
                          />
                        </label>
                      ))}
                    </div>
                    <Options
                      p={p}
                      t={t}
                      name={name}
                      form
                      value={row}
                      update={update}
                    />
                    <button
                      type="button"
                      class="dial"
                      onClick={() => {
                        edit(rows.filter((_, j) => j !== i));
                        if (rows.length === 1) choose(false);
                      }}
                    >
                      {t("remove")}
                    </button>
                  </fieldset>
                );
              })}
              {rows.length < 10 && (
                <button class="dial" type="button" onClick={add}>
                  ＋ {t("add")}
                </button>
              )}
            </div>
          )}
          <div class="options">
            <label>
              {t("name")} *
              <input required name="name" maxLength={80} autoComplete="name" />
            </label>
            <label>
              {t("phone")} *
              <input
                type="tel"
                required
                minLength={6}
                maxLength={32}
                name="phone"
                autoComplete="tel"
              />
            </label>
            <label>
              {t("email")}
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength={150}
              />
            </label>
            <label>
              {t("area")}
              <input
                name="area"
                autoComplete="address-level2"
                maxLength={100}
              />
            </label>
            <label class="wide">
              {t("notes")}
              <textarea name="notes" rows={4} maxLength={2000} />
            </label>
            <label class="wide">
              {t("file")} · ≤ 4 / 8 MB
              <input
                name="attachment"
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.webp,.pdf"
              />
            </label>
          </div>
          <input type="hidden" name="website" value="" />
          <label class="check">
            <input type="checkbox" required name="consent" /> {t("consent")} *
          </label>
          <details>
            <summary>{t("privacy")}</summary>
            <p>
              {t("policy")} {c.email}.
            </p>
          </details>
          {sitekey && !preview && (
            <>
              <div ref={box} />
              {!token && (
                <p class="sub">
                  {t("verify")} <a href={"mailto:" + c.email}>{c.email}</a>
                </p>
              )}
            </>
          )}
          {fail && (
            <p role="alert">
              {t("fail")} <a href={"tel:" + tel(c.phone)}>{c.phone}</a>
            </p>
          )}
          <button
            class="primary"
            disabled={busy || preview || (!!sitekey && !token)}
          >
            {busy ? "…" : t("send")}
            {arrow}
          </button>
        </form>
      )}
    </section>
  );
}
