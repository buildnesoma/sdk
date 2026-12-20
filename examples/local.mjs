import { Workflow, createLocalClient } from "../src/index.mjs";
const workflow = new Workflow("Summarize supplied text",100)
 .task("measure","measure",40).task("report","report",60,["measure"]).build();
const client=createLocalClient({adapters:{
 measure:async()=>({unitsUsed:10,output:{words:"Autonomous work depends on coordination".split(" ").length}}),
 report:async({dependencies})=>({unitsUsed:5,output:{summary:"Word count: "+dependencies.measure.words}})
}});
console.log(await client.run(workflow));
