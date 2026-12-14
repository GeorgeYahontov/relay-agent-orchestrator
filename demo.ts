import {cases,run,local} from "./relay.ts"
import {writeFileSync,readFileSync} from "node:fs"
const results=[]
for(const ticket of Object.values(cases)) results.push(await run(ticket,process.env.MODEL?local:undefined))
console.table(results.map(({ticket,status,draft})=>({ticket,status,draft})))
writeFileSync("demo.html",readFileSync("view.html","utf8").replace("/*DATA*/",JSON.stringify(results).replaceAll("<","\\u003c")))
