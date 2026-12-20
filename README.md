# Nesoma SDK

A small JavaScript interface for defining and running local Nesoma work graphs. Validation, scheduling and journal verification are provided by Nesoma Core.

## Setup

Clone the two repositories as siblings:

```sh
git clone https://github.com/buildnesoma/core.git
git clone https://github.com/buildnesoma/sdk.git
cd sdk
npm install
npm test
npm run example
```

The package uses a local file dependency on `../core`. It is not published to npm.

## Usage

```js
import { Workflow, createLocalClient } from "./src/index.mjs";

const workflow = new Workflow("Summarize", 100)
  .task("research", "research", 40)
  .task("write", "writing", 60, ["research"])
  .build();

const client = createLocalClient({
  adapters: {
    research: async () => ({ unitsUsed: 10, output: { value: 7 } }),
    writing: async ({ dependencies }) => ({
      unitsUsed: 5, output: { text: "Value: " + dependencies.research.value }
    })
  }
});

const result = await client.run(workflow);
console.log(result.status, client.verifyJournal(result.events));
```

This local example does not connect to an AI model, remote service, blockchain or wallet. Adapter implementations and acceptance policies remain the responsibility of the caller.

[Core](https://github.com/buildnesoma/core) · [Docs](https://github.com/buildnesoma/docs) · MIT
