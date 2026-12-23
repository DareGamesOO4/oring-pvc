import {published} from "@/lib/server";
import Showcase from "./showcase";
export const dynamic="force-dynamic";
export default async function Home(){return <Showcase site={await published()}/>}
