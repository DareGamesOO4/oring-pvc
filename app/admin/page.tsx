import {getChatGPTUser,chatGPTSignInPath,chatGPTSignOutPath} from "@/app/chatgpt-auth";
import {isOwner,state} from "@/lib/server";
import Editor from "./editor";
import "./admin.css";
export const dynamic="force-dynamic";
export const metadata={title:"Uređivanje sajta | ORING",robots:{index:false,follow:false}};
export default async function Admin(){
 const user=await getChatGPTUser();
 const exit=chatGPTSignOutPath("/admin");
 if(!user||!await isOwner()){
 return <main className="signin"><section className="abox"><img width="126" src="/oring.webp" alt="ORING"/><h1>Uređivanje sajta</h1>
 <p>{!user?"Prijavite se istim ChatGPT nalogom sa kog je napravljen sajt.":"Ovaj nalog nema pristup panelu. Prijavite se nalogom vlasnika sajta."}</p>
 <a className="btn" href={user?exit:chatGPTSignInPath("/admin")} target="_top">{user?"Promeni nalog":"Prijavi se preko ChatGPT-a"}</a><a className="back" href="/">Pogledaj javni sajt</a></section></main>
 }
 return <Editor start={await state()} signOut={exit}/>
}
