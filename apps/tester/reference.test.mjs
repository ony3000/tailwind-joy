import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { source } from "./reference-source.mjs";
import { referenceNames as installedNames } from "./reference.mjs";

test("offline installs and tests only accept the complete, pinned reference", async (t) => {
  const expected = installedNames();
  // Exercise the scripts in isolation without modifying the installed source.
  const app = mkdtempSync(
    join(import.meta.dirname, "node_modules", ".reference-"),
  );
  t.after(() => rmSync(app, { recursive: true, force: true }));
  for (const name of [
    "reference-source.mjs",
    "reference.mjs",
    "install-reference.mjs",
  ]) {
    copyFileSync(join(import.meta.dirname, name), join(app, name));
  }
  const { source: copy } = await import(
    pathToFileURL(join(app, "reference-source.mjs"))
  );
  const { referenceNames, bundleReference } = await import(
    pathToFileURL(join(app, "reference.mjs"))
  );
  const install = () =>
    spawnSync(process.execPath, ["install-reference.mjs"], {
      cwd: app,
      encoding: "utf8",
      env: {
        ...process.env,
        npm_config_offline: "true",
        GIT_ALLOW_PROTOCOL: "file",
      },
    });
  const expectReinstall = async () => {
    const guidance = /pnpm install --frozen-lockfile/;
    const result = install();
    assert.equal(result.status, 1);
    assert.match(result.stderr, guidance);
    assert.throws(referenceNames, guidance);
    await assert.rejects(bundleReference({}), guidance);
  };

  await expectReinstall();
  cpSync(source, copy, { recursive: true });
  const result = install();
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(referenceNames(), expected);

  const file = join(copy, "mui-base/package.json");
  const contents = readFileSync(file, "utf8");
  writeFileSync(file, contents.replace("@mui/base", "@mui/fake"));
  await expectReinstall();
  rmSync(file);
  await expectReinstall();
});
