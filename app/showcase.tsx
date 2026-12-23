"use client";
import {
  useState,
  useEffect,
  useRef,
  type CSSProperties,
  type FormEvent,
} from "react";
import { Measures, prepareInquiry } from "./measures";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  MapPin,
  Mail,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Maximize2,
  Plus,
  CheckCircle2,
  Camera,
} from "lucide-react";
import { themes, tel, type Site, type Part, type Entry } from "@/lib/content";
import { Mark, Modal, api } from "./shared";
function PrevNext({ move }: { move: (n: number) => void }) {
  return (
    <div className="switcher">
      <button aria-label="Prethodna slika" onClick={() => move(-1)}>
        <ChevronLeft />
      </button>
      <button aria-label="Sledeća slika" onClick={() => move(1)}>
        <ChevronRight />
      </button>
    </div>
  );
}
function Picture({ item, urgent = false }: { item: Entry; urgent?: boolean }) {
  return item.image ? (
    <img
      src={item.image}
      alt={item.title.replaceAll("\n", " ")}
      style={{ objectPosition: item.focus + "% center" }}
      loading={urgent ? "eager" : "lazy"}
      fetchPriority={urgent ? "high" : "auto"}
    />
  ) : null;
}
function Gallery({ p }: { p: Part }) {
  const [index, set] = useState(-1),
    entry = p.items[index];
  const move = (n: number) =>
    set((i) => (i + n + p.items.length) % p.items.length);
  useEffect(() => {
    if (index < 0) return;
    function key(e: KeyboardEvent) {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index]);
  return (
    <section className="space wrap" id={p.id}>
      <div className="gal-top">
        <div>
          <small className="eyebrow">{p.tag}</small>
          <h2>{p.title}</h2>
        </div>
        <p>{p.body}</p>
      </div>
      <div className="grid-pics">
        {p.items.map((x, i) => (
          <button
            key={x.id}
            onClick={() => set(i)}
            aria-label={"Uvećaj sliku " + x.title}
          >
            <Picture item={x} />
            <span>
              <Maximize2 size={19} />
            </span>
            {x.title && <strong>{x.title}</strong>}
          </button>
        ))}
      </div>
      {entry && (
        <Modal custom="lightbox" title="Galerija slika" close={() => set(-1)}>
          <Picture item={entry} urgent />
          <div className="pic-caption">
            <div aria-live="polite">
              <strong>
                {index + 1} / {p.items.length} · {entry.title}
              </strong>
              {entry.body && <p>{entry.body}</p>}
            </div>
            {p.items.length > 1 && <PrevNext move={move} />}
          </div>
        </Modal>
      )}
    </section>
  );
}
function Contact({
  status,
  set,
  s,
  choices,
  product,
  setProduct,
  preview,
  privacy,
}: {
  status: string;
  set: (msg: string) => void;
  s: Site;
  choices: Entry[];
  product: string;
  setProduct: (v: string) => void;
  preview: boolean;
  privacy: () => void;
}) {
  const [pending, wait] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (preview || pending) return;
    const f = e.currentTarget;
    wait(true);
    set("");
    try {
      await api("/api/upiti", {
        method: "POST",
        body: JSON.stringify(prepareInquiry(f)),
      });
      set("ok");
      f.reset();
      requestAnimationFrame(() =>
        document.getElementById("upit")?.scrollIntoView({ block: "nearest" }),
      );
      setProduct("");
    } catch (err) {
      set((err as Error).message);
    } finally {
      wait(false);
    }
  }
  return (
    <section className="contact space" id="kontakt">
      <div className="wrap two">
        <article>
          <small className="eyebrow">Kontakt</small>
          <h2>{s.headline}</h2>
          <p>{s.contactText}</p>
          <div className="links">
            {[s.phone, s.second].filter(Boolean).map((n, i) => (
              <a key={i} href={tel(n)}>
                <Phone />
                {n}
              </a>
            ))}
            {s.email && (
              <a href={"mailto:" + s.email}>
                <Mail />
                {s.email}
              </a>
            )}
            {s.location && (
              <a
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent(s.location)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin />
                {s.location}
              </a>
            )}
            {s.hours && (
              <span>
                <Clock />
                {s.hours}
              </span>
            )}
            {s.instagram && (
              <a
                href={
                  "https://www.instagram.com/" +
                  encodeURIComponent(s.instagram.replace(/^@/, "")) +
                  "/"
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <Camera />@{s.instagram.replace(/^@/, "")}
              </a>
            )}
          </div>
        </article>
        {status === "ok" ? (
          <div id="upit" role="status" className="thanks">
            <CheckCircle2 size={44} />
            <h3>Hvala na upitu!</h3>
            <p>
              Primili smo vašu poruku. Javićemo vam se na broj koji ste
              ostavili.
            </p>
            <button className="btn" onClick={() => set("")}>
              Novi upit
            </button>
          </div>
        ) : (
          <form id="upit" onSubmit={submit} className="request">
            <div className="full form-title">Podaci za ponudu</div>
            <label>
              Ime i prezime *
              <input
                name="name"
                required
                autoComplete="name"
                maxLength={80}
                placeholder="Vaše ime"
              />
            </label>
            <label>
              Telefon *
              <input
                name="phone"
                required
                type="tel"
                autoComplete="tel"
                pattern={String.raw`(?=(?:[^0-9]*[0-9]){6})[+0-9 \/\(\).\-]+`}
                title="Unesite telefon sa najmanje šest cifara"
                minLength={6}
                maxLength={32}
                placeholder="06x xxx xxxx"
              />
            </label>
            <label>
              Mesto ugradnje
              <input
                name="area"
                autoComplete="address-level2"
                maxLength={100}
                placeholder="Grad ili naselje"
              />
            </label>
            <label>
              Proizvod
              <div className="select">
                <select
                  name="product"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                >
                  <option value="">Izaberite proizvod</option>
                  {choices.map((c) => (
                    <option key={c.id}>{c.title}</option>
                  ))}
                  <option>Više proizvoda</option>
                  <option>Ostalo</option>
                </select>
                <ChevronDown size={17} />
              </div>
            </label>
            <Measures choices={choices} product={product} />
            <label className="full">
              Poruka
              <textarea
                rows={4}
                maxLength={2000}
                name="notes"
                placeholder="Npr. dva dvokrilna prozora 140 × 120 cm, bela, sa roletnama"
              />
            </label>
            <input
              name="website"
              className="trap"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <div className="consent full">
              <input type="checkbox" required id="consent" name="consent" />
              <div>
                <label htmlFor="consent">
                  Saglasan/na sam da me ORING kontaktira povodom upita.{" "}
                </label>
                <button type="button" onClick={privacy}>
                  Privatnost podataka
                </button>
              </div>
            </div>
            {status && (
              <p className="full error" role="alert">
                {status}
              </p>
            )}
            <button disabled={pending || preview} className="btn full">
              {preview
                ? "Slanje je isključeno u pregledu"
                : pending
                  ? "Slanje…"
                  : "Pošaljite upit"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
export default function Showcase({
  site: s,
  preview = false,
}: {
  site: Site;
  preview?: boolean;
}) {
  const [status, setStatus] = useState("");
  const [menu, toggle] = useState(false),
    [drop, expand] = useState(false),
    [idx, select] = useState(0),
    [current, choose] = useState(""),
    [product, setProduct] = useState(""),
    [privacy, setPrivacy] = useState(false),
    [active, setActive] = useState("pocetna");
  const start = useRef<{ clientX: number; clientY: number } | null>(null);
  const prod = s.sections.find((p) => p.type === "products"),
    options = prod?.items || [],
    slide = s.slides[idx] || s.slides[0],
    list = s.sections.filter((p) => p.menu).slice(0, 5);
  const [ink, accent, soft] = themes[s.theme].slice(1);
  const close = () => {
    toggle(false);
    expand(false);
  };
  function jump(id: string) {
    close();
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  function pick(id: string) {
    choose(id);
    jump("detalji");
  }
  function quote(value?: string) {
    if (value) setProduct(value);
    if (status === "ok") setStatus("");
    jump("upit");
  }
  function move(n: number) {
    select((i) => (i + n + s.slides.length) % s.slides.length);
  }
  useEffect(() => {
    function outside(e: MouseEvent) {
      if (!(e.target as Element).closest(".nav-bar")) close();
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    function scroll() {
      let current = "pocetna";
      for (const id of [...list.map((p) => p.id), "kontakt"]) {
        const b = document.getElementById(id);
        if (b && b.getBoundingClientRect().top < window.innerHeight * 0.4)
          current = id;
      }
      setActive(current);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("click", outside);
    document.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", key);
    };
  }, []);
  const logo = s.logo ? (
    <img className="logo" src={s.logo} alt="Oring ALU i PVC stolarija" />
  ) : (
    <strong className="word">ORING</strong>
  );
  return (
    <div
      className={"site" + (s.soft ? " soft" : "") + (s.serif ? " serif" : "")}
      style={
        { "--ink": ink, "--accent": accent, "--soft": soft } as CSSProperties
      }
    >
      <a className="skip" href="#kontakt">
        Preskoči na kontakt
      </a>
      <header className="nav-bar">
        <div className="wrap navinner">
          <a href="#pocetna" onClick={close} className="brand">
            {logo}
          </a>
          <nav className={menu ? "open" : ""} aria-label="Glavni meni">
            <a
              href="#pocetna"
              onClick={close}
              aria-current={active === "pocetna" ? "page" : undefined}
            >
              Početna
            </a>
            {list.map((p) =>
              p.type === "products" ? (
                <div className="dropdown" key={p.id}>
                  <button
                    className="menu-link"
                    aria-expanded={drop}
                    aria-current={active === p.id ? "page" : undefined}
                    onClick={() => expand(!drop)}
                  >
                    {p.menu}
                    <ChevronDown size={15} />
                  </button>
                  {drop && (
                    <div className="pop">
                      {p.items.map((x) => (
                        <button key={x.id} onClick={() => pick(x.id)}>
                          <Mark icon={x.icon} />
                          {x.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={p.id}
                  href={"#" + p.id}
                  aria-current={active === p.id ? "page" : undefined}
                  onClick={close}
                >
                  {p.menu}
                </a>
              ),
            )}
            <a
              href="#kontakt"
              aria-current={active === "kontakt" ? "page" : undefined}
              onClick={close}
            >
              Kontakt
            </a>
          </nav>
          <div className="nav-actions">
            <a
              className="phone"
              href={tel(s.phone)}
              aria-label={"Pozovite " + s.phone}
            >
              <Phone size={19} />
              {s.phone}
            </a>
            <button className="nav-offer" onClick={() => quote()}>
              Ponuda <ArrowUpRight size={17} />
            </button>
          </div>
          <button
            aria-label={menu ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={menu}
            className="hamb"
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section
          className="hero"
          id="pocetna"
          onTouchStart={(e) => {
            start.current = e.touches[0];
          }}
          onTouchEnd={(e) => {
            const dx =
              (start.current?.clientX ?? 0) - e.changedTouches[0].clientX;
            if (
              start.current !== null &&
              Math.abs(dx) > 65 &&
              Math.abs(dx) >
                Math.abs(start.current.clientY - e.changedTouches[0].clientY)
            )
              move(dx > 0 ? 1 : -1);
            start.current = null;
          }}
        >
          <div className="heroimg" key={slide.id}>
            <Picture item={slide} urgent />
          </div>
          <div className="wrap hero-txt" aria-live="polite">
            <small className="eyebrow">{slide.tag}</small>
            <h1>{slide.title}</h1>
            {slide.body && <p>{slide.body}</p>}
            <div className="ctas">
              <button className="btn" onClick={() => quote()}>
                {s.button}
                <ArrowUpRight className="go" size={19} />
              </button>
              {prod && s.productsButton && (
                <a href={"#" + prod.id} className="btn outline">
                  {s.productsButton}
                  <ChevronDown className="go" size={18} />
                </a>
              )}
            </div>
          </div>
          {s.slides.length > 1 && (
            <div className="wrap hero-low">
              <div className="progress">
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <div>
                  {s.slides.map((v, k) => (
                    <button
                      aria-label={"Prikaži slajd " + (k + 1)}
                      aria-pressed={idx === k}
                      key={v.id}
                      onClick={() => select(k)}
                    />
                  ))}
                </div>
                <span>{String(s.slides.length).padStart(2, "0")}</span>
              </div>
              <PrevNext move={move} />
            </div>
          )}
        </section>
        {s.sections.map((p) => {
          if (p.type === "products") {
            const x = p.items.find((i) => i.id === current) || p.items[0];
            const position = p.items.indexOf(x);
            const change = (delta: number) =>
              choose(
                p.items[(position + delta + p.items.length) % p.items.length]
                  .id,
              );
            return (
              <section id={p.id} key={p.id} aria-label={p.title}>
                <div className="catalog">
                  <div
                    className="wrap products"
                    style={
                      {
                        "--count": Math.min(6, p.items.length),
                      } as CSSProperties
                    }
                  >
                    {p.items.map((i) => (
                      <button
                        key={i.id}
                        className={i === x ? "chosen" : ""}
                        aria-pressed={i === x}
                        onClick={() => pick(i.id)}
                      >
                        <Mark icon={i.icon} />
                        <span>{i.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="wrap two space detail" id="detalji">
                  <div className="cover">
                    {x.image ? <Picture item={x} /> : <Mark icon={x.icon} />}
                  </div>
                  <article>
                    <div className="product-head">
                      <small className="eyebrow">{p.title}</small>
                      {p.items.length > 1 && (
                        <div className="cycle">
                          <button
                            aria-label="Prethodni proizvod"
                            onClick={() => change(-1)}
                          >
                            <ChevronLeft size={20} />
                          </button>
                          <span>
                            {position + 1} / {p.items.length}
                          </span>
                          <button
                            aria-label="Sledeći proizvod"
                            onClick={() => change(1)}
                          >
                            <ChevronRight size={20} />
                          </button>
                        </div>
                      )}
                    </div>
                    <h2 aria-live="polite">{x.title}</h2>
                    {x.tag && <h3>{x.tag}</h3>}
                    <p>{x.body}</p>
                    <button className="btn" onClick={() => quote(x.title)}>
                      {s.button}
                      <ArrowRight size={18} />
                    </button>
                  </article>
                </div>
              </section>
            );
          }
          if (p.type === "text")
            return (
              <section id={p.id} key={p.id} className="story space">
                <div className={"wrap " + (p.image ? "two" : "narrow")}>
                  <article>
                    <small className="eyebrow">{p.tag}</small>
                    <h2>{p.title}</h2>
                    <p>{p.body}</p>
                  </article>
                  {p.image && (
                    <div className="cover">
                      <Picture item={p} />
                    </div>
                  )}
                </div>
              </section>
            );
          if (p.type === "gallery") return <Gallery key={p.id} p={p} />;
          return (
            <section key={p.id} className="wrap faq space" id={p.id}>
              <article>
                <small className="eyebrow">{p.tag}</small>
                <h2>{p.title}</h2>
              </article>
              <div>
                {p.items.map((i) => (
                  <details key={i.id}>
                    <summary>
                      {i.title}
                      <Plus />
                    </summary>
                    <p>{i.body}</p>
                  </details>
                ))}
              </div>
            </section>
          );
        })}
        <Contact
          status={status}
          set={setStatus}
          s={s}
          choices={options}
          product={product}
          setProduct={setProduct}
          preview={preview}
          privacy={() => setPrivacy(true)}
        />
      </main>
      <footer>
        <div className="wrap">
          <a href="#pocetna" className="brand">
            {logo}
          </a>
          <span>© {new Date().getFullYear()} ORING d.o.o. Niš</span>
          <button onClick={() => setPrivacy(true)}>Privatnost podataka</button>
        </div>
      </footer>
      {privacy && (
        <Modal close={() => setPrivacy(false)} title="Privatnost podataka">
          <h3>Privatnost podataka</h3>
          <p>
            ORING d.o.o. Niš koristi podatke iz obrasca da odgovori na vaš upit
            i pripremi ponudu. Ime, telefon, mesto i poruka čuvaju se u
            evidenciji upita na sajtu. Pristup ima vlasnik sajta. Za
            ograničavanje neželjenih zahteva koristi se privremena kodirana
            oznaka.
          </p>
          <p>
            Za izmenu ili brisanje podataka javite se na {s.email || s.phone}.
            Upit možete uputiti i telefonom bez popunjavanja obrasca.
          </p>
        </Modal>
      )}
    </div>
  );
}
