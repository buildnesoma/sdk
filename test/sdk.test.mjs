import test from "node:test";
import assert from "node:assert/strict";
import { Workflow,createLocalClient } from "../src/index.mjs";
test("constructs and validates a workflow",()=>{
 const d=new Workflow("Summarize",100).task("read","read",25).task("write","write",75,["read"]).build();
 const c=createLocalClient();assert.equal(c.validate(d).allocated,100);assert.deepEqual(c.readiness(d).map(t=>t.id),["read"]);
});
test("runs supplied local adapters and verifies journal",async()=>{
 const d=new Workflow("Report",10).task("read","read",5).task("write","write",5,["read"]).build();
 const c=createLocalClient({adapters:{read:async()=>({output:{value:7},unitsUsed:1}),write:async({dependencies})=>({output:{value:dependencies.read.value+1},unitsUsed:1})}});
 const r=await c.run(d);assert.equal(r.tasks.write.output.value,8);assert.equal(r.unitsUsed,2);assert.ok(c.verifyJournal(r.events));
});
test("rejects invalid budgets at build time",()=>assert.throws(()=>new Workflow("Goal",5).task("a","a",6).build(),/exceed/));
