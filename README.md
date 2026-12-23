# Oring PVC

Repozitorijum za razvoj sajta Oring PVC.

## ORING · PVC i ALU stolarija Niš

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
