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
  work: "Odrađeni projekti|Completed projects|Izvedeni projekti|Referenzen|Progetti realizzati",
  about: "O nama|About us|O nama|Über uns|Chi siamo",
  contact: "Kontakt|Contact|Kontakt|Kontakt|Contatti",
  hero: "ALU i PVC\nstolarija po meri|Bespoke windows & doors\nin PVC and aluminium|PVC i ALU\nstolarija po mjeri|Fenster und Türen\nnach Maß|Serramenti in PVC e\nalluminio su misura",
  since:
    "Sa vama od 2001. godine|With you since 2001|S vama od 2001. godine|Seit 2001 für Sie da|Al vostro fianco dal 2001",
  preparing:
    "U pripremi|Coming soon|U pripremi|In Vorbereitung|In preparazione",
  projectIntro:
    "Ovde ćemo objaviti fotografije naših radova, sa kratkim opisom i lokacijom svakog projekta.|We’ll share photos of our completed projects here, with a short description and location for each one.|Ovdje ćemo objaviti fotografije naših radova s kratkim opisom i lokacijom svakog projekta.|Hier zeigen wir demnächst Fotos unserer Projekte mit einer kurzen Beschreibung und dem jeweiligen Standort.|Qui pubblicheremo le foto dei nostri lavori con una breve descrizione e la località di ogni progetto.",
  illustration:
    "Fotografije u ponudi služe kao ilustracija i ne prikazuju radove firme ORING.|The product photos are for illustration only and do not show ORING projects.|Fotografije u ponudi služe kao ilustracija i ne prikazuju radove tvrtke ORING.|Die Produktfotos dienen der Veranschaulichung und zeigen keine von ORING ausgeführten Arbeiten.|Le foto dei prodotti sono illustrative e non raffigurano lavori realizzati da ORING.",
  catalog:
    "Naša ponuda|Our range|Naša ponuda|Unser Sortiment|La nostra offerta",
  company:
    "Porodična firma iz Niša|A family business in Niš|Obiteljska tvrtka iz Niša|Familienbetrieb aus Niš|Un’azienda familiare di Niš",
  story:
    "Od 2001. godine u našoj proizvodnji u Nišu izrađujemo PVC i ALU prozore i vrata po meri. Naš vrhunski tim majstora sa dugogodišnjim iskustvom brine o svakom detalju, od provere mera do završnog podešavanja okova nakon montaže.\n\nIza nas su brojni projekti širom Srbije i u više evropskih zemalja, od zamene jednog prozora u stanu do opremanja čitavih stambenih i poslovnih zgrada.|Since 2001, we’ve made bespoke PVC and aluminium windows and doors at our own production facility in Niš. Our highly skilled team brings years of experience to every installation, from checking the measurements to making the final adjustments to the hardware.\n\nAcross Serbia and several other European countries, our projects range from replacing a single window in a flat to fitting windows and doors throughout entire residential and commercial buildings.|Od 2001. godine u našoj proizvodnji u Nišu izrađujemo PVC i ALU prozore i vrata po mjeri. Naš vrhunski tim majstora s dugogodišnjim iskustvom brine o svakom detalju, od provjere mjera do završnog podešavanja okova nakon ugradnje.\n\nIza nas su brojni projekti diljem Srbije i u više europskih zemalja, od zamjene jednog prozora u stanu do opremanja cijelih stambenih i poslovnih zgrada.|Seit 2001 fertigen wir in unserem Werk in Niš Fenster und Türen aus PVC und Aluminium nach Maß. Unser Team aus hochqualifizierten Handwerkern mit langjähriger Erfahrung achtet auf jedes Detail, vom Prüfen der Maße bis zur Feinjustierung der Beschläge nach der Montage.\n\nIn Serbien und weiteren europäischen Ländern haben wir zahlreiche Projekte realisiert, vom Austausch eines einzelnen Fensters in einer Wohnung bis zur Ausstattung ganzer Wohn- und Geschäftsgebäude.|Dal 2001 realizziamo finestre e porte su misura in PVC e alluminio nel nostro stabilimento di Niš. La nostra squadra di artigiani altamente qualificati, con anni di esperienza, cura ogni dettaglio, dalla verifica delle misure alla regolazione finale della ferramenta dopo la posa.\n\nIn Serbia e in diversi altri Paesi europei abbiamo realizzato numerosi progetti, dalla sostituzione di una singola finestra in un appartamento alla posa dei serramenti di interi edifici residenziali e commerciali.",
  service:
    "U salonu zajedno biramo profil, staklo i način otvaranja prema položaju prostorije, veličini otvora i vašim navikama.\n\nStolariju izrađujemo u sopstvenom pogonu, a ugrađuje je naša ekipa. Pri zameni u ponudu po dogovoru uključujemo demontažu i odvoz stare stolarije. Našim kupcima pružamo servis isključivo za stolariju iz naše proizvodnje.|At our showroom we choose the profile, glass and opening mechanism with you, taking account of the room’s orientation, the opening size and your routine.\n\nWe make every unit in our own facility and our team installs it. We can include removal and disposal of old joinery in your quote. We service only windows and doors we manufacture.|U salonu zajedno biramo profil, staklo i način otvaranja prema položaju prostorije, veličini otvora i vašim navikama.\n\nStolariju izrađujemo u vlastitom pogonu i ugrađujemo s vlastitom ekipom. Po dogovoru u ponudu uključujemo demontažu i odvoz stare stolarije. Servisiramo isključivo stolariju koju smo proizveli.|In unserer Ausstellung wählen wir gemeinsam Profil, Glas und Öffnungsart passend zur Ausrichtung des Raumes, zur Größe der Öffnung und zu Ihren Gewohnheiten.\n\nWir fertigen im eigenen Werk und montieren mit unserem eigenen Team. Auf Wunsch nehmen wir Ausbau und Entsorgung in das Angebot auf. Unser Service gilt ausschließlich für Produkte aus eigener Fertigung.|In showroom scegliamo insieme profilo, vetro e apertura in base all’esposizione della stanza, alle dimensioni del vano e alle vostre abitudini.\n\nProduciamo nel nostro stabilimento e posiamo con una squadra interna. Su richiesta il preventivo include smontaggio e smaltimento dei vecchi infissi. L’assistenza è riservata ai serramenti di nostra produzione.",
  quote:
    "Zatražite ponudu|Request a quote|Zatražite ponudu|Angebot anfragen|Richiedi un preventivo",
  fullPhoto:
    "Prikaži celu sliku|View full image|Prikaži cijelu sliku|Ganzes Bild anzeigen|Mostra immagine intera",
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
  removal:
    "Da li uklanjate i odvozite staru stolariju?|Do you remove and take away old windows and doors?|Uklanjate li i odvozite staru stolariju?|Bauen Sie alte Fenster und Türen aus und transportieren Sie sie ab?|Vi occupate dello smontaggio e del ritiro dei vecchi infissi?",
  removalHelp:
    "Da. U upitu navedite da želite i demontažu i odvoz stare stolarije. Obe usluge po dogovoru uključujemo u ponudu za novu stolariju.|Yes. When requesting a quote for new windows or doors, let us know if you need the old ones removed and taken away. We can include both services in your quote by agreement.|Da. Pri upitu za novu stolariju navedite trebate li i demontažu s odvozom. Obje usluge po dogovoru uključujemo u ponudu.|Ja. Geben Sie bei Ihrer Anfrage für neue Fenster oder Türen an, ob Sie auch den Ausbau und Abtransport wünschen. Nach Absprache nehmen wir beide Leistungen in das Angebot auf.|Sì. Quando chiedete un preventivo per i nuovi infissi, indicate se desiderate anche lo smontaggio e il ritiro di quelli esistenti. Possiamo includere entrambi i servizi nel preventivo previo accordo.",
  quick: "Brz upit|Quick request|Brzi upit|Kurzanfrage|Richiesta rapida",
  detail: "Po otvorima|By opening|Po otvorima|Je Öffnung|Per vano",
  name: "Ime i prezime|Full name|Ime i prezime|Vor- und Nachname|Nome e cognome",
  area: "Mesto ugradnje|Installation location|Mjesto ugradnje|Montageort|Luogo di installazione",
  email: "E-pošta|Email|E-pošta|E-Mail|Email",
  showMap:
    "Prikaži Google mapu|Show Google map|Prikaži Google kartu|Google-Karte anzeigen|Mostra mappa Google",
  verify:
    "Provera u toku. Ako se ne završi, pozovite nas ili nam pišite na|Verifying. If verification stalls, call or email us at|Provjera traje. Ako se ne dovrši, nazovite ili pišite na|Prüfung läuft. Bei Problemen rufen Sie uns an oder schreiben Sie an|Verifica in corso. Se non termina, chiama o scrivi a",
  pvcSystems:
    "Deceuninck profili|Deceuninck profiles|Deceuninck profili|Deceuninck-Profile|Profili Deceuninck",
  aluSystems:
    "Aluris profili|Aluris profiles|Aluris profili|Aluris-Profile|Profili Aluris",
  ufHelp:
    "Uf pokazuje koliko toplote prolazi kroz ram i krilo. Niža vrednost znači bolju izolaciju. Vrednosti važe za prikazane preseke, a izolacija celog prozora zavisi i od stakla.|Uf measures heat transfer through the frame and sash. A lower value means better insulation. The figures are for the sections shown. The glazing also affects the performance of the whole window.|Uf označava prolazak topline kroz okvir i krilo. Niža vrijednost znači bolju izolaciju. Podaci se odnose na prikazane presjeke, a na izolaciju cijelog prozora utječe i staklo.|Uf beschreibt den Wärmedurchgang durch Rahmen und Flügel. Je niedriger der Wert, desto besser die Dämmung. Die Werte gelten für die gezeigten Querschnitte. Beim gesamten Fenster zählt auch die Verglasung.|Uf indica il passaggio di calore attraverso il telaio e l’anta. Più basso è il valore, migliore è l’isolamento. I dati si riferiscono alle sezioni illustrate. Anche il vetro incide sull’isolamento della finestra completa.",
  sectionView:
    "Uvećaj presek|Enlarge cross-section|Povećaj presjek|Querschnitt vergrößern|Ingrandisci la sezione",
  depth:
    "Ugradna dubina|Installation depth|Ugradbena dubina|Bautiefe|Profondità di posa",
  breakLabel:
    "Termo-prekid|Thermal break|Toplinski prekid|Thermische Trennung|Taglio termico",
  breakText:
    "Izolacioni spoj razdvaja unutrašnji i spoljašnji deo aluminijumskog profila i usporava prenos toplote.|An insulating strip separates the inner and outer aluminium sections to reduce heat transfer.|Izolacijski spoj razdvaja unutarnji i vanjski dio aluminijskog profila i usporava prijenos topline.|Ein Isoliersteg trennt die innere und äußere Aluminiumschale und reduziert die Wärmeübertragung.|Una barriera isolante separa i due gusci di alluminio e limita il passaggio del calore.",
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
  material: "Materijal|Material|Materijal|Material|Materiale",
  panel:
    "Ukrasni panel|Decorative panel|Ukrasna ploča|Türfüllung|Pannello decorativo",
  housing: "Kutija|Box|Kutija|Kasten|Cassonetto",
  slats: "Lamelice|Slats|Lamele|Lamellen|Stecche",
  rails: "Vođice|Guides|Vodilice|Führungsschienen|Guide",
  drive: "Upravljanje|Operation|Upravljanje|Bedienung|Comando",
  size: "Standardne dimenzije|Standard sizes|Standardne dimenzije|Standardmaße|Dimensioni standard",
  brand: "Proizvođač|Manufacturer|Proizvođač|Hersteller|Produttore",
  extra:
    "Dodatne želje za ovaj otvor|Special requests for this opening|Dodatne želje za ovaj otvor|Weitere Wünsche für diese Öffnung|Altre richieste per questo vano",
  glassHelp:
    "Dva ili tri stakla razdvojena su međuprostorom. Niskoemisioni premaz smanjuje gubitak toplote, a argon poboljšava izolaciju. Staklo 4S dodatno ograničava zagrevanje od sunca.|Double or triple panes enclose insulating gaps. Low-E coatings reduce heat loss and argon improves insulation. 4S also limits solar heat gain.|Dva ili tri stakla odvojena su međuprostorom. Niskoemisijski premaz smanjuje gubitak topline, a argon poboljšava izolaciju. Staklo 4S smanjuje i zagrijavanje od sunca.|Zwei oder drei Scheiben umschließen isolierende Zwischenräume. Low-E reduziert Wärmeverluste, Argon verbessert die Dämmung. 4S begrenzt zusätzlich die Sonnenwärme.|Due o tre lastre racchiudono intercapedini isolanti. Il rivestimento basso emissivo limita le dispersioni e l’argon migliora l’isolamento. Il vetro 4S limita anche il calore solare.",
  hinges:
    "Ručice po izboru i mogućnost skrivenih šarki. Vrsta okova zavisi od sistema, dimenzija i težine krila.|Choose handles and request concealed hinges. Hardware depends on system, sash size and weight.|Ručke po izboru i mogućnost skrivenih šarki. Okov ovisi o sustavu, veličini i težini krila.|Griffe nach Wahl, verdeckte Bänder auf Wunsch. Die Beschläge richten sich nach System, Flügelgröße und Gewicht.|Maniglie a scelta e cerniere a scomparsa su richiesta. La ferramenta dipende dal sistema, dalle dimensioni e dal peso dell’anta.",
  ral: "Po želji radimo i plastifikaciju u bojama iz RAL karte.|Powder coating in RAL colours is available on request.|Na zahtjev nudimo plastifikaciju u bojama iz RAL karte.|Pulverbeschichtung in RAL-Farben auf Wunsch.|Su richiesta offriamo la verniciatura a polvere nei colori della cartella RAL.",
  maco: "Kod austrijskog okova MACO posebno cenimo preciznost pri okretanju ručice. U sistemima MACO MULTI šarke nose krilo, a mehanizam po obodu privlači ga uz ram na više mesta. Tako se krilo ravnomerno oslanja na dihtung gume. Za veća i teža krila biramo odgovarajuću nosivost šarki.|What we particularly like about Austrian MACO hardware is the precise feel of the handle. In MACO MULTI systems, the hinges support the sash while locking points around the perimeter draw it evenly against the seals. We match hinge capacity to the weight of larger sashes.|Kod austrijskog okova MACO posebno cijenimo preciznost pri okretanju ručke. U sustavima MACO MULTI šarke nose krilo, a mehanizam po obodu privlači ga uz okvir na više mjesta. Krilo tako ravnomjerno prianja uz brtve. Za teža krila biramo šarke odgovarajuće nosivosti.|An den österreichischen MACO-Beschlägen schätzen wir die präzise Griffbedienung. Bei MACO MULTI tragen die Bänder den Flügel. Mehrere Verriegelungspunkte ziehen ihn gleichmäßig an die Dichtungen. Die Tragfähigkeit der Bänder stimmen wir auf das Flügelgewicht ab.|Della ferramenta austriaca MACO apprezziamo la precisione della maniglia. Nei sistemi MACO MULTI le cerniere sostengono l’anta e i punti di chiusura perimetrali la fanno aderire uniformemente alle guarnizioni. Scegliamo le cerniere in base al peso dell’anta.",
  vorne:
    "Vorne nudi okove za PVC i aluminijumske prozore. Kod zaokretno-nagibnih krila jednom ručicom birate između provetravanja na kip i potpunog otvaranja. Zatvarače i prihvatnike usklađujemo sa izabranim profilom.|Vorne makes hardware for PVC and aluminium windows. On tilt-and-turn sashes, a single handle switches between tilting for ventilation and opening fully. We match the locking points and strikers to your profile.|Vorne nudi okove za PVC i aluminijske prozore. Kod zaokretno-otklopnih krila jednom ručkom birate između provjetravanja na otklop i potpunog otvaranja. Zatvarače i prihvatnike prilagođavamo profilu.|Vorne bietet Beschläge für Kunststoff- und Aluminiumfenster. Bei Dreh-Kipp-Flügeln wählen Sie mit einem Griff zwischen Kippen zum Lüften und vollständigem Öffnen. Verriegelungen und Schließbleche passen wir an das Profil an.|Vorne offre ferramenta per finestre in PVC e alluminio. Con una sola maniglia si passa dalla ribalta per arieggiare all’apertura completa. Abbiniamo punti di chiusura e incontri al profilo scelto.",
  partners:
    "Naši partneri|Our partners|Naši partneri|Unsere Partner|I nostri partner",
  browse:
    "Pogledajte ponudu|Browse products|Pogledajte ponudu|Produkte entdecken|Scopri i prodotti",
};
export const swatches = [
  "Bela|White|Bijela|Weiß|Bianco",
  "Antracit|Anthracite|Antracit|Anthrazit|Antracite",
  "Orah|Walnut|Orah|Nussbaum|Noce",
  "Zlatni hrast|Golden oak|Zlatni hrast|Goldeiche|Rovere dorato",
  "Eloksirani aluminijum|Anodised aluminium|Eloksirani aluminij|Eloxiertes Aluminium|Alluminio anodizzato",
  "Braon|Brown|Smeđa|Braun|Marrone",
];
const fiveChambers =
  "5 komora · 2 dihtung gume|5 chambers · 2 seals|5 komora · 2 brtve|5 Kammern · 2 Dichtungen|5 camere · 2 guarnizioni";
