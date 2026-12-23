import {z} from "zod";
export const images=["kuca","prozor","pogled","pvc","alu","klizni","vrata","garaza","roletne","komarnik","izrada"].map(n=>"/foto/"+n+".webp");
export const themes={teget:["Oring plava","#071d46","#1961c6","#f2f6fb"],bor:["Šumska zelena","#103932","#166a57","#edf7f3"],grafit:["Antracit","#212322","#383e44","#f4f4f3"],vino:["Bordo","#401522","#922d44","#fbf3f5"],pesak:["Bronza","#39291c","#895831","#faf6ef"]};
export const icons={pvc:"Prozor",alu:"Staklena fasada",klizni:"Klizni sistem",vrata:"Vrata",garaza:"Garaža",roletne:"Roletna",komarnik:"Mreža",izrada:"Merenje"};
export const uploaded=/^\/foto\/[a-f0-9-]{36}$/;
const img=z.string().refine(s=>!s||images.includes(s)||s==="/oring.webp"||uploaded.test(s));
const id=z.string().regex(/^[a-z0-9-]{1,52}$/);
const label=z.string().max(120),copy=z.string().max(4000);
const item=z.object({id,title:label,body:copy,image:img,icon:z.enum(["pvc","alu","klizni","vrata","garaza","roletne","komarnik","izrada"]),visible:z.boolean(),focus:z.number().int().min(0).max(100),tag:label});
const section=item.extend({type:z.enum(["products","text","gallery","faq"]),menu:z.string().max(32),items:z.array(item).max(80)});
export const config=z.object({
 theme:z.enum(["teget","bor","grafit","vino","pesak"]),soft:z.boolean(),serif:z.boolean(),logo:img,
 phone:z.string().max(32),second:z.string().max(32),email:label,location:label,hours:label,instagram:z.string().max(40),
 headline:label,contactText:copy,button:label,productsButton:label,
 slides:z.array(item).max(12),sections:z.array(section).max(24)
});
export type Site=z.infer<typeof config>;
export type Part=z.infer<typeof section>;
export type Entry=z.infer<typeof item>;
export type Saved={live:Site,draft:Site,previous:Site|null,rev:number,updated:number|null,published_at:number|null};
export type Inquiry={id:string,name:string,phone:string,product:string,area:string,notes:string,status:string,created:number};
export function newItem(id:string,title="",body="",pic="",icon:Entry["icon"]="pvc",tag="",focus=50):Entry{
 return {id,title,body,image:pic?"/foto/"+pic+".webp":"",visible:true,icon,tag,focus}
}
export function newSection(id:string,type:Part["type"],title:string,menu="",tag="",body="",pic="",items:Entry[]=[]):Part {
 return {...newItem(id,title,body,pic,"pvc",tag),menu,items,type}
}
export const initial:Site={
 theme:"teget",soft:false,serif:false,logo:"/oring.webp",
 phone:"063 416 033",second:"063 416 695",email:"oringnispvc@gmail.com",location:"Jovana Ristića 59, Niš",hours:"",instagram:"oringpvc",
 headline:"Zatražite ponudu",contactText:"Pošaljite nam okvirne mere i broj otvora. Ako još nemate mere, opišite šta planirate i pozvaćemo vas da dogovorimo detalje.",
 button:"Zatražite ponudu",productsButton:"Naši proizvodi",
 slides:[
 newItem("dom","PVC i ALU\nstolarija po meri","Proizvodnja i ugradnja prozora, vrata i kliznih sistema za vaš dom i poslovni prostor.","kuca","alu","Niš  •  Od 2001. godine",67),
 newItem("prozor","Prozori za\nsvaku prostoriju","Izaberite boju, staklo i način otvaranja prema tome kako koristite prostor.","prozor","pvc","PVC stolarija",68),
 newItem("pogled","Otvorite dom\nprema terasi","Klizna vrata povezuju dnevnu sobu i terasu bez dodatnog prostora za otvaranje krila.","pogled","klizni","Klizni sistemi",68)],
 sections:[
 newSection("proizvodi","products","Naši proizvodi","Proizvodi","Ponuda","","",[
 newItem("pvc","PVC stolarija","Za zamenu dotrajalih prozora ili opremanje novog stana izrađujemo fiksne, jednokrilne i dvokrilne prozore i balkonska vrata.\n\nZajedno biramo profil, staklo i način otvaranja. Za fasadu u antracitu možete zadržati belu boju sa unutrašnje strane.","pvc","pvc","Prozori i balkonska vrata"),
 newItem("alu","ALU stolarija","Aluminijumski profili odgovaraju velikim otvorima, izlozima i poslovnim ulazima. Širinu profila i podelu staklenih površina usklađujemo sa dimenzijama otvora i izgledom fasade.","alu","alu","Prozori, vrata i izlozi"),
 newItem("klizni","Klizni sistemi","Klizno krilo se pomera uz drugi deo staklene površine. Tako uz izlaz na terasu ostaje mesta za trpezarijski sto ili garnituru.\n\nZa veće otvore razmatramo i podizno-klizne HST sisteme.","klizni","klizni","Izlazi na balkon i terasu"),
 newItem("vrata","Vrata","Za ulaz u kuću biramo izgled panela, vrstu ispune i položaj stakla. U ponudi su i sigurnosna vrata za stan i sobna vrata za enterijer.\n\nPri merenju proveravamo smer otvaranja i visinu gotovog poda.","vrata","vrata","Ulazna, sigurnosna i sobna"),
 newItem("garaza","Garažna vrata","Kod izbora garažnih ili rolo vrata važan je i slobodan prostor iznad i sa strane otvora. Uz širinu i visinu pošaljite nam te mere kako bismo predložili odgovarajući način otvaranja.","garaza","garaza","Garažna i rolo vrata"),
 newItem("roletne","Roletne i komarnici","Roletnama regulišete svetlost i privatnost, a komarnici omogućavaju provetravanje bez ulaska insekata. Za prolaze koji se često koriste, poput balkonskih vrata, praktični su plise komarnici.","roletne","roletne","Zaštita od sunca i insekata")]),
 newSection("o-nama","text","Od merenja do ugradnje","O nama","ORING • Niš","Od 2001. godine u Nišu proizvodimo i ugrađujemo PVC i aluminijumsku stolariju. Radimo na porodičnim kućama, stanovima, stambenim zgradama i poslovnim objektima.\n\nU našem salonu možete uporediti profile i boje. Posle dogovora proveravamo mere na objektu, izrađujemo stolariju i organizujemo montažu.","izrada"),
 newSection("galerija","gallery","Galerija","Galerija","Ideje za vaš prostor","Ilustrativni primeri proizvoda i njihove primene.","",[
 newItem("g1","Klizni portal na terasi","","klizni"),newItem("g2","Aluminijumski ugaoni prozor","","alu"),newItem("g3","Ulazna vrata u antracitu","","vrata"),newItem("g4","Plise komarnik","","komarnik"),newItem("g5","Beli PVC prozor","","pvc"),newItem("g6","Garažna vrata","","garaza")]),
 newSection("pitanja","faq","Česta pitanja","","Pre naručivanja","","",[
 newItem("q1","Šta mi je potrebno za okvirnu ponudu?","Za svaki otvor navedite približnu širinu i visinu u centimetrima, broj komada i vrstu proizvoda. Dodajte željenu boju i da li su vam potrebne roletne, komarnici ili demontaža stare stolarije."),
 newItem("q2","Kako da izmerim otvor za prozor?","Za početnu procenu izmerite širinu i visinu od zida do zida na nekoliko mesta. Zapišite najmanju vrednost za svaku meru, prvo širinu, pa visinu. Pre izrade proveravamo tačne dimenzije na objektu."),
 newItem("q3","Da li mogu da vidim profile i boje uživo?","Da. Posetite naš salon u Nišu sa skicom ili fotografijom prostora. Možemo zajedno da uporedimo uzorke i odaberemo smer otvaranja."),
 newItem("q4","Koliko traje izrada?","Rok zavisi od broja otvora, izabranog profila, boje i dostupnosti materijala. Termin izrade i montaže dogovaramo uz ponudu.")])
 ]};
