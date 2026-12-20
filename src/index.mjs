import { createWorkGraph, readyTasks, routeReadyTasks, executeWorkGraph, verifyJournal } from "@nesoma/work-graph";

/** Fluent, local-only workflow builder. All validation is delegated to Nesoma Core. */
export class Workflow {
  #goal;
  #budget;
  #tasks = [];
  constructor(goal, budget) { this.#goal = goal; this.#budget = budget; }
  task(id, capability, units, dependsOn = []) {
    this.#tasks.push({ id, capability, units, dependsOn: [...dependsOn] });
    return this;
  }
  build() {
    const validated = createWorkGraph({ goal: this.#goal, budget: this.#budget, tasks: this.#tasks });
    return { goal: validated.goal, budget: validated.budget, tasks: validated.tasks.map(t => ({ ...t, dependsOn: [...t.dependsOn] })) };
  }
}
export function createLocalClient(options = {}) {
  return Object.freeze({
    validate: definition => createWorkGraph(definition),
    readiness: (definition, completed) => readyTasks(createWorkGraph(definition), completed),
    route: (definition, agents, completed) => routeReadyTasks(createWorkGraph(definition), agents, completed),
    run: (definition, overrides = {}) => executeWorkGraph(definition, { ...options, ...overrides }),
    verifyJournal
  });
}
