import { expect, test } from "@playwright/test";
import { getDeployment } from "../scripts/deployment";
import vercel from "../vercel.json" with { type: "json" };

const pages = {
  CF_PAGES: "1",
  CF_PAGES_URL: "https://123abc.tailwind-joy.pages.dev",
};

test("Vercel excludes every path from indexing without changing the site URL", () => {
  expect(vercel.headers).toContainEqual({
    source: "/(.*)",
    headers: expect.arrayContaining([
      { key: "X-Robots-Tag", value: "noindex" },
    ]),
  });
  for (const env of [
    {},
    { VERCEL: "1", VERCEL_ENV: "production" },
    { VERCEL: "1", VERCEL_ENV: "preview" },
  ])
    expect(getDeployment(env)).toEqual({
      site: "https://tailwind-joy.vercel.app",
      files: {},
    });
});

test("Pages permits indexing on the production domain and excludes deployment URLs", () => {
  const production = getDeployment({ ...pages, CF_PAGES_BRANCH: "master" });
  const preview = getDeployment({ ...pages, CF_PAGES_BRANCH: "dev" });
  expect(production.site).toBe("https://tailwind-joy.pages.dev");
  expect(preview.site).toBe("https://dev.tailwind-joy.pages.dev");
  expect(production.files._headers).toBe(
    "https://:hash.tailwind-joy.pages.dev/*\n  X-Robots-Tag: noindex\n",
  );
  expect(preview.files).not.toHaveProperty("_headers");
});

test("only Pages production serves Google's verification file without a redirect", () => {
  const production = getDeployment({ ...pages, CF_PAGES_BRANCH: "master" });
  const preview = getDeployment({ ...pages, CF_PAGES_BRANCH: "dev" });
  const name = "googlebb4826ae0898a82d";
  const file = `${name}.html`;
  expect(production.files[file]).toBe(`google-site-verification: ${file}`);
  expect(production.files._redirects.split("\n")).toContain(
    `/${file} /${name} 200`,
  );
  expect(preview.files[file]).toBeUndefined();
  expect(preview.files._redirects).not.toContain(name);
});

test("Pages keeps the legacy redirects on both branches", () => {
  const production = getDeployment({ ...pages, CF_PAGES_BRANCH: "master" });
  const preview = getDeployment({ ...pages, CF_PAGES_BRANCH: "dev" });
  expect(production.files._redirects).toContain(preview.files._redirects);
  const rules = preview.files._redirects.trim().split("\n");
  for (const source of [
    "/docs/components/icon-adapter",
    "/docs/utils/icon-class",
    "/docs/apis/icon-adapter",
  ]) {
    for (const path of [source, source + "/"])
      expect(rules).toContain(
        `${path} /docs/getting-started/migration/#icons 301`,
      );
  }
});

test("Pages rejects missing and unconfigured branches", () => {
  for (const env of [pages, { ...pages, CF_PAGES_BRANCH: "feature" }])
    expect(() => getDeployment(env)).toThrow("Unsupported Pages branch");
});
