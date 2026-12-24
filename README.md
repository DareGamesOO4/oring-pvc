# ORING · PVC i ALU stolarija Niš

Aktivni sajt je u direktorijumu [cloudflare](cloudflare). Cloudflare Worker poslužuje [sajt](https://oring.oringnis.workers.dev/sr), [panel](https://oring.oringnis.workers.dev/admin) i API. Preact priprema HTML na serveru i preuzima interakcije u pregledaču. Početne slike i fontovi su u direktorijumu public.

## Rad u panelu

- Za prvu prijavu koristite privatni ključ. U odeljku **Tim** možete promeniti ključ vlasnika i napraviti posebne pristupe za prodaju i urednike. Ključ saradnika se prikazuje jednom. Promenom vlasničkog ključa zatvaraju se sve vlasničke sesije.
- U odeljku **Upiti** otvorite broj upita, pregledajte mere, preuzmite priloge, promenite status ili izaberite štampanje u PDF. Za obaveštenja na iPhone-u prvo dodajte panel na početni ekran. Odjavom se odjavljujete i sa obaveštenja na tom uređaju.
- U odeljku **Projekti** napravite projekat, dodajte fotografije koje smete da objavite i izaberite naslovnu. Za poređenje dodajte sliku pre radova kao prvu, a završeno stanje kao drugu. Označite dozvolu za prikaz. Stranica **Odrađeni projekti** je uvek dostupna. Prvi vidljiv projekat zamenjuje poruku „U pripremi“ galerijom i dodaje odeljak sa radovima na početnu stranu.
- U odeljcima **Tekstovi** i **Proizvodi** ručno unesite prevode ili zatražite predlog. Proverite mere, nazive, tvrdnje i svih pet jezičkih verzija. Dugme za predloge šalje samo izabrani tekst usluzi Workers AI. Ako polje prevoda ostane prazno, koristi se srpski.
- Izaberite **Sačuvaj nacrt**, zatim **Pogledaj sajt** i **Objavi**. Vlasnik iz odeljka **Verzije** može učitati prethodnu objavu u nacrt i ponovo je objaviti. Nacrti i objave koriste zajedničke verzije za ceo tim.

## Ponuda i izvori

Na početnoj strani nakon uvodne fotografije sledi deset kategorija proizvoda. Fotografije proizvoda služe kao ilustracije. Za završene projekte koristite odeljak **Projekti** sa sopstvenim fotografijama.

- Tehnički opisi koriste ponudu firme ORING i materijale proizvođača [Deceuninck](https://www.deceuninck.hr/hr-hr/prozori/elegant-pvc-prozori.html), [MACO MULTI](https://www.maco.eu/en-GB/Products-Services/Window-solutions/Tilt-Turn), [Vorne za PVC](https://www.vorne.com.tr/en/products/pvc-window-systems/132) i [Vorne za ALU](https://www.vorne.com.tr/en/products/aluminum-window-systems-euro-channel/134). Podaci o dubinama, dihtung gumama, bojama i dimenzijama vrata odnose se na ponudu ORING-a.
- Za preseke i vrednosti Uf korišćeni su [Pimapen Carisma 70, str. 2](https://image.egeprofil.com.tr/_tempPimapen/library/2026-05/9fdf7235-8141-4963-902f-7863e753d8ff.pdf), [katalog Carisma](https://www.pimapen.com.tr/en/window-and-door-systems/carisma), [Deceuninck Elegant Infinity 76 sa čeličnim ojačanjem](https://www.deceuninck.de/content/dam/deceuninck/germany/fenster/pdfs/230118_dec_elegant_fenster_infinity_76_A4.pdf) i [Egepen Deceuninck Legend 80](https://www.egepen.com.tr/legend-sistemi-42). Uf je koeficijent prolaza toplote kroz kombinaciju rama i krila u navedenoj izvedbi. Za ceo prozor određuje se Uw, koji zavisi i od stakla, dimenzija i spojeva.
- Aluris preseci i opisi su iz tehničkih podataka za [H 5700](https://aluris.rs/aluris-h-5700/), [T 6700](https://aluris.rs/aluris-t-6700/), [T 7700](https://aluris.rs/aluris-t-7700/) i [PKS 6000](https://aluris.rs/aluris-pks-6000/). Slike se isporučuju lokalno iz direktorijuma `public/profili`.
- Znakovi partnera učitavaju se lokalno. Izvori su [Deceuninck](https://www.deceuninck.co.uk/app/themes/deceuninck/dist/assets/images/logo.svg) uz oznaku Inoutic, [Aluris](https://aluris.rs/wp-content/uploads/2022/12/Logo-250.png), [Alumil](https://commons.wikimedia.org/wiki/File:Alumil_logo.jpg), [MACO](https://www.maco.eu/assets/img/logos/maco.svg) i [Vorne](https://www.vorne.com.tr/dosyalar/2022/4/logo-en-93818.svg). Žigovi pripadaju njihovim vlasnicima.
- [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans) koristi [SIL Open Font License](public/font/dmsans-licenca.txt).

## Lokalna provera

Koristite Node.js 24 i npm. Sledeće komande se izvršavaju iz korena repozitorijuma.

```sh
cd cloudflare
npm ci
npm test
npm run dev
```

Testovi pokrivaju svih 75 početnih ruta, D1 upise, privatne priloge, ponovljeno slanje, ovlašćenja, verzije, objavu galerije i ponašanje ako nedostaje Turnstile. Lokalni server sluša na 127.0.0.1:4198 i koristi prolaznu bazu sa izmišljenim nalozima iz simulator.mjs. Testni ključevi test-owner, test-editor i test-sales rade samo lokalno. Ne postavljajte LOCAL na javnom Worker-u.

## Cloudflare izdanje

- Iz direktorijuma cloudflare pokrenite npm test, zatim objavite dist/worker.js kao ES modul sa wrangler.jsonc. Za ručno izdanje posle prijave na odgovarajući Cloudflare nalog može se koristiti `npx wrangler@4 deploy --config wrangler.jsonc`. GitHub čuva kod. Push sam po sebi ne menja javni sajt.
- Baza oring-web ima vezu DB. Šema je u schema.sql. Pre migracije napravite rezervnu kopiju D1 i zabeležite aktivnu verziju Workera. Vraćanje sadržaja iz panela ne vraća obrisane upite. Baza i datoteke kupaca ostaju izvan repozitorijuma. Uvedite interni rok za brisanje upita i priloga.
- TURN_SITEKEY i TURN_SECRET su par za Turnstile. Za obaveštenja su potrebni VAPID_PUBLIC i tajna VAPID_PRIVATE u JWK formatu. Proverite vezivanja posle objave. Tajne se čuvaju na Cloudflare-u. Satni zadatak čisti istekle sesije, ograničenja zahteva i stare brojače i ponavlja neuspele dostave e-pošte kada je ona uključena.
- D1 trenutno čuva i medije. Obrazac prihvata najviše četiri priloga ukupne veličine do 8 MiB. Panel optimizuje fotografije i dopušta MP4 do 8 MiB po datoteci bez R2. Pratite kapacitet baze. Ako se odobri R2, dodajte privatnu vezu BUCKET u konfiguraciju pre sledeće objave. Ranije datoteke ostaju u D1, nove idu u R2.
- Slanje e-pošte uključuje se nakon verifikacije pošiljaoca podešavanjem MAIL_FROM i tajne MAIL_KEY za Resend. Postojeći Gmail je kontakt i prima poruke kada se uključi slanje. Pre aktivacije uskladite tekst privatnosti sa primaocima podataka i rokom čuvanja. Proverite dostavu na probnim adresama.
- Pristup je trenutno preko nasumičnih ključeva. U bazi se čuvaju sažeci ključeva i sesija. Za opcioni Cloudflare Access prvo podesite zaštitu panela i privatnih API ruta, vlasnički identitet i pravila za zaposlene, pa podesite ACCESS_DOMAIN, ACCESS_AUD i OWNER_EMAIL. Javni obrazac i javne slike moraju ostati dostupni.
- Kada se registruje domen, povežite ga sa Worker-om, proverite listu dozvoljenih domena za Turnstile, HTTPS, kanonske linkove, sitemap i slanje iz običnog pregledača. Početne fotografije su ilustrativne. Precizne serije profila zahtevaju potvrdu dobavljača.

---

## Ranija verzija za ChatGPT Sites

U nastavku su uputstva za raniju aplikaciju u korenu repozitorijuma. Za aktivni sajt koristite iznad opisani direktorijum cloudflare.

### ORING · PVC i ALU stolarija Niš

Aplikacija sadrži katalog sa šest grupa proizvoda, galeriju, česta pitanja, obrazac za ponudu i panel za uređivanje na `/admin`. Tekstovi i kontakti za prvu instalaciju su u `lib/content.ts`. Objavljeni sadržaj iz baze ima prednost nad početnim podacima.

### Lokalni razvoj

Potrebni su Node.js 22.13 ili noviji i npm. U korenu projekta pokrenite sledeće komande redom. Komanda za SQL migraciju se pokreće samo jednom na praznoj lokalnoj bazi.

```sh
npm ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_fair_solo.sql
npm run dev
```

Za proveru tipova pokrenite `npx tsc --noEmit`. Za detalje o razvojnom okruženju pogledajte [dokumentaciju Vinext projekta](docs/vinext.md).

### Podaci i pristup

- D1 veza `DB` čuva sadržaj i upite. R2 veza `BUCKET` čuva naknadno dodate slike. Repozitorijum sadrži šemu i početne fotografije, bez izvoza baze i upita.
- Panel koristi prijavu kroz ChatGPT Sites. Pri prvom povezivanju vlasnika, `ORING_OWNER_EMAIL` se podešava u okruženju servera. Nikada ne unosite tajne ili podatke kupaca u Git.
- Aplikacija zahteva serversko okruženje. GitHub Pages ne izvršava API, autentifikaciju i upis u bazu. Za samostalni hosting je neophodno obezbediti pouzdanu proveru identiteta na serveru i ukloniti korisnički prosleđena zaglavlja identiteta pre obrade zahteva.
- Slanje koda na GitHub ne menja objavljeni sajt u ChatGPT Sites.

### Provera upita

U katalogu odaberite proizvod i otvorite ponudu. Obrazac treba da ponudi izabrani proizvod. Proverite slanje na lokalnoj bazi sa merama i bez njih, uklanjanje reda i kombinovanje različitih proizvoda. Moguće je dodati do deset redova sa širinom, visinom i brojem komada. Mere ulaze u polje poruke zajedno sa napomenom. Za različite proizvode u evidenciji se prikazuje „Više proizvoda“.
