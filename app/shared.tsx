"use client";
import {useRef,useEffect,type ReactNode} from "react";
import {X} from "lucide-react";
import type {Entry} from "@/lib/content";
export function Modal({children,close,title,custom=""}:{children:ReactNode,close:()=>void,title:string,custom?:string}){
 const d=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const el=d.current!;el.showModal();const prev=document.body.style.overflow;document.body.style.overflow="hidden";return ()=>{el.close();document.body.style.overflow=prev}},[]);
 return <dialog className={"modal "+custom} ref={d} aria-label={title} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===d.current)close()}}><div className="modal-inner"><button type="button" className="close" aria-label="Zatvori" onClick={close}><X size={22}/></button>{children}</div></dialog>
}
export function Mark({icon}:{icon:Entry["icon"]}){
 const shapes={
 pvc:<><path d="M9 6h42v42H9z M13 10h15v34H13z M32 10h15v34H32z M6 51h48 M35 25v5"/><path className="glint" d="M17 21l6-6m-6 12 4-4m16 15 6-6"/></>,
 alu:<><path d="M6 11 32 4l22 8v38L32 47 6 51z M32 4v43 M19 8v41 M43 8v40 M6 20l26-5 22 6"/><path className="glint" d="m10 32 5-6m-4 10 3-3m26-7-4 4"/></>,
 klizni:<><path d="M4 7h52v43H4z M8 11h20v35H8z M32 11h20v35H32z M25 25v6 M35 25v6 M1 53h58"/><path className="glint" d="M13 26h8l-3-3m3 3-3 3 M47 34h-8l3-3m-3 3 3 3"/></>,
 vrata:<><path d="M13 52V4h34v48M17 52V8h26v44M9 52h42M23 25v10M32 14h5v32h-5z"/><path className="glint" d="M35 19v20"/></>,
 garaza:<><path d="M3 50V17L30 5l27 12v33 M1 51h58 M9 51V21h42v30 M9 27h42M9 33h42M9 39h42M9 45h42"/><path className="glint" d="M25 15h10"/></>,
 roletne:<><path d="M8 10h44v41H8z M6 5h48v7H6zM12 12v35h36V12M12 17h36M12 22h36M12 27h36M12 32h36 M30 32v15"/><path className="glint" d="m18 41 5-5m14 6 5-5"/></>,
 komarnik:<><path d="M10 6h40v44H10z M14 10h32v36H14z"/>{[18,22,26,30,34,38,42].map(x=><path key={x} className="glint" d={"M"+x+" 10v36M14 "+x+"h32"}/>)}</>,
 izrada:<><path d="M5 36 36 5l17 17-31 31Z M11 30l7 7m-2-12 4 4m2-10 7 7m-2-12 4 4m1-9 7 7"/></>
 };
 return <svg className="mark" viewBox="0 0 60 56" stroke="currentColor" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[icon]}</svg>
}
export async function api(url:string,options:RequestInit={}){
 const res=await fetch(url,{...options,cache:"no-store",headers:{"X-Oring":"1",...(typeof options.body==="string"?{"Content-Type":"application/json"}:{}),...options.headers}});
 let value:any;
 try{value=await res.json()}catch{throw new Error("Proverite vezu i osvežite stranicu.")}
 if(!res.ok)throw new Error(value.error||"Pokušajte ponovo.");
 return value;
}