const sixChambers =
  "6 komora · 3 dihtung gume|6 chambers · 3 seals|6 komora · 3 brtve|6 Kammern · 3 Dichtungen|6 camere · 3 guarnizioni";
export const pvcProfiles = [
  {
    model: "Carisma",
    file: "carisma",
    depth: 70,
    spec: fiveChambers,
    uf: "1.3",
    note: "Osnovni petokomorni sistem za prozore i balkonska vrata. Dihtung gume prate unutrašnju i spoljašnju ivicu rama.|A five-chamber system for windows and balcony doors with an inner and an outer seal.|Osnovni peterokomorni sustav za prozore i balkonska vrata s unutarnjom i vanjskom brtvom.|Fünfkammerprofil für Fenster und Balkontüren mit einer inneren und einer äußeren Dichtung.|Sistema a cinque camere per finestre e portefinestre con una guarnizione interna e una esterna.",
  },
  {
    model: "Elegant",
    file: "elegant",
    depth: 76,
    spec: sixChambers,
    uf: "0.93",
    note: "Savremen profil čistih linija. Treća dihtung guma u sredini profila dodatno štiti spoj rama i krila od prodora vazduha i vode.|A contemporary profile with clean lines. A third, central seal helps keep draughts and water out at the joint between frame and sash.|Suvremen profil čistih linija. Treća, srednja brtva dodatno štiti spoj okvira i krila od prodora zraka i vode.|Modernes Profil mit klaren Linien. Eine dritte, mittig angeordnete Dichtung schützt zwischen Rahmen und Flügel zusätzlich vor Zugluft und Wasser.|Profilo moderno dalle linee pulite. La terza guarnizione centrale limita le infiltrazioni di aria e acqua tra telaio e anta.",
  },
  {
    model: "Legend",
    file: "legend",
    depth: 80,
    spec: sixChambers,
    uf: "0.92",
    note: "Dublji profil sa srednjom dihtung gumom za prostorije u kojima su posebno važni toplotna izolacija i zaštita od buke.|A deeper profile with a central seal for rooms where thermal insulation and noise reduction are a priority.|Dublji profil sa srednjom brtvom za prostorije u kojima su posebno važni toplinska izolacija i zaštita od buke.|Tieferes Profil mit Mitteldichtung für Räume mit hohen Anforderungen an Wärme- und Schallschutz.|Profilo più profondo con guarnizione centrale per ambienti che richiedono un elevato isolamento termico e acustico.",
  },
];
export const aluProfiles = [
  {
    model: "H 5700",
    file: "h5700",
    spec: "Profil širine 57 mm bez termo-prekida za unutrašnje pregrade, vrata i izloge.|A 57 mm profile without a thermal break for internal partitions, doors and shopfronts.|Profil širine 57 mm bez toplinskog prekida za unutarnje pregrade, vrata i izloge.|57 mm breites Profil ohne thermische Trennung für Innenwände, Türen und Schaufenster.|Profilo da 57 mm senza taglio termico per divisori interni, porte e vetrine.",
  },
  {
    model: "T 6700",
    file: "t6700",
    spec: "Za prozore i vrata sa termo-prekidom od 24 mm. Poliamidne trake usporavaju prenos toplote kroz ram.|For windows and doors with a 24 mm thermal break. Polyamide strips reduce heat transfer through the frame.|Za prozore i vrata s toplinskim prekidom od 24 mm. Poliamidne trake smanjuju prijenos topline kroz okvir.|Für Fenster und Türen. 24 mm breite Polyamidstege reduzieren den Wärmedurchgang durch den Rahmen.|Per finestre e porte con taglio termico da 24 mm. Le barrette in poliammide riducono il passaggio di calore attraverso il telaio.",
  },
  {
    model: "T 7700",
    file: "t7700",
    spec: "Poliamidne trake širine 34 mm i dodatne LDPE ispune ispod stakla za prozore i vrata sa pojačanom izolacijom.|34 mm polyamide strips and extra LDPE inserts beneath the glazing improve insulation in windows and doors.|Poliamidne trake širine 34 mm i dodatne LDPE ispune ispod stakla za prozore i vrata s pojačanom izolacijom.|34 mm breite Polyamidstege und zusätzliche LDPE-Einlagen unter dem Glas verbessern die Dämmung von Fenstern und Türen.|Barrette in poliammide da 34 mm e inserti aggiuntivi in LDPE sotto il vetro migliorano l’isolamento di porte e finestre.",
  },
  {
    model: "PKS 6000",
    file: "pks6000",
    spec: "Podizno-klizni sistem za velike staklene površine. U zavisnosti od izvedbe, prima staklo težine do 400 kg.|A lift-and-slide system for large glazed openings. Supports glazing up to 400 kg depending on the configuration.|Podizno-klizni sustav za velike staklene površine. Ovisno o izvedbi, prima staklo težine do 400 kg.|Hebe-Schiebe-System für große Glasflächen. Je nach Ausführung sind Glasgewichte bis 400 kg möglich.|Sistema alzante scorrevole per grandi superfici vetrate, con vetri fino a 400 kg in base alla configurazione.",
  },
];
// The first two ALU choices are generic and available for both brands.
export const isAlurisModel = (index) => Number(index) >= 2;
export const products = [
  {
    id: "pvc",
    group: 0,
    title:
      "PVC stolarija|PVC windows and doors|PVC stolarija|Kunststofffenster und -türen|Serramenti in PVC",
    body: "Belgijski Deceuninck ubrajamo u sam vrh ponude PVC profila. Kod njihovih prozora i balkonskih vrata posebno cenimo kako se elegantne linije profila uklapaju sa dobrom toplotnom i zvučnom izolacijom.\n\nU PVC profile ugrađujemo čelična ojačanja. Debljinu čelika određujemo prema dimenzijama i konstrukciji svakog otvora, kako bi ram i krilo imali potrebnu čvrstinu.|We rate Belgium’s Deceuninck among the finest PVC profile manufacturers. For windows and balcony doors, we value the way their elegant lines combine with effective thermal and acoustic insulation.\n\nWe reinforce our PVC profiles with steel. We select the steel thickness to suit the size and construction of each opening, giving both frame and sash the strength they need.|Belgijski Deceuninck ubrajamo u sam vrh ponude PVC profila. Kod prozora i balkonskih vrata posebno cijenimo sklad elegantnih linija te dobre toplinske i zvučne izolacije.\n\nU PVC profile ugrađujemo čelična ojačanja. Debljinu čelika određujemo prema dimenzijama i konstrukciji svakog otvora kako bi okvir i krilo imali potrebnu čvrstoću.|Für uns gehört das belgische Unternehmen Deceuninck zu den führenden Anbietern von Kunststoffprofilen. Bei Fenstern und Balkontüren schätzen wir die Verbindung eleganter Linien mit guter Wärme- und Schalldämmung.\n\nWir verstärken unsere Kunststoffprofile mit Stahl. Die Stahlstärke stimmen wir auf die Abmessungen und die Konstruktion jeder Öffnung ab. So erhalten Rahmen und Flügel die nötige Stabilität.|Consideriamo il marchio belga Deceuninck tra i migliori produttori di profili in PVC. Nelle finestre e portefinestre apprezziamo in particolare l’equilibrio tra linee eleganti e un buon isolamento termico e acustico.\n\nInseriamo rinforzi in acciaio nei profili in PVC. Scegliamo lo spessore dell’acciaio in base alle dimensioni e alla struttura di ogni vano per dare stabilità al telaio e all’anta.",
    image: "/foto/pvc.webp",
    fields: {
      profile: pvcProfiles.map(({ model, depth, spec }) =>
        spec
          .split("|")
          .map((detail) => model + " " + depth + " mm · " + detail)
          .join("|"),
      ),
      finish: [
        "Bela|White|Bijela|Weiß|Bianco",
        "Antracit|Anthracite|Antracit|Anthrazit|Antracite",
        "Orah|Walnut|Orah|Nussbaum|Noce",
        "Zlatni hrast|Golden oak|Zlatni hrast|Goldeiche|Rovere dorato",
      ],
      hardware: ["MACO", "Vorne"],
      layers: [
        "Dvoslojno|Double|Dvoslojno|Zweifach|Doppio",
        "Troslojno|Triple|Troslojno|Dreifach|Triplo",
      ],
      glass: [
        "Obično|Standard|Obično|Standard|Standard",
        "Niskoemisiono sa argonom|Low-E with argon|Niskoemisijsko s argonom|Low-E mit Argon|Basso emissivo con argon",
        "4S · Četiri godišnja doba|4S · Four seasons|4S · Četiri godišnja doba|4S · Vier Jahreszeiten|4S · Quattro stagioni",
      ],
    },
  },
  {
    id: "alu",
    group: 0,
    title:
      "ALU stolarija|Aluminium windows and doors|ALU stolarija|Aluminiumfenster und -türen|Serramenti in alluminio",
    body: "Za velike prozore, balkonska vrata i svetle prostorije biramo aluminijumske profile Aluris i Alumil. Čvrstina aluminijuma omogućava da i veće staklene površine uokvirimo svedenim linijama.\n\nZa prostorije u kojima boravite preporučujemo tople profile sa termo-prekidom. Za unutrašnje pregrade i negrejane prostore dostupni su i hladni profili.|For large windows, balcony doors and light-filled rooms, we work with Aluris and Alumil. The strength of aluminium lets us frame generous areas of glass with clean, slender lines.\n\nFor living spaces we recommend thermally broken profiles. Uninsulated profiles are also available for internal partitions and unheated spaces.|Za velike prozore, balkonska vrata i svijetle prostorije biramo aluminijske profile Aluris i Alumil. Čvrstoća aluminija omogućuje da i velike staklene površine uokvirimo jednostavnim, vitkim linijama.\n\nZa stambene prostorije preporučujemo tople profile s toplinskim prekidom. Za unutarnje pregrade i negrijane prostore dostupni su i hladni profili.|Für große Fenster, Balkontüren und lichtdurchflutete Räume setzen wir auf Aluminiumprofile von Aluris und Alumil. Dank der Stabilität von Aluminium lassen sich auch große Glasflächen schlank einfassen.\n\nFür Wohnräume empfehlen wir thermisch getrennte Profile. Für Innenwände und unbeheizte Bereiche bieten wir auch ungedämmte Profile an.|Per grandi finestre, portefinestre e ambienti luminosi scegliamo i profili in alluminio Aluris e Alumil. La robustezza del materiale consente di incorniciare ampie superfici vetrate con linee sottili ed essenziali.\n\nPer gli ambienti abitati consigliamo profili a taglio termico. Per divisori interni e locali non riscaldati proponiamo anche profili a taglio freddo.",
    image: "/foto/alu.webp",
    fields: {
      brand: ["Aluris", "Alumil"],
      profile: [
        "Topli · sa termo-prekidom|Thermally broken|Topli · s toplinskim prekidom|Thermisch getrennt|A taglio termico",
        "Hladni · bez termo-prekida|Non-thermally broken|Hladni · bez toplinskog prekida|Ungedämmt|A taglio freddo",
        ...aluProfiles.map(({ model }) => "Aluris " + model),
      ],
      finish: [
        "Bela|White|Bijela|Weiß|Bianco",
        "Antracit|Anthracite|Antracit|Anthrazit|Antracite",
        "Orah|Walnut|Orah|Nussbaum|Noce",
        "Zlatni hrast|Golden oak|Zlatni hrast|Goldeiche|Rovere dorato",
        "Eloksirani aluminijum|Anodised aluminium|Eloksirani aluminij|Eloxiertes Aluminium|Alluminio anodizzato",
      ],
      hardware: ["MACO", "Vorne", "Stublina"],
      layers: [
        "Dvoslojno|Double|Dvoslojno|Zweifach|Doppio",
        "Troslojno|Triple|Troslojno|Dreifach|Triplo",
      ],
      glass: [
        "Obično|Standard|Obično|Standard|Standard",
        "Niskoemisiono sa argonom|Low-E with argon|Niskoemisijsko s argonom|Low-E mit Argon|Basso emissivo con argon",
        "4S · Četiri godišnja doba|4S · Four seasons|4S · Četiri godišnja doba|4S · Vier Jahreszeiten|4S · Quattro stagioni",
      ],
    },
  },
  {
    id: "ulazna",
    group: 0,
    title:
      "Ulazna vrata|Entrance doors|Ulazna vrata|Haustüren|Porte d’ingresso",
    body: "Ulazna vrata izrađujemo od PVC-a ili aluminijuma. Od jednostavnih ravnih površina do dekorativnih detalja od inoksa, izgled vrata možete uskladiti sa fasadom i stolarijom.\n\nNudimo širok izbor PVC i INOX panela, a poseban dezen možemo poručiti po vašoj želji. Uz odabrani panel birate oblik i dužinu rukohvata.|Our PVC and aluminium entrance doors range from smooth, understated panels to decorative stainless steel details, coordinated with your façade and windows.\n\nChoose from a wide selection of PVC and stainless steel panels or ask us to order a particular design. Complete the door with a pull handle in your preferred shape and length.|Ulazna vrata izrađujemo od PVC-a ili aluminija. Od jednostavnih ravnih površina do ukrasnih detalja od inoksa, izgled vrata možete uskladiti s pročeljem i stolarijom.\n\nNudimo širok izbor PVC i INOX panela, a poseban uzorak možemo naručiti po želji. Uz panel birate oblik i duljinu rukohvata.|Unsere Haustüren aus Kunststoff oder Aluminium lassen sich von der glatten Oberfläche bis zum Edelstahldetail auf Ihre Fassade und Fenster abstimmen.\n\nWir bieten zahlreiche Füllungen aus PVC oder Edelstahl und bestellen auf Wunsch besondere Designs. Form und Länge des Stoßgriffs wählen Sie passend dazu.|Realizziamo porte d’ingresso in PVC o alluminio, dalle superfici essenziali ai dettagli decorativi in acciaio inox, in armonia con la facciata e le finestre.\n\nProponiamo un’ampia scelta di pannelli in PVC e acciaio inox e possiamo ordinare il disegno desiderato. Potete scegliere forma e lunghezza del maniglione.",
    image: "/foto/vrata.webp",
    fields: {
      material: ["PVC", "ALU"],
      panel: ["PVC", "INOX"],
    },
  },
  {
    id: "klizni",
    group: 0,
    title:
      "Klizni sistemi|Sliding systems|Klizni sustavi|Schiebesysteme|Sistemi scorrevoli",
    body: "Klizna vrata i prozori povezuju dnevni boravak sa terasom ili dvorištem i ostavljaju više mesta za nameštaj uz otvor. Izrađujemo ih od PVC-a i aluminijuma.\n\nKod uskočno-kliznog sistema krilo se najpre izvuče prema vama, zatim klizi u stranu. Možete ga otvoriti i na kip. Kod podizno-kliznog sistema okrenete veliku ručicu za 180° nagore i krilo klizi pravo po šini.|Sliding windows and doors connect your living room with a terrace or garden, leaving more room for furniture nearby. We make them in PVC and aluminium.\n\nA tilt-and-slide sash first moves towards you, then slides sideways. It also tilts for ventilation. On a lift-and-slide system, the long handle lifts the sash onto its rollers so it slides straight along the track.|Klizna vrata i prozori povezuju dnevni boravak s terasom ili vrtom i ostavljaju više mjesta za namještaj. Izrađujemo ih od PVC-a i aluminija.\n\nKod otklopno-kliznog sustava krilo se prvo izvuče prema vama, a zatim klizi u stranu. Možete ga otvoriti i na otklop. Kod podizno-kliznog sustava duga ručka rasterećuje krilo koje klizi ravno po vodilici.|Schiebefenster und -türen aus Kunststoff oder Aluminium verbinden Ihren Wohnraum mit der Terrasse oder dem Garten und lassen Platz für Möbel.\n\nBeim Parallel-Schiebe-Kipp-System bewegt sich der Flügel zuerst auf Sie zu und gleitet dann zur Seite. Zum Lüften lässt er sich kippen. Beim Hebe-Schiebe-System hebt der lange Griff den Flügel auf die Laufrollen. Er gleitet gerade auf der Schiene.|Finestre e porte scorrevoli in PVC o alluminio collegano il soggiorno alla terrazza o al giardino e lasciano spazio per i mobili.\n\nNel sistema scorrevole a ribalta l’anta si sposta prima verso di voi, poi scorre di lato. Si può anche aprire a ribalta. Nel sistema alzante scorrevole il maniglione solleva l’anta sui carrelli e l’anta scorre in linea sul binario.",
    image: "/foto/klizni.webp",
    fields: {
      material: ["PVC", "ALU"],
      how: [
        "Uskočno-klizni|Tilt and slide|Otklopno-klizni|Parallel-Schiebe-Kipp|Scorrevole a ribalta",
        "Podizno-klizni|Lift and slide|Podizno-klizni|Hebeschiebe|Alzante scorrevole",
      ],
      layers: [
        "Dvoslojno|Double|Dvoslojno|Zweifach|Doppio",
        "Troslojno|Triple|Troslojno|Dreifach|Triplo",
      ],
      glass: [
        "Obično|Standard|Obično|Standard|Standard",
        "Niskoemisiono sa argonom|Low-E with argon|Niskoemisijsko s argonom|Low-E mit Argon|Basso emissivo con argon",
        "4S · Četiri godišnja doba|4S · Four seasons|4S · Četiri godišnja doba|4S · Vier Jahreszeiten|4S · Quattro stagioni",
      ],
    },
  },
  {
    id: "roletne",
    group: 1,
    title: "Roletne|Roller shutters|Rolete|Rollläden|Avvolgibili",
    body: "Leti roletne zaustavljaju sunčeve zrake pre nego što stignu do stakla i pomažu da se prostorija manje zagreva. Uveče pružaju privatnost i zamračenje, a spuštene lamelice štite prozor od vetra, kiše i prašine.\n\nUz novi prozor možemo ugraditi integrisanu roletnu. Za postojeću stolariju praktično rešenje je spoljašnja roletna.|In summer, shutters shade the glass before sunlight reaches it, helping rooms stay cooler. At night they provide privacy and darkness. Closed slats also shield the window from wind, rain and dust.\n\nWe can integrate shutters with a new window or fit an external shutter to an existing one.|Ljeti rolete zaustavljaju sunčeve zrake prije nego što dođu do stakla i smanjuju zagrijavanje prostorije. Navečer osiguravaju privatnost i zamračenje, a spuštene lamele štite prozor od vjetra, kiše i prašine.\n\nUz novi prozor možemo ugraditi integriranu roletu. Za postojeću stolariju praktičan je izbor vanjska roleta.|Im Sommer halten Rollläden die Sonne vor der Scheibe ab und verringern die Aufheizung der Räume. Abends sorgen sie für Privatsphäre und Dunkelheit. Geschlossene Lamellen schützen vor Wind, Regen und Staub.\n\nFür neue Fenster bieten wir integrierte Rollläden, für bestehende Fenster Vorbaurollläden an.|In estate gli avvolgibili intercettano il sole prima che raggiunga il vetro e limitano il riscaldamento degli ambienti. La sera offrono privacy e oscuramento. Le stecche chiuse proteggono da vento, pioggia e polvere.\n\nInstalliamo avvolgibili integrati con le finestre nuove ed esterni sui serramenti esistenti.",
    image: "/foto/roletne.webp",
    fields: {
      option: [
        "Integrisana sa novim prozorom|Integrated with a new window|Integrirana s novim prozorom|Mit neuem Fenster integriert|Integrato nella nuova finestra",
        "Spoljašnja roletna|External shutter|Vanjska roleta|Vorbaurollladen|Avvolgibile esterno",
      ],
      housing: ["PVC", "ALU"],
      slats: ["PVC", "ALU"],
      rails: ["PVC", "ALU"],
      drive: [
        "Ručno|Manual|Ručno|Manuell|Manuale",
        "Elektromotor|Electric motor|Elektromotor|Elektromotor|Motore elettrico",
      ],
      finish: [
        "Bela|White|Bijela|Weiß|Bianco",
        "Antracit|Anthracite|Antracit|Anthrazit|Antracite",
        "Orah|Walnut|Orah|Nussbaum|Noce",
        "Zlatni hrast|Golden oak|Zlatni hrast|Goldeiche|Rovere dorato",
        "Eloksirani aluminijum|Anodised aluminium|Eloksirani aluminij|Eloxiertes Aluminium|Alluminio anodizzato",
      ],
    },
  },
  {
    id: "komarnici",
    group: 1,
    title: "Komarnici|Insect screens|Komarnici|Insektenschutz|Zanzariere",
    body: "Uz finu mrežu na prozorima i vratima možete da provetrite prostoriju i uveče, kada svetlo privlači insekte. Plise komarnik se sklapa u stranu i posebno je praktičan za česte izlaske na terasu. Rolo mrežu po potrebi podižete u kutiju, dok je fiksni komarnik jednostavan izbor za prozore na kojima mreža ostaje na mestu.|Fine mesh keeps insects out while you air a room, even when the lights are on at night. Pleated screens fold sideways, ideal for frequent trips to the terrace. Roller screens retract into a cassette, while a fixed screen suits windows where the mesh can stay in place.|Fina mreža štiti od insekata dok prozračujete prostoriju, čak i navečer kad je svjetlo upaljeno. Plise komarnik sklapa se u stranu i praktičan je za česte izlaske na terasu. Rolo mrežu po potrebi podižete u kutiju, a fiksni komarnik prikladan je za prozore na kojima mreža ostaje na mjestu.|Feines Gewebe hält Insekten beim Lüften fern, auch abends bei Licht. Ein seitlich faltbares Plissee eignet sich für häufig genutzte Terrassentüren. Das Rollo verschwindet bei Bedarf im Kasten. Ein fester Rahmen passt an Fenster, an denen das Netz bleiben kann.|Una rete sottile permette di arieggiare la stanza anche la sera, quando la luce attira gli insetti. La plissettata si raccoglie lateralmente ed è comoda per uscire spesso in terrazza. La rete a rullo rientra nel cassonetto, mentre quella fissa resta sempre in posizione.",
    image: "/foto/komarnik.webp",
    fields: {
      option: [
        "Fiksni|Fixed|Fiksni|Fest|Fissa",
        "Rolo|Roller|Rolo|Rollo|A rullo",
        "Plise|Pleated|Plise|Plissee|Plissettata",
      ],
      finish: [
        "Bela|White|Bijela|Weiß|Bianco",
        "Antracit|Anthracite|Antracit|Anthrazit|Antracite",
        "Braon|Brown|Smeđa|Braun|Marrone",
        "Posebna plastifikacija|Custom powder coating|Posebna plastifikacija|Pulverbeschichtung nach Wunsch|Verniciatura a polvere personalizzata",
      ],
    },
  },
  {
    id: "garaza",
    group: 2,
    title:
      "Garažna vrata|Garage doors|Garažna vrata|Garagentore|Porte da garage",
    body: "Garažna vrata biramo prema prostoru iznad otvora i dubini garaže. Rolo vrata se namotavaju u kutiju iznad ulaza i ostavljaju plafon slobodnim. Segmentna vrata se podižu deo po deo i prate plafon garaže. Boju možete uskladiti sa prozorima i roletnama.|The space above the entrance and the depth of your garage help determine the right door. Roller doors coil into a box above the entrance, keeping the ceiling clear. Sectional doors rise panel by panel and slide along the ceiling. Choose a finish to match your windows and shutters.|Garažna vrata biramo prema prostoru iznad otvora i dubini garaže. Rolo vrata namataju se u kutiju iznad ulaza i ostavljaju strop slobodnim. Sekcijska vrata podižu se dio po dio i prate strop garaže. Boju možete uskladiti s prozorima i roletama.|Sturzhöhe und Garagentiefe bestimmen die Wahl des Tores. Rolltore wickeln sich im Kasten über der Einfahrt auf und lassen die Decke frei. Sektionaltore gleiten Segment für Segment unter die Decke. Die Farbe können Sie auf Fenster und Rollläden abstimmen.|Lo spazio sopra l’ingresso e la profondità del garage guidano la scelta. Le serrande si avvolgono nel cassonetto sopra l’ingresso lasciando libero il soffitto. I portoni sezionali salgono pannello dopo pannello e scorrono lungo il soffitto. Potete abbinare il colore a finestre e avvolgibili.",
    image: "/foto/garaza.webp",
    fields: {
      option: [
        "Rolo|Roller|Rolo|Rolltor|Avvolgibile",
        "Segmentna|Sectional|Sekcijska|Sektionaltor|Sezionale",
      ],
      finish: [
        "Bela|White|Bijela|Weiß|Bianco",
        "Antracit|Anthracite|Antracit|Anthrazit|Antracite",
        "Orah|Walnut|Orah|Nussbaum|Noce",
        "Zlatni hrast|Golden oak|Zlatni hrast|Goldeiche|Rovere dorato",
        "Eloksirani aluminijum|Anodised aluminium|Eloksirani aluminij|Eloxiertes Aluminium|Alluminio anodizzato",
      ],
    },
  },
  {
    id: "sigurnosna",
    group: 0,
    title:
      "Sigurnosna vrata|Security doors|Protuprovalna vrata|Sicherheitstüren|Porte blindate",
    body: "Naš prvi izbor za zaštitu ulaza u stan su metalna sigurnosna vrata sa ojačanim ramom. Vrata se zaključavaju u više tačaka duž rama. Izolacija unutar krila ublažava zvukove sa stepeništa i pomaže da toplota ostane u stanu.|For apartment entrances we recommend insulated metal security doors with a reinforced frame. Multiple locking points secure the door along the frame, distributing the load. Insulation inside the door helps quieten stairwell noise and retain warmth.|Za zaštitu stana preporučujemo metalna protuprovalna vrata s ojačanim okvirom. Zaključavanje u više točaka raspoređuje opterećenje duž okvira. Izolacija unutar krila ublažava zvukove sa stubišta i pomaže zadržati toplinu u stanu.|Zum Schutz Ihrer Wohnung empfehlen wir Sicherheitstüren aus Metall mit verstärktem Rahmen. Die Mehrfachverriegelung verteilt die Belastung auf mehrere Stellen am Rahmen. Die Dämmung im Türblatt dämpft Geräusche aus dem Treppenhaus und hilft, Wärme in der Wohnung zu halten.|Per proteggere l’appartamento consigliamo porte blindate in metallo con telaio rinforzato. La serratura multipunto distribuisce il carico lungo il telaio. L’isolamento interno dell’anta attenua i rumori delle scale e aiuta a trattenere il calore.",
    image: "/foto/blindirana.webp",
    fields: {
      size: ["90 × 202 cm", "95 × 205 cm", "100 × 205 cm"],
    },
  },
  {
    id: "sobna",
    group: 0,
    title: "Sobna vrata|Interior doors|Sobna vrata|Innentüren|Porte interne",
    body: "Medijapan ima gustu, ravnu površinu na koju dekorativna folija lepo naleže. Zato na sobnim vratima podjednako dobro izgledaju mirne jednobojne površine i dekori sa izraženom teksturom drveta.\n\nVrata poručujemo po meri svakog otvora i ne držimo ih na stanju. Rok isporuke proveravamo uz ponudu.|The dense, smooth surface of MDF gives decorative foil an even base. It brings out both subtle solid colours and the grain of wood-effect finishes.\n\nWe order each door to measure and do not hold stock. We confirm the lead time with your quote.|Medijapan ima gustu, ravnu površinu na koju dekorativna folija lijepo prianja. Na sobnim vratima jednako dobro izgledaju nježne jednobojne površine i dekori s izraženom teksturom drva.\n\nVrata naručujemo po mjeri i nemamo ih na zalihi. Rok isporuke potvrđujemo uz ponudu.|Die dichte, glatte Oberfläche von MDF ist eine ideale Grundlage für Dekorfolien. Dezente Unifarben und ausgeprägte Holzmaserungen kommen gleichermaßen zur Geltung.\n\nJede Tür wird nach Maß bestellt. Wir führen keine Lagerware und bestätigen die Lieferzeit mit dem Angebot.|La superficie liscia e compatta dell’MDF offre una base uniforme alla pellicola decorativa. Valorizza sia i colori pieni e delicati sia le venature dei decori effetto legno.\n\nOrdiniamo ogni porta su misura, senza scorte a magazzino. Confermiamo i tempi di consegna con il preventivo.",
    image: "/foto/sobna.webp",
    fields: {},
  },
  {
    id: "fasade",
    group: 3,
    title:
      "Staklene fasade|Glass façades|Staklene fasade|Glasfassaden|Facciate in vetro",
    body: "Za poslovne i druge objekte većih dimenzija izrađujemo i montiramo staklene fasade. Velike zastakljene površine uvode dnevno svetlo dublje u prostor. Raspored staklenih polja i linije fasade usklađujemo sa arhitekturom zgrade i zahtevima projekta.|We fabricate and install glass façades for commercial buildings and other large projects. Expanses of glazing bring daylight deeper into the interior. We align the panes and the lines of the façade with the architecture and project requirements.|Za poslovne i druge veće objekte izrađujemo i ugrađujemo staklene fasade. Velike ostakljene površine uvode dnevno svjetlo dublje u prostor. Raspored staklenih polja i linije pročelja usklađujemo s arhitekturom zgrade i zahtjevima projekta.|Wir fertigen und montieren Glasfassaden für Geschäftsgebäude und andere große Bauvorhaben. Große Glasflächen bringen Tageslicht weit ins Gebäude. Die Gliederung der Fassade stimmen wir auf die Architektur und die Projektvorgaben ab.|Realizziamo e installiamo facciate in vetro per edifici commerciali e altri immobili di grandi dimensioni. Le ampie vetrate portano la luce naturale in profondità. Adattiamo la scansione dei vetri e le linee della facciata all’architettura e al progetto.",
    image: "/foto/fasada.webp",
    fields: {},
  },
];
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
  logo: "/oring.svg",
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
