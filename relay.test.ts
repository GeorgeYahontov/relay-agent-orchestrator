import {cases,run} from "./relay.ts"
import {test} from "node:test"
import assert from "node:assert/strict"
for(const [name,status] of Object.entries({duplicate:"review",pending:"draft",delivery:"draft",missing:"clarify",conflict:"review"}))
  test(name,async()=>assert.equal((await run(cases[name])).status,status))
test("untrusted route",async()=>assert.equal((await run(cases.delivery,async()=>"refund")).status,"review"))
test("timeout",async()=>assert.equal((await run(cases.delivery,async()=>{throw Error()})).status,"review"))
test("wrong specialist output",async()=>assert.equal((await run(cases.delivery,async()=>"shipping")).status,"review"))
test("handoff",async()=>{
  const answers=["shipping","location"]
  assert.equal((await run(cases.delivery,async()=>answers.shift()!)).draft,"Order C3 is in transit.")
})
