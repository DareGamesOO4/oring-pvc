"use client";
import {useEffect,useState} from "react";
import {Globe,Eye,Save,Send,Palette,Images,PanelsTopLeft,Phone,Inbox,HelpCircle,History,LogOut,RefreshCw,Plus,Trash2,ChevronDown,Pencil,Undo2,Menu,X,Copy,Check,LayoutGrid,BookOpen,MessageCircleQuestion,FileText} from "lucide-react";
import {type Inquiry,type Part,type Saved,type Site,themes,visibleSite,newSection,checkSite,tel} from "@/lib/content";
import {Modal,api} from "../shared";
import Showcase from "../showcase";
import {Items,Tools,Photo,Field,Box,move} from "./fields";
const date=(n:number)=>new Date(n).toLocaleString("sr-Latn-RS",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Europe/Belgrade"});
const names={text:"Tekst i slika",products:"Proizvodi",gallery:"Galerija",faq:"Pitanja i odgovori"};
const shape={text:FileText,products:LayoutGrid,gallery:Images,faq:MessageCircleQuestion};
export default function Editor({start,signOut}:{start:Saved,signOut:string}){
 const [saved,record]=useState(start),[s,set]=useState(start.draft),[view,go]=useState("home"),[peek,see]=useState(false),[saving,wait]=useState(false),[confirming,ask]=useState(false),[mobile,nav]=useState(false);
 const [messages,put]=useState<Inquiry[]|null>(null),[warning,warn]=useState(""),[notice,say]=useState(""),[failure,fail]=useState(""),[kind,kindOf]=useState<Part["type"]>("text"),[refreshing,load]=useState(false),[q,filter]=useState("");
 const dirty=JSON.stringify(saved.draft)!==JSON.stringify(s),queued=JSON.stringify(s)!==JSON.stringify(saved.live);
 const p=s.sections.find(x=>x.id===view);
 const count=messages?.filter(x=>x.status==="Nov").length;
 const exit=()=>{see(false);window.scrollTo({top:0,behavior:"instant"})};
 const patch=(values:Partial<Site>)=>{say("");fail("");set(v=>({...v,...values}))};
 const section=(obj:Part,v:Partial<Part>)=>patch({sections:s.sections.map(x=>x.id===obj.id?{...x,...v}:x)});
 const change=(id:string)=>{go(id);nav(false);window.scrollTo({top:0,behavior:"instant"});if(id==="inbox")refresh()};
 const menu=(id:string,label:string,icon:React.ReactNode)=><button key={id} onClick={()=>change(id)} aria-current={view===id?"page":undefined}>{icon}<span>{label}</span>{id==="inbox"&&!!count&&<b>{count}</b>}</button>;
 async function refresh(){load(true);warn("");try{put(await api("/api/upiti"))}catch(err){warn((err as Error).message)}finally{load(false)}}
 async function update(id:string,status:string){
 if(status==="Obriši"&&!confirm("Trajno obrisati ovaj upit iz evidencije?"))return;
 try{await api("/api/upiti",{method:"PATCH",body:JSON.stringify({id,status})});put(v=>v?.filter(i=>i.id!==id||status!=="Obriši").map(i=>i.id===id?{...i,status}:i)||[])}catch(err){warn((err as Error).message)}
 }
 useEffect(()=>{refresh();const onFocus=()=>refresh();window.addEventListener("focus",onFocus);return()=>window.removeEventListener("focus",onFocus)},[]);
 useEffect(()=>{if(!dirty)return;const guard=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true};window.addEventListener("beforeunload",guard);return()=>window.removeEventListener("beforeunload",guard)},[dirty]);
 useEffect(()=>{if(!notice)return;const t=setTimeout(()=>say(""),5500);return()=>clearTimeout(t)},[notice]);
 async function save(publish:boolean){
 if(saving)return;ask(false);wait(true);fail("");say("");
 try{const state:Saved=await api("/api/sadrzaj",{method:"POST",body:JSON.stringify({data:s,rev:saved.rev,publish})});record(state);set(state.draft);say(publish?"Objavljeno. Izmene su vidljive na sajtu.":"Nacrt je sačuvan. Posetioci još ne vide izmene.")}
 catch(err){fail((err as Error).message)}
 finally{wait(false)}
 }
 function validate(){const err=checkSite(s);fail(err);return !err}
 function preview(){if(!validate())return;see(true);window.scrollTo({top:0,behavior:"instant"})}
 function restore(source:Site){if(!dirty||confirm("Zameniti nesačuvane izmene izabranom verzijom?")){set(source);fail("");change("home");say("Verzija je učitana u uređivač. Proverite je pre objave.")}}
 function create(){
 const item=newSection("deo-"+crypto.randomUUID(),kind,kind==="text"?"Novi sadržaj":names[kind]);
 patch({sections:[...s.sections,item]});kindOf("text");change(item.id)
 }
 async function share(){try{await navigator.clipboard.writeText(location.origin+"/");say("Link za kupce je kopiran.")}catch{prompt("Kopirajte link za kupce",location.origin+"/")}}
 const options=Object.keys(names) as Part["type"][];
 if(peek)return <><Showcase site={visibleSite(s)} preview/><button className="act blue leave-preview" onClick={exit}><Pencil/>Nazad na uređivanje</button></>;
 const title=view==="home"?"Naslovna strana":view==="design"?"Teme i logo":view==="sections"?"Sadržaj i redosled":view==="contact"?"Kontakt":view==="inbox"?"Upiti kupaca":view==="history"?"Verzije sajta":view==="help"?"Kako se koristi":p?.title||"Uredi sekciju";
 return <div className="cms">
 <header className="top-admin"><div className="adminhead">
 <button className="openmenu" onClick={()=>nav(!mobile)} aria-label={mobile?"Zatvori meni":"Otvori meni"}>{mobile?<X/>:<Menu/>}</button>
 <img alt="Oring" src="/oring.webp" width="91"/>
 <div className="admin-title"><b>Uređivanje sajta</b><small>{saving?"Čuvanje…":dirty?"Nesačuvane izmene":queued?"Nacrt čeka objavu":"Sajt je objavljen"}</small></div>
 <div className="admin-actions"><button className="act" onClick={preview} disabled={saving}><Eye/>Pregled</button><button className="act" onClick={()=>save(false)} disabled={saving||!dirty}><Save/>Sačuvaj nacrt</button><button className="act blue" onClick={()=>validate()&&ask(true)} disabled={saving||(!dirty&&!queued)}><Send/>Objavi</button></div>
 </div></header>
 {(notice||failure)&&<div role="status" className={"notice"+(failure?" bad":"")}><span>{failure||notice}</span><button aria-label="Zatvori poruku" onClick={()=>{fail("");say("")}}><X size={18}/></button></div>}
 {mobile&&<button className="scrim" aria-label="Zatvori navigaciju" onClick={()=>nav(false)}/>}
 <div className="adminbody">
 <aside className={mobile?"show":""}>
 <a href="/" target="_blank" rel="noopener"><Globe/>Otvori javni sajt</a>
 <button onClick={share}><Copy/>Kopiraj link za kupce</button>
 <hr/>
 {menu("home","Naslovna",<PanelsTopLeft/>)}
 {menu("design","Teme i logo",<Palette/>)}
 {menu("sections","Sadržaj i redosled",<BookOpen/>)}
 {s.sections.map(a=>{const I=shape[a.type];return menu(a.id,(a.menu||a.title||names[a.type])+(a.visible?"":" (skriveno)"),<I/>)})}
 {menu("contact","Kontakt",<Phone/>)}
 <hr/>{menu("inbox","Upiti kupaca",<Inbox/>)}{menu("history","Verzije sajta",<History/>)}{menu("help","Kako se koristi",<HelpCircle/>)}
 <a href={signOut} target="_top"><LogOut/>Odjavi se</a>
 </aside>
 <main className="work" inert={saving}>
 <div className="adminheading"><h1>{title}</h1>{view!=="help"&&<button onClick={()=>change("help")} className="help"><HelpCircle size={18}/>Uputstvo</button>}</div>
 {view==="home"&&<>
 <div className="intro"><b>Kako da objavite izmenu</b><p>Izaberite sliku ili promenite tekst. Dodirnite <strong>Pregled</strong> da vidite rezultat, zatim <strong>Objavi</strong>. Ako želite da nastavite kasnije, izaberite <strong>Sačuvaj nacrt</strong>.</p></div>
 <Box title="Slike i tekst na vrhu sajta" hint="Prvi vidljivi slajd otvara se kupcima. Za najbolje rezultate odaberite široku fotografiju."><Items kind="slides" items={s.slides} change={slides=>patch({slides})}/></Box>
 <Box title="Dugmad na naslovnoj"><div className="pair"><Field label="Dugme za ponudu" value={s.button} limit={32} edit={button=>patch({button})}/><Field label="Dugme za proizvode" value={s.productsButton} limit={32} edit={productsButton=>patch({productsButton})}/></div></Box></>}
 {view==="design"&&<>
 <Box title="Izaberite temu" hint="Tema se primenjuje na naslove, dugmad, ikone i pozadine."><div className="themes">{(Object.keys(themes) as Site["theme"][]).map(k=><button key={k} aria-pressed={s.theme===k} onClick={()=>patch({theme:k})}><span>{themes[k].slice(1).map(c=><i key={c} style={{background:c}}/>)}</span><b>{themes[k][0]}{s.theme===k&&<Check size={19}/>}</b></button>)}</div>
 <label className="check"><input type="checkbox" checked={s.serif} onChange={()=>patch({serif:!s.serif})}/>Klasičan font za naslove</label>
 <label className="check"><input type="checkbox" checked={s.soft} onChange={()=>patch({soft:!s.soft})}/>Zaobljena dugmad i slike</label></Box>
 <Box title="Logo" hint="Pojavljuje se na beloj pozadini u vrhu i dnu sajta."><Photo value={s.logo} edit={logo=>patch({logo})}/></Box></>}
 {view==="sections"&&<>
 <Box title="Raspored ispod naslovne slike" hint="Strelicama promenite redosled, okom privremeno sakrijte sadržaj, a kantom uklonite sekciju. Kliknite na naziv za uređivanje.">
 <div className="entries">{s.sections.map((a,i)=><div className="rowhead entry" key={a.id}><button className="item-toggle" onClick={()=>change(a.id)}><Pencil/><span>{a.title||names[a.type]}{!a.visible&&<small> • Sakriveno</small>}</span></button><Tools index={i} title={a.title} visible={a.visible} hide={()=>section(a,{visible:!a.visible})} total={s.sections.length} shift={n=>patch({sections:move(s.sections,i,n)})} remove={()=>patch({sections:s.sections.filter(v=>v.id!==a.id)})}/></div>)}</div></Box>
 <Box title="Nova sekcija"><div className="adder"><div className="select"><select aria-label="Vrsta sekcije" value={kind} onChange={e=>kindOf(e.target.value as Part["type"])}>{options.filter(t=>t!=="products"||!s.sections.some(x=>x.type==="products")).map(t=><option key={t} value={t}>{names[t]}</option>)}</select><ChevronDown size={18}/></div><button disabled={s.sections.length>=24} className="act blue" onClick={create}><Plus/>Dodaj sekciju</button></div></Box></>}
 {p&&<div key={p.id}><Box title="Podešavanja sekcije">
 <div className="edits"><label className="check"><input type="checkbox" checked={p.visible} onChange={()=>section(p,{visible:!p.visible})}/>Prikaži na sajtu</label>
 <div className="pair"><Field label="Naslov" value={p.title} edit={title=>section(p,{title})}/><Field label="Naziv u meniju" value={p.menu} limit={24} edit={menu=>section(p,{menu})} hint="Ostavite prazno da se ne pojavljuje u meniju."/></div>
 {p.type!=="products"&&<Field label="Natpis iznad naslova" value={p.tag} edit={tag=>section(p,{tag})}/>}
 {p.type==="text"&&<Photo value={p.image} edit={image=>section(p,{image})} focus={p.focus} setFocus={focus=>section(p,{focus})}/>}
 {["text","gallery"].includes(p.type)&&<Field label={p.type==="text"?"Tekst":"Opis galerije"} area={p.type==="text"?7:2} value={p.body} limit={4000} edit={body=>section(p,{body})}/>}
 </div></Box>
 {p.type!=="text"&&<Box title={names[p.type]} hint="Dodirnite stavku za izmenu. Na kraju liste možete dodati novu."><Items kind={p.type} items={p.items} change={items=>section(p,{items})}/></Box>}</div>}
 {view==="contact"&&<>
 <Box title="Podaci za kupce" hint="Prazna polja se ne prikazuju. Glavni telefon je obavezan."><div className="pair">
 <Field label="Glavni telefon" limit={32} value={s.phone} edit={phone=>patch({phone})}/><Field label="Drugi telefon" limit={32} value={s.second} edit={second=>patch({second})}/>
 <Field label="Imejl" value={s.email} edit={email=>patch({email})}/><Field label="Instagram korisničko ime" limit={40} value={s.instagram} edit={instagram=>patch({instagram})}/>
 <Field label="Adresa salona" value={s.location} edit={location=>patch({location})}/><Field label="Radno vreme" value={s.hours} edit={hours=>patch({hours})}/></div></Box>
 <Box title="Obrazac za ponudu" hint="Poruke kupaca nalaze se u odeljku Upiti kupaca. Ne šalju se automatski imejlom."><div className="edits"><Field label="Naslov" value={s.headline} edit={headline=>patch({headline})}/><Field label="Tekst uz obrazac" area={4} limit={4000} value={s.contactText} edit={contactText=>patch({contactText})}/></div></Box></>}
 {view==="inbox"&&<><div className="abox"><div className="adder"><input type="search" aria-label="Pretraži upite" placeholder="Potraži ime, telefon, mesto ili proizvod" value={q} onChange={e=>filter(e.target.value)}/><button className="act" onClick={refresh} disabled={refreshing}><RefreshCw/>Osveži</button></div>
 {warning&&<p className="error">{warning}</p>}{!messages?.length&&<p className="empty">{messages?"Nema primljenih upita. Novi upiti sa sajta pojaviće se ovde.":"Učitavanje upita…"}</p>}</div>
 {messages?.filter(m=>[m.name,m.phone,m.area,m.product,m.notes,m.status].join(" ").toLowerCase().includes(q.trim().toLowerCase())).map(m=><div className="abox msg" key={m.id}><small>{date(m.created)}</small><h3>{m.name}</h3><a href={tel(m.phone)}>{m.phone}</a><b>{[m.product,m.area].filter(Boolean).join(" · ")}</b><p>{m.notes}</p><div className="adder"><div className="select"><select aria-label="Status upita" value={m.status} onChange={e=>update(m.id,e.target.value)}>{["Nov","U obradi","Završen"].map(t=><option key={t}>{t}</option>)}</select><ChevronDown size={18}/></div><button onClick={()=>update(m.id,"Obriši")} className="act danger"><Trash2/>Obriši</button></div></div>)}</>}
 {view==="history"&&<><Box title="Sačuvani nacrt" hint={saved.updated?"Sačuvano "+date(saved.updated):"Još nema sačuvanih izmena."}><button disabled={!dirty} className="act" onClick={()=>restore(saved.draft)}><Undo2/>Odbaci nesačuvane izmene</button></Box>
 <Box title="Trenutno na sajtu" hint={saved.published_at?"Objavljeno "+date(saved.published_at):"Početna verzija sajta."}><button disabled={!queued} className="act" onClick={()=>restore(saved.live)}>Učitaj objavljenu verziju</button></Box>
 <Box title="Prethodna objava" hint={saved.previous?"Učitajte prethodnu verziju u nacrt. Kupci će je videti tek kada je ponovo objavite.":"Posle prve izmene ovde će biti dostupna prethodna verzija."}><button className="act" disabled={!saved.previous} onClick={()=>saved.previous&&restore(saved.previous)}><History/>Vrati prethodnu verziju</button></Box></>}
 {view==="help"&&<Box title="Kratko uputstvo">
 <div className="guide">{[
 ["Kako da podelim sajt?","U meniju pritisnite „Kopiraj link za kupce“. Taj link možete postaviti na Instagram i poslati kupcima. Link koji se završava sa /admin sačuvajte za sebe."],
 ["Kako da promenim sliku?","Otvorite Naslovna, Galerija ili Proizvodi. Izaberite stavku i pritisnite „Promeni sliku“. Odaberite fotografiju sa telefona i sačekajte da se prikaže. Klizačem podesite koji deo slike ostaje u kadru. „Moje slike“ prikazuje ranije otpremljene slike."],
 ["Kako da promenim izgled?","Otvorite Teme i logo, dodirnite boju i izaberite stil naslova i dugmadi. Pritisnite „Pregled“ za proveru."],
 ["Kako da dodam ili sklonim sadržaj?","U odeljku Sadržaj i redosled izaberite vrstu i pritisnite „Dodaj sekciju“. Ikona oka sakriva sadržaj bez brisanja. Strelice menjaju redosled, kanta uklanja iz nacrta. Skinute fotografije ostaju u Mojim slikama. U meniju se prikazuje prvih pet popunjenih naziva sekcija."],
 ["Ko vidi izmene?","„Sačuvaj nacrt“ čuva izmene samo za vas, i na drugom uređaju. Sačuvajte nacrt pre zatvaranja stranice. U pregledu se vratite dugmetom „Nazad na uređivanje“. Pritisnite „Objavi“ i potvrdite. Nova verzija se prikazuje na istom linku čim kupci osveže stranicu."],
 ["Šta ako pogrešim?","Otvorite Verzije sajta. Možete odbaciti nesačuvane izmene, učitati trenutno objavljenu verziju ili vratiti prethodnu objavu u nacrt. Pregledajte je i objavite."],
 ["Gde stižu upiti?","Otvorite Upiti kupaca i pritisnite „Osveži“. Dodirnite broj da pozovete kupca. Promenite status kad odgovorite. Poruke se ne prosleđuju na imejl. Obrišite podatke kada vam više nisu potrebni."],
 ["Kako da pristupim sa telefona?","Otvorite /admin u pregledaču i prijavite se vlasničkim ChatGPT nalogom. Na iPhone telefonu u Safariju odaberite Deljenje, pa Dodaj na početni ekran. Meni je pod ikonom sa tri crte."]
 ].map(([k,v])=><div key={k}><b>{k}</b><p>{v}</p></div>)}</div></Box>}
 </main></div>
 {confirming&&<Modal title="Objava izmena" close={()=>ask(false)}><h3>Objaviti izmene?</h3><p>Nova verzija biće vidljiva svim posetiocima na istom linku. Prethodnu možete vratiti u odeljku Verzije sajta.</p><div className="admin-actions"><button className="act" onClick={()=>ask(false)}>Odustani</button><button className="act blue" onClick={()=>save(true)}>Objavi izmene</button></div></Modal>}
 </div>
}
