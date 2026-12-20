import { cp } from "node:fs/promises";

// This hook keeps its hand-written generic declaration alongside the JavaScript.
await cp(
  new URL("../src/internal/autocomplete/", import.meta.url),
  new URL("../dist/internal/autocomplete/", import.meta.url),
  { recursive: true },
);