export function visibleSite(s:Site):Site {
 return {...s,slides:s.slides.filter(x=>x.visible),sections:s.sections.filter(x=>x.visible).map(p=>({...p,items:p.items.filter(i=>i.visible)})).filter(p=>p.type==="text"||p.items.length)};
}
export function checkSite(s:Site){
 const live=visibleSite(s);
 if(!live.slides.length||live.slides.some(x=>!x.title.trim()))return "Dodajte bar jedan vidljiv slajd i popunite naslove.";
 if(!s.button.trim()||!s.headline.trim()||!s.phone.trim()||!/^\+?[\d ()/.-]{6,32}$/.test(s.phone)||s.phone.replace(/\D/g,"").length<6)return "Proverite glavni telefon, naslov kontakta i tekst glavnog dugmeta.";
 if(s.email && !z.string().email().safeParse(s.email).success)return "Proverite imejl adresu u kontaktu.";
 if(live.sections.some(p=>!p.title.trim()||p.items.some(i=>(p.type!=="gallery"&&!i.title.trim())||(p.type==="gallery"&&!i.image))))return "Proverite naslove i dodajte slike u vidljive stavke galerije.";
 return "";
}
export const tel=(s:string)=>"tel:"+s.replace(/[^\d+]/g,"").replace(/^0(?!0)/,"+381");
export function usedImages(s:Site) {return [s.logo,...s.slides.map(i=>i.image),...s.sections.flatMap(p=>[p.image,...p.items.map(i=>i.image)])].filter(x=>uploaded.test(x))}
