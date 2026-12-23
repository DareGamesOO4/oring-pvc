export const languages = {
  sr: "Srpski",
  en: "English",
  hr: "Hrvatski",
  de: "Deutsch",
  it: "Italiano",
};
export const keys = Object.keys(languages);
export const tr = (s, l) =>
  s?.split("|")[keys.indexOf(l)] || s?.split("|")[0] || "";
export const ui = {
  offer: "Ponuda|Products|Ponuda|Produkte|Prodotti",
  work: "Naši radovi|Projects|Naši radovi|Projekte|Progetti",
  about: "O nama|About us|O nama|Über uns|Chi siamo",
  contact: "Kontakt|Contact|Kontakt|Kontakt|Contatti",
  hero: "PVC i ALU\nstolarija po meri|Bespoke windows & doors\nin PVC and aluminium|PVC i ALU\nstolarija po mjeri|Fenster und Türen\nnach Maß|Serramenti in PVC e\nalluminio su misura",
  since: "Od 2001. godine|Since 2001|Od 2001. godine|Seit 2001|Dal 2001",
  home: "Za vaš dom|For your home|Za vaš dom|Für Ihr Zuhause|Per la tua casa",
  biz: "Za investitore|For developers|Za investitore|Für Bauträger|Per investitori",
  catalog:
    "Naša ponuda|Our range|Naša ponuda|Unser Sortiment|La nostra offerta",
  homeIntro:
    "Izaberite šta menjate ili ugrađujete. Uz ponudu možemo uključiti demontažu i odvoz stare stolarije.|Choose what you need. We can include removal and disposal of existing windows and doors in your quote.|Odaberite što mijenjate ili ugrađujete. U ponudu možemo uključiti demontažu i odvoz stare stolarije.|Was möchten Sie einbauen lassen? Auf Wunsch bieten wir auch Ausbau und Entsorgung an.|Scegli cosa installare. Possiamo includere nel preventivo anche lo smontaggio e lo smaltimento dei vecchi serramenti.",
  bizIntro:
    "Za stambene i poslovne objekte pripremamo ponudu prema vašoj specifikaciji. Priložite projekat u PDF formatu.|For residential and commercial projects, we quote to your specifications. Attach your plans as a PDF.|Za stambene i poslovne objekte pripremamo ponudu prema vašoj specifikaciji. Priložite projekt u PDF formatu.|Für Wohn- und Gewerbebauten erstellen wir Angebote nach Ihren Vorgaben. Hängen Sie Ihre Pläne als PDF an.|Per edifici residenziali e commerciali prepariamo preventivi in base al capitolato. Allega il progetto in PDF.",
  company:
    "Porodična firma iz Niša|A family business in Niš|Obiteljska tvrtka iz Niša|Familienbetrieb aus Niš|Un’azienda familiare di Niš",
  story:
    "Od 2001. godine proizvodimo i ugrađujemo stolariju. Prozore i vrata izrađujemo u svom pogonu u Nišu. Naša ekipa ih ugrađuje širom Srbije i u više evropskih zemalja.|We’ve been making and installing windows and doors since 2001. We manufacture in our own workshop in Niš and our team installs across Serbia and in several European countries.|Od 2001. godine proizvodimo i ugrađujemo stolariju. Prozore i vrata izrađujemo u vlastitom pogonu u Nišu. Naš tim ih ugrađuje diljem Srbije i u više europskih zemalja.|Seit 2001 fertigen und montieren wir Fenster und Türen. Wir produzieren in unserem eigenen Betrieb in Niš. Unser Montageteam ist in ganz Serbien und in mehreren europäischen Ländern tätig.|Dal 2001 produciamo e installiamo serramenti. Realizziamo porte e finestre nel nostro stabilimento di Niš. La nostra squadra effettua installazioni in tutta la Serbia e in diversi Paesi europei.",
  service:
    "U salonu možete uporediti profile i boje. Po dogovoru demontiramo i odvozimo staru stolariju. Servisiramo isključivo stolariju naše proizvodnje.|Compare profiles and finishes in our showroom. Removal and disposal are available on request. We only service windows and doors we manufacture.|U salonu možete usporediti profile i boje. Po dogovoru demontiramo i odvozimo staru stolariju. Servisiramo samo stolariju vlastite proizvodnje.|Vergleichen Sie Profile und Farben in unserer Ausstellung. Ausbau und Entsorgung übernehmen wir nach Absprache. Wir warten ausschließlich unsere eigenen Produkte.|Puoi confrontare profili e colori nello showroom. Su richiesta smontiamo e smaltiamo i vecchi serramenti. Forniamo assistenza solo per i nostri prodotti.",
  quote:
    "Zatražite ponudu|Request a quote|Zatražite ponudu|Angebot anfragen|Richiedi un preventivo",
  close: "Zatvori|Close|Zatvori|Schließen|Chiudi",
  showroom:
    "Salon i kancelarija|Showroom and office|Salon i ured|Ausstellung und Büro|Showroom e ufficio",
  days: "Pon–sub|Mon–Sat|Pon–sub|Mo–Sa|Lun–sab",
  sun: "Nedeljom ne radimo|Closed on Sundays|Nedjeljom zatvoreno|Sonntags geschlossen|Domenica chiuso",
  map: "Pokrenite navigaciju|Get directions|Pokrenite navigaciju|Route planen|Indicazioni stradali",
  phone: "Telefon|Phone|Telefon|Telefon|Telefono",
  top: "Na vrh|Back to top|Na vrh|Nach oben|Torna su",
  msg: "Poruke|Messages|Poruke|Nachrichten|Messaggi",
  privacy:
    "Privatnost podataka|Privacy|Privatnost podataka|Datenschutz|Privacy",
  policy:
    "ORING d.o.o. Niš koristi kontakt, mere i priloge za odgovor na upit. Pristup imaju vlasnik i ovlašćena prodaja. Podaci se obrađuju preko Cloudflare-a. Za ispravku ili brisanje javite se na|ORING d.o.o. Niš uses your contact details, dimensions and attachments to answer your request. Only the owner and authorised sales staff have access. Cloudflare processes this data. For corrections or deletion email|ORING d.o.o. Niš koristi kontakt, mjere i priloge za odgovor na upit. Pristup imaju vlasnik i ovlaštena prodaja. Podatke obrađuje Cloudflare. Za ispravak ili brisanje javite se na|ORING d.o.o. Niš verwendet Kontaktangaben, Maße und Anhänge zur Bearbeitung Ihrer Anfrage. Nur der Inhaber und berechtigte Vertriebsmitarbeiter haben Zugriff. Die Datenverarbeitung erfolgt über Cloudflare. Für Berichtigung oder Löschung schreiben Sie an|ORING d.o.o. Niš utilizza contatti, misure e allegati per rispondere alla richiesta. Solo il titolare e il personale commerciale autorizzato possono accedervi. I dati sono trattati tramite Cloudflare. Per modifiche o cancellazione scrivi a",
  theme:
    "Svetli ili tamni prikaz|Light or dark mode|Svijetli ili tamni prikaz|Heller oder dunkler Modus|Modalità chiara o scura",
  lang: "Jezik|Language|Jezik|Sprache|Lingua",
  more: "Saznajte više|Learn more|Saznajte više|Mehr erfahren|Scopri di più",
  open: "Otvori|Open|Otvori|Öffnen|Apri",
  tilt: "Na kip|Tilt|Na otklop|Kippen|A ribalta",
  how: "Način otvaranja|Opening mechanism|Način otvaranja|Öffnungsart|Tipo di apertura",
  finish: "Boja|Colour|Boja|Farbe|Colore",
  profile: "Profil|Profile|Profil|Profil|Profilo",
  hardware: "Okov|Hardware|Okov|Beschläge|Ferramenta",
  glass: "Staklo|Glass|Staklo|Glas|Vetro",
  layers: "Zastakljivanje|Glazing|Ostakljenje|Verglasung|Vetratura",
  option: "Izbor|Options|Izbor|Auswahl|Opzioni",
  hint: "Prikaz je ilustrativan. ORING proverava izvodljivost prema merama otvora.|Illustration only. ORING checks feasibility against your dimensions.|Prikaz je ilustrativan. ORING provjerava izvedivost prema mjerama otvora.|Beispielansicht. ORING prüft die Machbarkeit anhand Ihrer Maße.|Immagine indicativa. ORING verifica la fattibilità in base alle misure.",
  faq: "Česta pitanja|FAQs|Česta pitanja|Häufige Fragen|Domande frequenti",
  measure:
    "Kako da izmerim otvor?|How do I measure an opening?|Kako izmjeriti otvor?|Wie messe ich die Öffnung?|Come misurare il vano?",
  guide:
    "Izmerite širinu i visinu od zida do zida na nekoliko mesta. Zapišite najmanju od svake mere u cm. Pre izrade proveravamo mere na objektu.|Measure wall to wall in several places. Note the smallest width and height in cm. We check the measurements on site before production.|Izmjerite širinu i visinu od zida do zida na nekoliko mjesta. Zapišite najmanju od svake mjere u cm. Prije izrade provjeravamo mjere na objektu.|Messen Sie zwischen den Wänden an mehreren Stellen. Notieren Sie die kleinste Breite und Höhe in cm. Vor der Fertigung messen wir vor Ort nach.|Misura la larghezza e l’altezza da muro a muro in più punti. Annota il valore minimo di ciascuna in cm. Verifichiamo le misure sul posto prima della produzione.",
  when: "Kada dobijam cenu i rok?|When will I know the price and lead time?|Kada dobivam cijenu i rok?|Wann erfahre ich Preis und Lieferzeit?|Quando saprò il prezzo e i tempi?",
  time: "Pošaljite opis posla ili projekat. Cenu i rok dogovaramo nakon provere specifikacije.|Send a description or plans. We confirm pricing and timing after reviewing the details.|Pošaljite opis posla ili projekt. Cijenu i rok dogovaramo nakon provjere specifikacije.|Schicken Sie uns eine Beschreibung oder Pläne. Nach Prüfung der Angaben klären wir Preis und Termin.|Invia una descrizione o il progetto. Confermiamo prezzo e tempi dopo aver verificato le specifiche.",
  quick: "Brz upit|Quick request|Brzi upit|Kurzanfrage|Richiesta rapida",
  detail: "Po otvorima|By opening|Po otvorima|Je Öffnung|Per vano",
  name: "Ime i prezime|Full name|Ime i prezime|Vor- und Nachname|Nome e cognome",
  area: "Mesto ugradnje|Installation location|Mjesto ugradnje|Montageort|Luogo di installazione",
  email: "E-pošta|Email|E-pošta|E-Mail|Email",
  showMap:
    "Prikaži Google mapu|Show Google map|Prikaži Google kartu|Google-Karte anzeigen|Mostra mappa Google",
  verify:
    "Provera u toku. Ako se ne završi, pozovite nas ili nam pišite na|Verifying. If verification stalls, call or email us at|Provjera traje. Ako se ne dovrši, nazovite ili pišite na|Prüfung läuft. Bei Problemen rufen Sie uns an oder schreiben Sie an|Verifica in corso. Se non termina, chiama o scrivi a",
  client: "Upit šaljem za|Request for|Upit šaljem za|Anfrage für|Richiesta per",
  depth:
    "Ugradna dubina|Installation depth|Ugradbena dubina|Bautiefe|Profondità di posa",
  breakLabel:
    "Termo-prekid|Thermal break|Toplinski prekid|Thermische Trennung|Taglio termico",
  breakText:
    "Izolacioni spoj razdvaja unutrašnji i spoljašnji deo aluminijumskog profila i usporava prenos toplote.|An insulating strip separates the inner and outer aluminium sections to reduce heat transfer.|Izolacijski spoj razdvaja unutarnji i vanjski dio aluminijskog profila i usporava prijenos topline.|Ein Isoliersteg trennt die innere und äußere Aluminiumschale und reduziert die Wärmeübertragung.|Una barriera isolante separa i due gusci di alluminio e limita il passaggio del calore.",
  screens:
    "Integrisani komarnik|Integrated insect screen|Ugrađeni komarnik|Integrierter Insektenschutz|Zanzariera integrata",
  notes: "Poruka|Message|Poruka|Nachricht|Messaggio",
  consent:
    "Saglasan sam da me ORING kontaktira povodom upita.|I agree to be contacted by ORING about this request.|Pristajem da me ORING kontaktira u vezi s upitom.|ORING darf mich zu dieser Anfrage kontaktieren.|Acconsento a essere contattato da ORING per questa richiesta.",
  file: "Fotografije, skice ili PDF|Photos, sketches or PDF|Fotografije, skice ili PDF|Fotos, Skizzen oder PDF|Foto, disegni o PDF",
  send: "Pošaljite upit|Send request|Pošaljite upit|Anfrage senden|Invia richiesta",
  success:
    "Upit je primljen. Hvala!|Request received. Thank you!|Upit je zaprimljen. Hvala!|Anfrage erhalten. Vielen Dank!|Richiesta ricevuta. Grazie!",
  fail: "Upit nije potvrđen. Proverite podatke i pokušajte ponovo ili nas pozovite.|Request unconfirmed. Check your details and retry or call us.|Upit nije potvrđen. Provjerite podatke i pokušajte ponovo ili nas nazovite.|Anfrage nicht bestätigt. Prüfen Sie Ihre Angaben und versuchen Sie es erneut oder rufen Sie uns an.|Richiesta non confermata. Verifica i dati e riprova o chiamaci.",
  item: "Proizvod|Product|Proizvod|Produkt|Prodotto",
  width: "Širina|Width|Širina|Breite|Larghezza",
  height: "Visina|Height|Visina|Höhe|Altezza",
  quantity: "Komada|Quantity|Komada|Stück|Quantità",
  add: "Dodajte otvor|Add opening|Dodaj otvor|Öffnung hinzufügen|Aggiungi vano",
  remove: "Ukloni|Remove|Ukloni|Entfernen|Rimuovi",
  opening: "Otvor|Opening|Otvor|Öffnung|Vano",
  all: "Sve|All|Sve|Alle|Tutti",
  building: "Objekat|Building|Objekt|Gebäude|Edificio",
  before: "Pre|Before|Prije|Vorher|Prima",
  after: "Posle|After|Poslije|Nachher|Dopo",
  none: "Nema radova za ovaj izbor.|No matching projects.|Nema odgovarajućih radova.|Keine passenden Projekte.|Nessun progetto corrispondente.",
};
export const swatches = [
  "Bela|White|Bijela|Weiß|Bianco",
  "Antracit|Anthracite|Antracit|Anthrazit|Antracite",
  "Orah|Walnut|Orah|Nussbaum|Noce",
  "Zlatni hrast|Golden oak|Zlatni hrast|Goldeiche|Rovere dorato",
  "Eloksirani aluminijum|Anodised aluminium|Eloksirani aluminij|Eloxiertes Aluminium|Alluminio anodizzato",
  "Braon|Brown|Smeđa|Braun|Marrone",
];
const special =
  "Posebna plastifikacija|Custom powder coating|Posebna plastifikacija|Pulverbeschichtung nach Wunsch|Verniciatura a polvere personalizzata";
