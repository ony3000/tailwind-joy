import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  hasReference,
  projects,
  revision,
  source,
} from "./reference-source.mjs";

const remote = "https://github.com/mui/material-ui.git";

if (!hasReference()) {
  if (process.env.npm_config_offline === "true") {
    throw new Error(
      "Joy UI reference is missing or invalid. Run pnpm install --frozen-lockfile with GitHub access.",
    );
  }
  const cache = dirname(source);
  mkdirSync(cache, { recursive: true });
  const temp = mkdtempSync(join(cache, "install-"));
  const env = { ...process.env, GIT_TERMINAL_PROMPT: "0" };
  const git = (...args) =>
    execFileSync("git", args, {
      cwd: temp,
      env,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "inherit"],
    });

  try {
    // A Git hook can pass its own repository and index to the install script.
    for (const key of git("rev-parse", "--local-env-vars")
      .trim()
      .split(/\s+/)) {
      delete env[key];
    }
    git("init", "--quiet", "--template=");
    git("remote", "add", "origin", remote);
    git(
      "fetch",
      "--quiet",
      "--depth=1",
      "--no-tags",
      "--filter=blob:none",
      "origin",
      revision,
    );
    git(
      "sparse-checkout",
      "set",
      "--no-cone",
      ...projects.map((name) => `/packages/mui-${name}/`),
    );
    git(
      "-c",
      "core.autocrlf=false",
      "checkout",
      "--quiet",
      "--detach",
      revision,
    );

    const packages = join(temp, "packages");
    if (!hasReference(packages))
      throw new Error("Joy UI source checksum mismatch");
    // Publish only the verified packages. Discard the temporary Git repository.
    rmSync(source, { recursive: true, force: true });
    renameSync(packages, source);
  } catch (cause) {
    throw new Error(
      `Could not install Joy UI at ${revision}. Check Git sparse checkout support and access to ${remote}, then run pnpm install --frozen-lockfile again.`,
      { cause },
    );
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
