"use client";
import {useState,type ReactNode} from "react";
import {ChevronDown,ChevronUp,Eye,EyeOff,Trash2,Upload,Images,ImagePlus,Plus,X} from "lucide-react";
import {icons,images,newItem,type Entry,type Part} from "@/lib/content";
import {api,Modal,Mark} from "../shared";
export function Field({label,value,edit,area=0,limit=120,hint=""}:{label:string,value:string,edit:(t:string)=>void,area?:number,limit?:number,hint?:string}){
 const args={value,maxLength:limit,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>edit(e.target.value)};
 return <label className="field">{label}{area?<textarea rows={area} {...args}/>:<input {...args}/>}{hint&&<small>{hint}</small>}</label>
}
async function optimized(file:File){
 if(file.size>36*1024*1024)throw new Error("Odaberite sliku manju od 36 MB.");
 const img=new Image(),url=URL.createObjectURL(file);img.src=url;
 try{await img.decode()}catch{throw new Error("Slika se ne može otvoriti. Probajte JPG, PNG ili WebP.")}finally{URL.revokeObjectURL(url)}
 const scale=Math.min(1,2200/Math.max(img.naturalHeight,img.naturalWidth)),canvas=document.createElement("canvas");
 canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
 canvas.getContext("2d")!.drawImage(img,0,0,canvas.width,canvas.height);
 const blob=await new Promise<Blob|null>(done=>canvas.toBlob(done,file.type==="image/png"?"image/webp":"image/jpeg",.88));
 if(!blob||blob.size>6*1024*1024)throw new Error("Izaberite manju sliku. Najveća veličina posle obrade je 6 MB.");
 return blob;
}
export function Photo({value,edit,focus,setFocus}:{value:string,edit:(url:string)=>void,focus?:number,setFocus?:(n:number)=>void}){
 const [list,show]=useState<string[]|null>(null),[busy,wait]=useState(false),[msg,say]=useState(""),[next,setNext]=useState("");
 async function add(file:File){
 say("");wait(true);
 try{const blob=await optimized(file);const out=await api("/api/slike",{method:"POST",body:blob,headers:{"Content-Type":blob.type}});edit(out.url)}
 catch(e){say((e as Error).message)}finally{wait(false)}
 }
 async function browse(cursor=""){
 say("");wait(true);
 try{const out=await api("/api/slike"+(cursor?"?cursor="+encodeURIComponent(cursor):""));show([...(cursor?(list||[]):["/oring.webp",...images]),...out.images]);setNext(out.next)}
 catch(e){say((e as Error).message)}finally{wait(false)}
 }
 return <div className="photo">
 <div className="photo-row">{value?<img alt="Izabrana slika" src={value} style={{objectPosition:(focus??50)+"% center",objectFit:setFocus?"cover":"contain"}}/>:<div className="empty-pic"><ImagePlus/></div>}
 <div className="photo-actions">
 <label className="act blue"><Upload/>{busy?"Učitavanje…":value?"Promeni sliku":"Dodaj sliku"}<input disabled={busy} type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(file)add(file);e.currentTarget.value=""}}/></label>
 <button className="act" disabled={busy} onClick={()=>browse()}><Images/>Moje slike</button>
 {value&&<button className="act danger" disabled={busy} onClick={()=>edit("")}><X/>Ukloni</button>}</div></div>
 {value&&setFocus&&<label className="range">Položaj slike <input type="range" min="0" max="100" value={focus} onChange={e=>setFocus(+e.target.value)}/></label>}
 {msg&&<p role="alert" className="error">{msg}</p>}
 {list&&<Modal title="Moje slike" close={()=>show(null)} custom="library"><h3>Moje slike</h3><p>Dodirnite sliku da je izaberete.</p><div className="media-grid">{list.map((url,i)=><button key={url} aria-label={"Izaberi sliku "+(i+1)} onClick={()=>{edit(url);show(null)}}><img alt="" src={url} loading="lazy"/></button>)}</div>{next&&<button disabled={busy} className="act" onClick={()=>browse(next)}>Prikaži još</button>}</Modal>}
 </div>
}
export function move<T>(a:T[],i:number,offset:number){const copy=[...a];copy.splice(i+offset,0,...copy.splice(i,1));return copy}
export function Tools({title,index,total,shift,hide,visible,remove}:{title:string,index:number,total:number,shift:(n:number)=>void,hide:()=>void,visible:boolean,remove?:()=>void}){
 return <div className="rowtools"><button aria-label={"Pomeri nagore "+title} title="Pomeri nagore" disabled={!index} onClick={()=>shift(-1)}><ChevronUp/></button><button aria-label={"Pomeri nadole "+title} title="Pomeri nadole" disabled={index===total-1} onClick={()=>shift(1)}><ChevronDown/></button>
 <button aria-label={visible?"Sakrij "+title:"Prikaži "+title} title={visible?"Sakrij":"Prikaži"} onClick={hide}>{visible?<Eye/>:<EyeOff/>}</button>
 {remove&&<button className="danger" aria-label={"Ukloni "+title} title="Ukloni" onClick={()=>{if(confirm("Ukloniti stavku „"+title+"“ iz nacrta?"))remove()}}><Trash2/></button>}</div>
}
export function Items({items,kind,change}:{items:Entry[],kind:Part["type"]|"slides",change:(v:Entry[])=>void}){
 const [open,set]=useState(items[0]?.id||"");
 const faq=kind==="faq",product=kind==="products",slide=kind==="slides",gallery=kind==="gallery";
 const name=faq?"pitanje":product?"proizvod":slide?"slajd":"fotografiju";
 const add=()=>{const v=newItem(crypto.randomUUID());change([...items,v]);set(v.id);setTimeout(()=>document.getElementById("card-"+v.id)?.scrollIntoView({block:"center"}),100)};
 return <div className="entries">{items.map((v,i)=>{
 const patch=(d:Partial<Entry>)=>change(items.map(x=>x.id===v.id?{...x,...d}:x));
 return <div className="entry" key={v.id} id={"card-"+v.id}>
 <div className="rowhead"><button className="item-toggle" aria-expanded={open===v.id} onClick={()=>set(open===v.id?"":v.id)}>{open===v.id?<ChevronUp/>:<ChevronDown/>}{v.image&&<img src={v.image} alt=""/>}<span>{v.title||"Bez naslova"}{!v.visible&&<small> • Sakriveno</small>}</span></button>
 <Tools index={i} title={v.title} total={items.length} shift={n=>change(move(items,i,n))} visible={v.visible} hide={()=>patch({visible:!v.visible})} remove={()=>change(items.filter(x=>x.id!==v.id))}/></div>
 {open===v.id&&<div className="edits">
 {!faq&&<Photo value={v.image} edit={image=>patch({image})} focus={v.focus} setFocus={focus=>patch({focus})}/>}
 {(slide||product)&&<Field label={slide?"Natpis iznad naslova":"Podnaslov"} value={v.tag} edit={tag=>patch({tag})}/>}
 <Field label={faq?"Pitanje":product?"Naziv proizvoda":gallery?"Naziv fotografije":"Glavni naslov"} area={slide?2:0} value={v.title} edit={title=>patch({title})} hint={slide?"Pritisnite Enter za novi red.":""}/>
 <Field label={faq?"Odgovor":"Opis"} value={v.body} edit={body=>patch({body})} limit={4000} area={faq||product?5:3}/>
 {product&&<div><b>Ikona proizvoda</b><div className="icon-select">{(Object.keys(icons) as Entry["icon"][]).map(icon=><button key={icon} title={icons[icon]} aria-label={icons[icon]} aria-pressed={icon===v.icon} onClick={()=>patch({icon})}><Mark icon={icon}/></button>)}</div></div>}
 </div>}</div>
 })}<button disabled={items.length>=(slide?12:80)} className="act blue add" onClick={add}><Plus/>Dodaj {name}</button></div>
}
export function Box({title,hint,children}:{title:string,hint?:string,children:ReactNode}){return <div className="abox"><h3>{title}</h3>{hint&&<p className="hint">{hint}</p>}{children}</div>}
