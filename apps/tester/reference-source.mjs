import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const revision = "f26f8aa4381493c58d296e5ce997343b064985a7";
export const projects = [
  "joy",
  "base",
  "utils",
  "system",
  "private-theming",
  "styled-engine",
  "types",
];
export const source = fileURLToPath(
  new URL(`./node_modules/.cache/joy-reference/${revision}`, import.meta.url),
);

// Pin the paths and bytes of the seven packages from the original git archive.
const checksum =
  "7a6c020303c0552dd362d84ec377116deb03d361af3625c0fc3580ecd523153d";

export function hasReference(directory = source) {
  if (!lstatSync(directory, { throwIfNoEntry: false })?.isDirectory())
    return false;

  // Use Git paths on every platform and reject symlinks before descending.
  const dirs = [""];
  const files = [];
  while (dirs.length) {
    const prefix = dirs.pop();
    for (const entry of readdirSync(join(directory, prefix), {
      withFileTypes: true,
    })) {
      const name = prefix + entry.name;
      if (entry.isDirectory()) dirs.push(name + "/");
      else if (entry.isFile()) files.push(name);
      else return false;
    }
  }
  const hash = createHash("sha256");
  for (const name of files.sort()) {
    const bytes = readFileSync(join(directory, name));
    hash.update(`${name}\0${bytes.length}\0`).update(bytes);
  }
  return hash.digest("hex") === checksum;
}
