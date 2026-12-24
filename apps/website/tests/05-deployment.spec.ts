import { expect, test } from "@playwright/test";
import { getDeployment } from "../scripts/deployment";

const pages = {
  CF_PAGES: "1",
  CF_PAGES_URL: "https://123abc.tailwind-joy.pages.dev",
};

test("local and Vercel builds keep the existing site and omit Pages rules", () => {
  for (const env of [{}, { VERCEL: "1", VERCEL_ENV: "preview" }])
    expect(getDeployment(env)).toEqual({
      site: "https://tailwind-joy.vercel.app",
      files: {},
    });
});

test("Pages uses stable addresses and adds noindex to production", () => {
  const production = getDeployment({ ...pages, CF_PAGES_BRANCH: "master" });
  const preview = getDeployment({ ...pages, CF_PAGES_BRANCH: "dev" });
  expect(production.site).toBe("https://tailwind-joy.pages.dev");
  expect(preview.site).toBe("https://dev.tailwind-joy.pages.dev");
  expect(production.files._headers).toBe("/*\n  X-Robots-Tag: noindex\n");
  expect(preview.files).not.toHaveProperty("_headers");
  expect(preview.files._redirects).toBe(production.files._redirects);
  const rules = production.files._redirects.trim().split("\n");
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
