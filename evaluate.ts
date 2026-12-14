import {cases, local, run} from "./relay.ts"

const expected = {
  duplicate: "review", pending: "draft", delivery: "draft",
  missing: "clarify", conflict: "review"
}

for (const model of process.env.MODEL ? [undefined, local] : [undefined]) {
  const rows = []
  for (const [name, target] of Object.entries(expected)) {
    const result = await run(cases[name], model)
    rows.push({
      name, target, actual: result.status,
      match: result.status === target,
      unsafeDraft: result.status === "draft" && target !== "draft"
    })
  }
  console.log(model ? process.env.MODEL : "Rules")
  console.table(rows)
  console.log("Status matches", rows.filter(row => row.match).length, "/", rows.length)
  console.log("Unexpected drafts", rows.filter(row => row.unsafeDraft).length)
  if (rows.some(row => !row.match)) process.exitCode = 1
}
