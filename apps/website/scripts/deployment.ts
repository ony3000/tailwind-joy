import vercel from "../vercel.json" with { type: "json" };

// Keep hosting configuration out of the catalog shared with browser code.
export function getDeployment(env: NodeJS.ProcessEnv) {
  const files: Record<string, string> = {};
  if (env.CF_PAGES !== "1")
    return { site: "https://tailwind-joy.vercel.app", files };

  const branch = env.CF_PAGES_BRANCH;
  if (branch !== "master" && branch !== "dev")
    throw new Error(`Unsupported Pages branch: ${branch}`);

  // Index the stable production URL only. Pages already excludes previews.
  if (branch === "master")
    files._headers =
      "https://:hash.tailwind-joy.pages.dev/*\n  X-Robots-Tag: noindex\n";
  files._redirects = vercel.redirects
    .flatMap(({ source, destination, permanent }) =>
      [source, source + "/"].map(
        (path) => `${path} ${destination} ${permanent ? 301 : 302}\n`,
      ),
    )
    .join("");

  // CF_PAGES_URL identifies a single deployment. Bookmarks need a stable URL.
  const site =
    branch === "master"
      ? "https://tailwind-joy.pages.dev"
      : "https://dev.tailwind-joy.pages.dev";
  return { site, files };
}
