import {env} from "cloudflare:workers";
import {getChatGPTUser} from "@/app/chatgpt-auth";
import {initial,visibleSite,type Saved,type Site} from "./content";
export const db=()=>env.DB;
export function reply(data:unknown,status=200){return Response.json(data,{status,headers:{"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}})}
export function error(message="Pristup je dozvoljen samo vlasniku sajta.",status=403){return reply({error:message},status)}
export function sameOrigin(req:Request){
 const origin=req.headers.get("origin");
 return req.headers.get("x-oring")==="1" && (!origin||origin===new URL(req.url).origin||req.headers.get("sec-fetch-site")==="same-origin") && !["cross-site","same-site"].includes(req.headers.get("sec-fetch-site")||"");
}
export async function isOwner(){
 const u=await getChatGPTUser();
 if(!u?.userId)return false;
 const lookup=()=>db().prepare("SELECT uid FROM owner WHERE id=1").first<string>("uid");
 const current=await lookup();
 if(current)return current===u.userId;
 const email=env.ORING_OWNER_EMAIL?.trim().toLowerCase();
 if(!email||email!==u.email.trim().toLowerCase())return false;
 await db().prepare("INSERT OR IGNORE INTO owner(id,uid) VALUES(1,?)").bind(u.userId).run();
 return (await lookup())===u.userId;
}
export async function published():Promise<Site>{
 const data=await db().prepare("SELECT live FROM content WHERE id=1").first<string>("live");
 return visibleSite(data?JSON.parse(data):initial)
}
export async function state():Promise<Saved>{
 const r=await db().prepare("SELECT * FROM content WHERE id=1").first<{draft:string,live:string,previous:string|null,rev:number,updated:number,published_at:number|null}>();
 return r?{rev:r.rev,updated:r.updated,published_at:r.published_at,live:JSON.parse(r.live),draft:JSON.parse(r.draft),previous:r.previous?JSON.parse(r.previous):null}:{live:initial,draft:initial,previous:null,rev:0,updated:null,published_at:null}
}
export async function jsonInput(req:Request,max=10000){
 if(!req.headers.get("content-type")?.startsWith("application/json")||Number(req.headers.get("content-length"))>max)return null;
 try {const raw=await req.text();return raw.length<=max?JSON.parse(raw):null}catch{return null}
}