const coat = ["RAL", special],
  frame = ["PVC", "ALU"],
  glazing = {
    layers: [
      "Dvoslojno|Double|Dvoslojno|Zweifach|Doppio",
      "Troslojno|Triple|Troslojno|Dreifach|Triplo",
    ],
    glass: [
      "Obično|Standard|Obično|Standard|Standard",
      "Niskoemisiono sa argonom|Low-E with argon|Niskoemisijsko s argonom|Low-E mit Argon|Basso emissivo con argon",
      "4S · Četiri godišnja doba|4S · Four seasons|4S · Četiri godišnja doba|4S · Vier Jahreszeiten|4S · Quattro stagioni",
    ],
  };
const fittings = ["MACO", "Vorne"],
  drive = [
    "Ručno|Manual|Ručno|Manuell|Manuale",
    "Elektromotor sa prekidačem|Motor with wall switch|Motor s prekidačem|Motor mit Schalter|Motore con interruttore",
    "Daljinski upravljač|Remote control|Daljinski upravljač|Fernbedienung|Telecomando",
  ];
Object.assign(ui, {
  material: "Materijal|Material|Materijal|Material|Materiale",
  panel:
    "Ukrasni panel|Decorative panel|Ukrasna ploča|Türfüllung|Pannello decorativo",
  housing: "Kutija|Box|Kutija|Kasten|Cassonetto",
  slats: "Lamelice|Slats|Lamele|Lamellen|Stecche",
  rails: "Vođice|Guides|Vodilice|Führungsschienen|Guide",
  drive: "Upravljanje|Operation|Upravljanje|Bedienung|Comando",
  size: "Dimenzije|Dimensions|Dimenzije|Maße|Dimensioni",
  brand: "Proizvođač|Manufacturer|Proizvođač|Hersteller|Produttore",
  extra:
    "Ručice, šarke i drugi detalji|Handles, hinges and other details|Ručke, šarke i drugi detalji|Griffe, Bänder und weitere Wünsche|Maniglie, cerniere e altri dettagli",
  glassHelp:
    "Dva ili tri stakla razdvojena su međuprostorom. Niskoemisioni premaz smanjuje gubitak toplote, a argon poboljšava izolaciju. Staklo 4S dodatno ograničava zagrevanje od sunca.|Double or triple panes enclose insulating gaps. Low-E coatings reduce heat loss and argon improves insulation. 4S also limits solar heat gain.|Dva ili tri stakla odvojena su međuprostorom. Niskoemisijski premaz smanjuje gubitak topline, a argon poboljšava izolaciju. Staklo 4S smanjuje i zagrijavanje od sunca.|Zwei oder drei Scheiben umschließen isolierende Zwischenräume. Low-E reduziert Wärmeverluste, Argon verbessert die Dämmung. 4S begrenzt zusätzlich die Sonnenwärme.|Due o tre lastre racchiudono intercapedini isolanti. Il rivestimento basso emissivo limita le dispersioni e l’argon migliora l’isolamento. Il vetro 4S limita anche il calore solare.",
  hinges:
    "Ručice po izboru i mogućnost skrivenih šarki. Vrsta okova zavisi od sistema, dimenzija i težine krila.|Choose handles and request concealed hinges. Hardware depends on system, sash size and weight.|Ručke po izboru i mogućnost skrivenih šarki. Okov ovisi o sustavu, veličini i težini krila.|Griffe nach Wahl, verdeckte Bänder auf Wunsch. Die Beschläge richten sich nach System, Flügelgröße und Gewicht.|Maniglie a scelta e cerniere a scomparsa su richiesta. La ferramenta dipende dal sistema, dalle dimensioni e dal peso dell’anta.",
});
export const groups = [
  "Prozori i vrata|Windows and doors|Prozori i vrata|Fenster und Türen|Finestre e porte",
  "Roletne i komarnici|Shutters and screens|Rolete i komarnici|Rollläden und Insektenschutz|Avvolgibili e zanzariere",
  "Garažna vrata|Garage doors|Garažna vrata|Garagentore|Porte da garage",
  "Fasade i izlozi|Façades and shopfronts|Fasade i izlozi|Fassaden und Schaufenster|Facciate e vetrine",
];
export const products = [
  [
    "pvc",
    0,
    "PVC stolarija|PVC windows and doors|PVC stolarija|Kunststofffenster und -türen|Serramenti in PVC",
    "Belgijski Deceuninck profili za prozore i balkonska vrata. Izaberite broj komora, a mi ćemo prema otvoru preporučiti odgovarajuću ugradnu dubinu.|Belgian Deceuninck profiles for windows and balcony doors. Select the chamber count and we’ll recommend the installation depth.|Belgijski Deceuninck profili za prozore i balkonska vrata. Odaberite broj komora, a mi ćemo preporučiti ugradbenu dubinu.|Belgische Deceuninck-Profile für Fenster und Balkontüren. Wählen Sie die Kammerzahl. Wir empfehlen die passende Bautiefe.|Profili belgi Deceuninck per finestre e portefinestre. Scegli il numero di camere e ti consiglieremo la profondità di posa.",
    "pvc",
    {
      profile: [
        "5 komora · 2 zaptivke|5 chambers · 2 seals|5 komora · 2 brtve|5 Kammern · 2 Dichtungen|5 camere · 2 guarnizioni",
        "6 komora · 3 zaptivke|6 chambers · 3 seals|6 komora · 3 brtve|6 Kammern · 3 Dichtungen|6 camere · 3 guarnizioni",
      ],
      finish: swatches.slice(0, 4),
      hardware: fittings,
      ...glazing,
    },
  ],
  [
    "alu",
    0,
    "ALU stolarija|Aluminium windows and doors|ALU stolarija|Aluminiumfenster und -türen|Serramenti in alluminio",
    "Za grejane prostore razmotrite profil sa termo-prekidom koji usporava prenos toplote. Za unutrašnje pregrade često je dovoljan hladni profil. Navedite RAL šifru ili opišite završnu obradu.|Thermally broken frames help limit heat transfer in heated rooms. Uninsulated profiles often suit internal partitions. Specify a RAL code or describe the finish.|Za grijane prostore razmotrite profil s toplinskim prekidom. Za unutarnje pregrade često je dovoljan hladni profil. Navedite RAL oznaku ili opišite završnu obradu.|Thermisch getrennte Profile reduzieren Wärmeverluste in beheizten Räumen. Für Innenwände genügen oft ungedämmte Profile. Geben Sie die RAL-Nummer oder Oberfläche an.|I profili a taglio termico limitano le dispersioni nei locali riscaldati. Per i divisori interni spesso basta un profilo freddo. Indica il codice RAL o descrivi la finitura.",
    "alu",
    {
      brand: ["Aluris", "Alumil"],
      profile: [
        "Topli · sa termo-prekidom|Thermally broken|Topli · s toplinskim prekidom|Thermisch getrennt|A taglio termico",
        "Hladni · bez termo-prekida|Non-thermally broken|Hladni · bez toplinskog prekida|Ungedämmt|A taglio freddo",
      ],
      finish: coat,
      hardware: [...fittings, "Stublina"],
      ...glazing,
    },
  ],
  [
    "klizni",
    0,
    "Klizni sistemi|Sliding systems|Klizni sustavi|Schiebesysteme|Sistemi scorrevoli",
    "Za prozore i vrata PSK omogućava kip i pomeranje krila u stranu. Kod HST sistema krilo se podiže i klizi uz drugi deo otvora.|PSK windows and doors tilt for ventilation and slide sideways. HST lifts the panel before it slides past the other section.|Za prozore i vrata PSK omogućuje otklop i pomicanje krila u stranu. Kod HST sustava krilo se podiže i klizi uz drugi dio otvora.|PSK-Fenster und -Türen lassen sich kippen und seitlich verschieben. Beim HST wird der Flügel angehoben und zur Seite geschoben.|Con il PSK finestre e porte si aprono a ribalta e scorrono lateralmente. Nell’HST l’anta si solleva e poi scorre.",
    "klizni",
    {
      material: frame,
      how: [
        "PSK · Uskočno-klizni|PSK · Tilt and slide|PSK · Otklopno-klizni|PSK · Parallel-Schiebe-Kipp|PSK · Scorrevole a ribalta",
        "HST · Podizno-klizni|HST · Lift and slide|HST · Podizno-klizni|HST · Hebeschiebe|HST · Alzante scorrevole",
      ],
      ...glazing,
    },
  ],
  [
    "ulazna",
    0,
    "Ulazna vrata|Entrance doors|Ulazna vrata|Haustüren|Porte d’ingresso",
    "Pošaljite primer vrata koja vam se dopadaju. Kod više dobavljača tražimo odgovarajući PVC ili INOX panel. Birate rukohvat i možete zatražiti skrivene šarke.|Send an example you like. We source PVC and stainless steel panels from several suppliers. Choose a pull handle and request concealed hinges.|Pošaljite primjer vrata. Kod više dobavljača tražimo PVC ili INOX ploču. Odaberite rukohvat i zatražite skrivene šarke.|Senden Sie uns ein Beispiel. Wir beziehen PVC- oder Edelstahlfüllungen von mehreren Anbietern. Griffe nach Wahl und verdeckte Bänder auf Anfrage.|Inviaci un esempio. Cerchiamo pannelli in PVC o acciaio inox presso diversi fornitori. Scegli il maniglione e richiedi le cerniere a scomparsa.",
    "vrata",
    { material: frame, panel: ["PVC", "INOX"] },
  ],
  [
    "sigurnosna",
    0,
    "Sigurnosna vrata za stan|Security doors for flats|Protuprovalna vrata za stan|Wohnungssicherheitstüren|Porte blindate",
    "Blindirana vrata u tri standardne dimenzije. Gledano sa strane na kojoj vidite šarke, izaberite levo ili desno.|Three standard sizes. Choose left or right as viewed from the hinge side.|Tri standardne dimenzije. Odaberite lijevo ili desno gledano sa strane na kojoj vidite šarke.|Drei Standardgrößen. Wählen Sie links oder rechts von der Bandseite aus gesehen.|Tre misure standard. Scegli destra o sinistra guardando la porta dal lato delle cerniere.",
    "vrata",
    {
      size: ["90 × 202 cm", "95 × 205 cm", "100 × 205 cm"],
      how: [
        "Levo|Left|Lijevo|Links|Sinistra",
        "Desno|Right|Desno|Rechts|Destra",
      ],
    },
  ],
  [
    "sobna",
    0,
    "Sobna vrata|Interior doors|Sobna vrata|Innentüren|Porte interne",
    "Medijapan sa dekorativnom folijom u različitim bojama i dezenima. Vrata poručujemo po meri i nemamo ih na stanju. Rok isporuke potvrđujemo uz ponudu.|MDF with decorative foil in various colours and patterns. Made to order, not stocked. Lead time is confirmed with the quote.|Medijapan s dekorativnom folijom u raznim bojama i uzorcima. Vrata naručujemo po mjeri i nemamo ih na zalihi. Rok potvrđujemo uz ponudu.|MDF mit Dekorfolie in verschiedenen Farben und Mustern. Maßanfertigung ohne Lagerbestand. Lieferzeit auf Anfrage.|MDF con pellicola decorativa in vari colori e motivi. Solo su misura, senza scorte. Tempi confermati nel preventivo.",
    "kvaka",
    {},
  ],
  [
    "roletne",
    1,
    "Roletne|Roller shutters|Rolete|Rollläden|Avvolgibili",
    "Spoljašnja ili unutrašnja kutija sa mogućnošću integrisanog komarnika. Izaberite materijal svakog dela i način upravljanja.|External or internal box with optional built-in flyscreen. Choose the material for each component and how to operate it.|Vanjska ili unutarnja kutija s mogućnošću ugradnje komarnika. Odaberite materijal svakog dijela i način upravljanja.|Außen- oder Innenkasten mit optionalem Insektenschutz. Wählen Sie Material und Bedienung.|Cassonetto esterno o interno con zanzariera integrabile. Scegli i materiali e il tipo di comando.",
    "roletne",
    {
      option: [
        "Spoljašnja|External|Vanjska|Außen|Esterno",
        "Unutrašnja|Internal|Unutarnja|Innen|Interno",
      ],
      housing: frame,
      slats: frame,
      rails: frame,
      drive: [
        "Ručno, pomoću gurtne|Manual with strap|Ručno, trakom|Manuell mit Gurt|Manuale con cinghia",
        ...drive.slice(1),
      ],
      screens: ["Da|Yes|Da|Ja|Sì", "Ne|No|Ne|Nein|No"],
      finish: swatches.slice(0, 5),
    },
  ],
  [
    "komarnici",
    1,
    "Komarnici|Insect screens|Komarnici|Insektenschutz|Zanzariere",
    "Za prolaz na terasu praktičan je plise komarnik koji se sklapa u stranu. Za velike otvore nudimo i dvokrilnu verziju.|A pleated screen folds sideways for access to a terrace. We also offer a double version for large openings.|Za izlaz na terasu praktičan je plise komarnik koji se sklapa u stranu. Za velike otvore nudimo dvokrilnu izvedbu.|Plissees lassen sich für den Zugang zur Terrasse seitlich zusammenschieben. Für große Öffnungen gibt es zweiflügelige Modelle.|La rete plissettata si raccoglie lateralmente per accedere al terrazzo. Per grandi aperture proponiamo anche la versione a due ante.",
    "komarnik",
    {
      option: [
        "Fiksni|Fixed|Fiksni|Fest|Fissa",
        "Rolo|Roller|Rolo|Rollo|A rullo",
        "Plise|Pleated|Plise|Plissee|Plissettata",
        "Dvokrilni plise|Double pleated|Dvokrilni plise|Zweiflügeliges Plissee|Plissettata a due ante",
        "Integrisani|Integrated|Integrirani|Integriert|Integrata",
      ],
      finish: [swatches[0], swatches[1], swatches[5], special],
    },
  ],
  [
    "garaza",
    2,
    groups[2],
    "Rolo vrata se namotavaju iznad otvora, a segmentna se podižu uz plafon. Za segmentna nudimo pešačka vrata, prozore i svetlosne otvore. Dostupne su različite boje i imitacije drveta.|Roller doors coil above the opening. Sectional doors run along the ceiling and can include a pedestrian door and windows. Choose colours or wood effects.|Rolo vrata namataju se iznad otvora, a sekcijska se podižu uz strop. Moguća su pješačka vrata i prozori. Birajte boje i imitacije drva.|Rolltore wickeln sich über der Öffnung auf. Sektionaltore laufen unter der Decke und sind mit Schlupftüren und Fenstern erhältlich. Farben und Holzdekore nach Wahl.|Le serrande si avvolgono sopra il vano. I portoni sezionali scorrono a soffitto e possono avere porte pedonali e finestre. Vari colori ed effetti legno.",
    "garaza",
    {
      option: [
        "Rolo|Roller|Rolo|Rolltor|Avvolgibile",
        "Segmentna|Sectional|Sekcijska|Sektionaltor|Sezionale",
      ],
      drive,
    },
  ],
  [
    "fasade",
    3,
    groups[3],
    "Za lokale i poslovne objekte izrađujemo izloge i staklene fasade. Pošaljite crtež sa dimenzijama i rasporedom otvora.|We make shopfronts and glazed façades for commercial buildings. Send a drawing with dimensions and opening positions.|Za lokale i poslovne objekte izrađujemo izloge i staklene fasade. Pošaljite nacrt s mjerama i rasporedom otvora.|Wir fertigen Schaufenster und Glasfassaden für Gewerbeobjekte. Senden Sie uns einen Plan mit Maßen und Öffnungen.|Realizziamo vetrine e facciate in vetro per edifici commerciali. Inviaci un disegno con misure e disposizione delle aperture.",
    "alu",
    {
      brand: ["Aluris", "Alumil"],
      option: [
        "Klasična|Conventional|Klasična|Pfosten-Riegel|Tradizionale",
        "Polustrukturalna|Semi-structural|Polustrukturalna|Halbstrukturell|Semistrutturale",
        "Strukturalna|Structural|Strukturalna|Strukturell|Strutturale",
        "Izlog|Shopfront|Izlog|Schaufenster|Vetrina",
      ],
    },
  ],
].map(([id, group, title, body, pic, fields]) => ({
  id,
  group,
  title,
  body,
  image: "/foto/" + (pic === "kvaka" ? "izrada" : pic) + ".webp",
  fields,
}));
export const defaults = {
  theme: "teget",
  phone: "063 416 033",
  second: "063 416 695",
  email: "oringnispvc@gmail.com",
  ig: "oring.rs",
  address: "Jovana Ristića 59, Niš",
  office: "Ćirila i Metodija 35, Niš",
  hours: "08.00–16.00",
  hoursNote: "",
  hero: "/foto/kuca.webp",
  logo: "/oring.webp",
  story: "/foto/izrada.webp",
  motion: true,
  serif: false,
  copy: {},
  projects: [],
  items: {},
};
export const palette = {
  teget: "#020f2b",
  bor: "#103932",
  grafit: "#212322",
  bordo: "#401522",
  bronza: "#39291c",
};
export const states = [
  "Nov",
  "U obradi",
  "Ponuda poslata",
  "Prihvaćen",
  "Odbijen",
];
export function catalog(c) {
  return [
    ...products,
    ...Object.keys(c.items)
      .filter((id) => id.startsWith("nov-"))
      .map((id) => ({ id, fields: {} })),
  ]
    .map((p) => ({ ...p, ...c.items[p.id] }))
    .filter((p) => !p.hidden);
}
