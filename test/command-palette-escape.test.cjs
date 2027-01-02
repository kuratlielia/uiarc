/* eslint-disable typescript/no-require-imports */
// Regression test for command-palette Escape handling (#60).
// The registry ships TSX with path aliases and CSS modules, so this test
// extracts the real key handler from the component and transpiles it with
// the repo's TypeScript dependency instead of pulling in a DOM environment.
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");

const source = fs.readFileSync(path.join(__dirname, "../registry/components/command-palette/command-palette.tsx"), "utf8");
const start = source.indexOf("function handleKeyDown(");
assert.notEqual(start, -1, "command-palette should define handleKeyDown");
const bodyStart = source.indexOf("{", start);
let depth = 0;
let end = -1;
for (let i = bodyStart; i < source.length; i++) {
  if (source[i] === "{") depth++;
  else if (source[i] === "}") {
    depth--;
    if (depth === 0) { end = i + 1; break; }
  }
}
assert.notEqual(end, -1, "handleKeyDown should have a complete body");
const js = ts.transpileModule(source.slice(start, end), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const createHandler = new Function("query", "filtered", "safeActiveIndex", "setQuery", "setActiveIndex", "onClose", "choose", "keyboardMove", `${js}\nreturn handleKeyDown;`);

const makeEvent = key => {
  const calls = [];
  return {
    event: { key, preventDefault: () => calls.push("preventDefault"), stopPropagation: () => calls.push("stopPropagation") },
    calls,
  };
};

test("Escape clears a non-empty query without bubbling to a wrapping dialog", () => {
  const queries = [];
  const active = [];
  let closed = 0;
  const handler = createHandler(
    "deploy",
    [{ id: "deploy" }],
    0,
    value => queries.push(value),
    value => active.push(value),
    () => { closed++; },
    () => {},
    { current: false },
  );
  const { event, calls } = makeEvent("Escape");
  handler(event);
  assert.deepEqual(queries, [""], "the search query should be cleared first");
  assert.deepEqual(active, [null], "the active result should reset");
  assert.equal(closed, 0, "onClose must not run while clearing the query");
  assert.ok(calls.includes("preventDefault"), "Escape default should be prevented");
  assert.ok(calls.includes("stopPropagation"), "Escape must not bubble to a wrapping Dialog");
});

test("Escape with an empty query keeps existing close and bubbling behavior", () => {
  const queries = [];
  let closed = 0;
  const handler = createHandler(
    "",
    [{ id: "deploy" }],
    0,
    value => queries.push(value),
    () => {},
    () => { closed++; },
    () => {},
    { current: false },
  );
  const { event, calls } = makeEvent("Escape");
  handler(event);
  assert.deepEqual(queries, [], "an empty query has nothing to clear");
  assert.equal(closed, 1, "onClose should run when the query is already empty");
  assert.ok(calls.includes("preventDefault"), "Escape default should be prevented");
  assert.ok(!calls.includes("stopPropagation"), "empty-query Escape should keep its existing bubbling behavior");
});
