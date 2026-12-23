import { simulator } from "./simulator.mjs";
const { mf } = await simulator({ port: Number(process.env.PORT) || 4198 });
console.log("READY", await mf.ready);
