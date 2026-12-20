import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import * as root from "tailwind-joy";
import * as legacy from "tailwind-joy/components";
import App from "./app.js";

const names = JSON.parse(process.argv[2]) as Array<keyof typeof root>;
assert.deepEqual(Object.keys(root).sort(), names);
assert.deepEqual(Object.keys(legacy).sort(), names);
for (const name of names) assert.equal(root[name], legacy[name]);
const html = renderToString(<App />);
assert.match(html, /disabled=/);
assert.match(html, /Terms/);
assert.doesNotMatch(html, /<style/);
writeFileSync(
  "server.html",
  `<!doctype html><html><body><main id="app">${html}</main></body></html>`,
);
