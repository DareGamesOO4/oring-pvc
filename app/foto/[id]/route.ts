import {env} from "cloudflare:workers";
import {published,isOwner} from "@/lib/server";
import {usedImages,uploaded} from "@/lib/content";
export const dynamic="force-dynamic";
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params,path="/foto/"+id;
 const missing=()=>new Response(null,{status:404,headers:{"Cache-Control":"no-store"}});
 if(!uploaded.test(path))return missing();
 const live=usedImages(await published()).includes(path);
 if(!live&&!await isOwner())return missing();
 const obj=await env.BUCKET.get(id);
 if(!obj)return missing();
 return new Response(obj.body,{headers:{"Content-Type":obj.httpMetadata?.contentType||"application/octet-stream","Cache-Control":live?"public, max-age=300":"private, no-store","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'"}});
}
