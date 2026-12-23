import {env} from "cloudflare:workers";
import {sameOrigin,isOwner,reply,error} from "@/lib/server";
export const dynamic="force-dynamic";
export async function GET(req:Request){
 if(!await isOwner())return error();
 const cursor=new URL(req.url).searchParams.get("cursor")||undefined;
 const data=await env.BUCKET.list({limit:100,cursor});
 return reply({images:data.objects.sort((a,b)=>b.uploaded.getTime()-a.uploaded.getTime()).map(o=>"/foto/"+o.key),next:data.truncated?data.cursor:""});
}
export async function POST(req:Request){
 if(!sameOrigin(req)||!await isOwner())return error();
 const max=6*1024*1024;
 if(Number(req.headers.get("content-length"))>max)return error("Slika je veća od 6 MB.",413);
 const raw=await req.arrayBuffer(),a=new Uint8Array(raw);
 const head=String.fromCharCode(...a.subarray(0,12));
 const mime=head.startsWith("RIFF")&&head.slice(8)==="WEBP"?"image/webp":head.startsWith("\x89PNG\r\n\x1a\n")?"image/png":head.startsWith("\xff\xd8\xff")?"image/jpeg":null;
 if(a.length>max||!mime||mime!==req.headers.get("content-type"))return error("Izaberite JPG, PNG ili WebP sliku do 6 MB.",400);
 const key=crypto.randomUUID();
 await env.BUCKET.put(key,raw,{httpMetadata:{contentType:mime}});
 return reply({url:"/foto/"+key})
}
