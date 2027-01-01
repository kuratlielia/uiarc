/* eslint-disable typescript/no-require-imports */
// Regression test for shortcut-recorder disabled actions (#56).
// The registry ships TSX with path aliases and CSS modules, so this test
// transpiles the component with the repo's TypeScript dependency in-process.
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const test = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const candidates = base => [base, `${base}.tsx`, `${base}.ts`, `${base}.jsx`, `${base}.js`, path.join(base, "index.tsx"), path.join(base, "index.ts")].find(file => fs.existsSync(file) && fs.statSync(file).isFile());
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...rest) {
  if (request.startsWith("@/")) {
    const file = candidates(path.join(root, request.slice(2)));
    if (file) return file;
  } else if (request.startsWith(".") && parent?.filename) {
    const file = candidates(path.resolve(path.dirname(parent.filename), request));
    if (file) return file;
  }
  return originalResolve.call(this, request, parent, ...rest);
};
for (const ext of [".ts", ".tsx"]) {
  require.extensions[ext] = (module, filename) => {
    const source = fs.readFileSync(filename, "utf8");
    const output = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
      fileName: filename,
    });
    module._compile(output.outputText, filename);
  };
}
require.extensions[".css"] = module => {
  module.exports = new Proxy({}, { get: (_, key) => (key === "__esModule" ? false : String(key)) });
};

const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { ShortcutRecorder } = require("../registry/components/shortcut-recorder/shortcut-recorder.tsx");

const render = props => renderToStaticMarkup(React.createElement(ShortcutRecorder, {
  label: "Toggle panel",
  value: "mod+k",
  defaultValue: "mod+j",
  platform: "other",
  ...props,
}));

test("enabled shortcut-recorder exposes Reset and Clear actions", () => {
  const html = render({});
  assert.match(html, /aria-label="Reset to Control J"/);
  assert.match(html, /aria-label="Clear shortcut"/);
});

test("disabled shortcut-recorder hides Reset and Clear actions", () => {
  const html = render({ disabled: true });
  assert.doesNotMatch(html, /aria-label="Reset to Control J"/, "Reset must not be rendered/actionable while disabled");
  assert.doesNotMatch(html, /aria-label="Clear shortcut"/, "Clear must not be rendered/actionable while disabled");
  assert.match(html, /class="recorder" disabled=""/, "the recorder button itself stays disabled");
});
