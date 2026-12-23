import {env} from "cloudflare:workers";
import {z} from "zod";
import {db,sameOrigin,isOwner,reply,error,state,jsonInput} from "@/lib/server";
import {config,checkSite,initial,usedImages} from "@/lib/content";
export const dynamic="force-dynamic";
export async function GET(){if(!await isOwner())return error();return reply(await state())}
export async function POST(req:Request){
 if(!sameOrigin(req)||!await isOwner())return error();
 const parsed=z.object({rev:z.number().int().nonnegative(),publish:z.boolean(),data:config}).safeParse(await jsonInput(req,400000));
 if(!parsed.success)return error("Proverite dužinu unetih podataka i broj stavki.",400);
 const {rev,publish,data}=parsed.data;
 if(publish&&checkSite(data))return error(checkSite(data),400);
 const now=Date.now(),raw=JSON.stringify(data);
 if(new TextEncoder().encode(raw).length>360000)return error("Sadržaj je prevelik. Skratite tekst ili uklonite nepotrebne stavke.",400);
 const before=await state();
 const stale=()=>error("Sajt je promenjen na drugom uređaju. Osvežite stranicu pre novih izmena.",409);
 if(before.rev!==rev)return stale();
 const fresh=[...new Set(usedImages(data))].filter(x=>!usedImages(before.draft).includes(x)&&!usedImages(before.live).includes(x));
 for(const path of fresh)if(!await env.BUCKET.head(path.slice(6)))return error("Nedostaje slika. Ponovo je otpremite.",400);
 const result=rev===0?await db().prepare("INSERT OR IGNORE INTO content(id,rev,live,draft,previous,updated,published_at) VALUES(1,1,?,?,?,?,?)").bind(publish?raw:JSON.stringify(initial),raw,publish?JSON.stringify(initial):null,now,publish?now:null).run():
 publish?await db().prepare("UPDATE content SET rev=rev+1,previous=CASE WHEN live!=? THEN live ELSE previous END,live=?,draft=?,updated=?,published_at=? WHERE id=1 AND rev=?").bind(raw,raw,raw,now,now,rev).run():
 await db().prepare("UPDATE content SET rev=rev+1,draft=?,updated=? WHERE id=1 AND rev=?").bind(raw,now,rev).run();
 if(!result.meta.changes)return stale();
 return reply(await state());
}
