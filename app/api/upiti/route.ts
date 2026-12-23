import {z} from "zod";
import {db,sameOrigin,isOwner,reply,error,jsonInput} from "@/lib/server";
export const dynamic="force-dynamic";
export async function GET(){
 if(!await isOwner())return error();
 return reply((await db().prepare("SELECT * FROM inquiries ORDER BY created DESC LIMIT 1000").all()).results)
}
export async function POST(req:Request){
 if(!sameOrigin(req))return error();
 const parsed=z.object({name:z.string().trim().min(1).max(80),phone:z.string().trim().max(32).regex(/^[+\d /().-]+$/).refine(v=>v.replace(/\D/g,"").length>=6),area:z.string().trim().max(100),product:z.string().max(120),notes:z.string().trim().max(2000),website:z.literal(""),consent:z.literal(true)}).safeParse(await jsonInput(req));
 if(!parsed.success)return error("Proverite ime, broj telefona i saglasnost za kontakt.",400);
 const {name,phone,area,product,notes}=parsed.data;
 const now=Date.now(),slot=Math.floor(now/600000);
 const key=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(slot+"|"+(req.headers.get("cf-connecting-ip")||phone.replace(/\D/g,""))));
 const code=Array.from(new Uint8Array(key)).join("-");
 const [,rate]=await db().batch([db().prepare("DELETE FROM limits WHERE expires < ?").bind(now),db().prepare("INSERT INTO limits(key,count,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count").bind(code,now+600000)]);
 if(Number((rate.results[0] as {count:number})?.count)>5)return error("Poslato je više zahteva. Pokušajte ponovo za 10 minuta ili nas pozovite.",429);
 await db().prepare("INSERT INTO inquiries(id,name,phone,area,product,notes,status,created) VALUES(?,?,?,?,?,?,?,?)").bind(crypto.randomUUID(),name,phone,area,product,notes,"Nov",now).run();
 return reply({ok:true},201)
}
export async function PATCH(req:Request){
 if(!sameOrigin(req)||!await isOwner())return error();
 const q=z.object({id:z.string().uuid(),status:z.enum(["Nov","U obradi","Završen","Obriši"])}).safeParse(await jsonInput(req));
 if(!q.success)return error("Proverite upit.",400);
 const {id,status}=q.data;
 if(status==="Obriši")await db().prepare("DELETE FROM inquiries WHERE id=?").bind(id).run();
 else await db().prepare("UPDATE inquiries SET status=? WHERE id=?").bind(status,id).run();
 return reply({ok:true})
}
