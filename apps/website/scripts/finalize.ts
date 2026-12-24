import { strict as assert } from "node:assert";
import {
  copyFileSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { parse, type DefaultTreeAdapterTypes } from "parse5";
import {
  apiPath,
  demoPath,
  guides,
  languages,
  prefix,
  topics,
} from "../src/catalog.ts";
import type { API } from "../src/reference/metadata.ts";
import { getDeployment } from "./deployment.ts";

interface Page {
  links: Set<string>;
  ids: Set<string>;
  lang?: string;
  redirect?: string;
  canonical?: string;
  ogUrl?: string;
}
const { site, files } = getDeployment(process.env);
const read = (path: string) => readFileSync(path, "utf8");
const apis: Record<string, API> = JSON.parse(read("src/generated/api.json"));
const pages = new Map<string, Page>();
const normalize = (path: string) =>
  path.endsWith("/") || path.endsWith(".html") ? path : path + "/";

for (const file of readdirSync("dist", { recursive: true, encoding: "utf8" })) {
  if (!file.endsWith(".html")) continue;
  const path = "/" + file.replace(/index\.html$/, "");
  const html = read("dist/" + file);
  assert.doesNotMatch(
    html,
    /\/Users\/|node_modules\/\.pnpm\/|\/home\/runner\/work\//,
  );
  const page: Page = { links: new Set(), ids: new Set() };
  function visit(node: DefaultTreeAdapterTypes.Node) {
    if ("tagName" in node) {
      const attrs = Object.fromEntries(
        node.attrs.map((attr) => [attr.name, attr.value]),
      );
      if (node.tagName === "html") page.lang = attrs.lang;
      if (attrs.id) {
        assert(!page.ids.has(attrs.id), `Duplicate id ${attrs.id} at ${path}`);
        page.ids.add(attrs.id);
      }
      if (node.tagName === "a" && attrs.href) page.links.add(attrs.href);
      if (node.tagName === "link" && attrs.rel === "canonical")
        page.canonical = attrs.href;
      if (node.tagName === "link" && attrs.hreflang)
        assert.equal(new URL(attrs.href).origin, site, `hreflang at ${path}`);
      if (node.tagName === "meta" && attrs.property === "og:url")
        page.ogUrl = attrs.content;
      if (node.tagName === "meta" && attrs["http-equiv"] === "refresh")
        page.redirect = attrs.content.split("url=")[1];
    }
    if ("childNodes" in node) node.childNodes.forEach(visit);
  }
  visit(parse(html));
  const url = site + (page.redirect ?? path.replace(/\/404\.html$/, "/404/"));
  assert.equal(page.canonical, url, `canonical at ${path}`);
  if (!page.redirect) assert.equal(page.ogUrl, url, `og:url at ${path}`);
  pages.set(path, page);
}

for (const [path, page] of pages) {
  for (const href of page.links) {
    const url = new URL(href, site + path);
    if (url.origin !== site) continue;
    const target = pages.get(normalize(url.pathname));
    assert(target, `Broken link from ${path} to ${href}`);
    if (url.hash)
      assert(
        target.ids.has(decodeURIComponent(url.hash.slice(1))),
        `Missing anchor ${href} from ${path}`,
      );
    if (page.lang)
      assert.equal(
        target.lang,
        page.lang,
        `Language changed from ${path} to ${href}`,
      );
  }
}
for (const lang of languages) {
  const base = prefix(lang);
  for (const path of [
    "/",
    "/docs/components/",
    "/docs/apis/",
    ...guides.map((slug) => "/docs/getting-started/" + slug + "/"),
  ]) {
    assert.equal(pages.get(base + path)?.lang, lang, "Missing " + base + path);
  }
  for (const topic of topics) {
    const demo = base + demoPath(topic.components[0]);
    const example = pages.get(demo);
    assert.equal(example?.lang, lang, demo);
    for (const name of topic.components) {
      const url = base + apiPath(name);
      const page = pages.get(url);
      assert.equal(page?.lang, lang, url);
      assert(example?.links.has(url), demo + " should link to " + url);
      assert(page?.links.has(demo), url + " should link to " + demo);
      const api = apis[name];
      const names = api.properties.map((prop) => prop.name);
      if (api.slots.length) names.push("slots", "slotProps", "slot-list");
      if (api.polymorphic) names.push("component");
      if (name !== "Dropdown") names.push("ref");
      for (const id of names)
        assert(page?.ids.has(id), "Missing " + url + "#" + id);
    }
  }
}
const legacy = read("tests/legacy-urls.txt").trim().split("\n");
assert.equal(new Set(legacy).size, 55);
for (const path of legacy) {
  const page = pages.get(normalize(path));
  assert(page, "Missing legacy URL " + path);
  if (/icon-(adapter|class)$/.test(path))
    assert.equal(page.redirect, "/docs/getting-started/migration/#icons");
  else assert.equal(page.lang, "en");
}

// Keep the former Docusaurus sitemap URL available on any static host.
const locations = (file: string) =>
  Array.from(read(file).matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => {
    const location = new URL(url);
    assert.equal(location.origin, site);
    return location.pathname;
  });
const indexed = locations("dist/sitemap-index.xml").flatMap((path) =>
  locations("dist" + path),
);
const canonical = [...pages.keys()].filter(
  (path) => path !== "/404.html" && !pages.get(path)?.redirect,
);
assert.deepEqual(indexed.sort(), canonical.sort(), "Check sitemap coverage");
copyFileSync("dist/sitemap-index.xml", "dist/sitemap.xml");
writeFileSync(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap-index.xml\n`,
);
for (const [name, content] of Object.entries(files))
  writeFileSync("dist/" + name, content);
console.log(
  `Checked ${pages.size} HTML files, local links, API anchors, ${legacy.length} legacy paths and ${indexed.length} sitemap entries.`,
);
