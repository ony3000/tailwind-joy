# Tailwind Joy documentation

This private Astro Starlight app consumes the public `tailwind-joy` package and
`tailwind-joy/styles.css`. It uses a workspace dependency so local changes reach
the site through the same compiled entry points that applications import.
Building the site does not require a separate Joy UI checkout.

## Run locally

Start in the repository root with Node.js 24.22 and pnpm 10.14.0.

```sh
nvm use
pnpm install --frozen-lockfile
pnpm dev:website
```

The dev, check and build commands build the library and refresh the API data
first. Restart the dev command after editing the library. For full-text search,
run `pnpm build:website` followed by `pnpm --filter website preview`. Pagefind
indexes the static HTML separately for English at `/` and Korean at `/ko/`.

## Edit the site

- Edit guides under `src/content/docs/docs/getting-started/` and their translations
  under `src/content/docs/ko/docs/getting-started/`. Document the current release.
  Keep older instructions in the migration guide.
- Assign each public component to one group in `src/catalog.ts`. The first name
  selects the example file. Every name gets a separate API page.
- Put executable TSX in `src/examples/<Name>.tsx`. Use `Settings<"Name">` from
  `src/playground/controls.ts` and literal `t("English", "한국어")` calls inside
  `Example`. The first list option or boolean defines the initial value. The
  build transforms this source into standalone examples for the copy button.
- `scripts/prepare.ts` reads the package declarations. Maintain bilingual
  descriptions, runtime defaults and slot information in `src/reference/`.
  Leave `src/generated/` and `dist/` out of version control.

## Verify changes

- `pnpm --filter website format` formats site sources.
- `pnpm check:website` checks Astro, both languages and every control option
  in the copyable TSX.
- `pnpm build:website` checks static pages, links, anchors, legacy URLs and sitemap entries.
- `pnpm test:website` builds and runs `tests/NN-name.spec.ts` with Playwright
  against a local preview on port 4381.
- `pnpm --filter website test:consumer` installs a local package archive in a
  temporary Vite app. It exercises four demos and copies the installation,
  Joy UI migration and custom breakpoint examples from both languages.
  It checks the Snackbar portal, keyboard selection, submitted values and
  the migrated slot styles.
  Installing the app dependencies may require registry access.

Browser tests default to Chrome. To use Playwright Chromium, run
`pnpm --filter website exec playwright install chromium` and export
`PLAYWRIGHT_CHANNEL=chromium` before testing.

## Deploy on Vercel

Set the project root to `apps/website`, include source files outside the root,
and use Node.js 24 and the repository's pinned pnpm version. `vercel.json`
runs `pnpm run build`, serves `dist/` and redirects retired icon helpers.
Local and Vercel builds use `https://tailwind-joy.vercel.app` for canonical
URLs. Vercel sends `X-Robots-Tag: noindex` on every path. Keep crawling
enabled in `robots.txt` so search engines can read this header. Direct links
and Pagefind search continue to work on both hosts.

## Deploy on Cloudflare Pages

Connect the GitHub repository to the `tailwind-joy` Pages project. Enable
automatic production deployments for `master` and include only `dev` under
**Custom branches** for previews. Use the repository root, build system v3,
Node.js from `.nvmrc`, and the following settings for both environments.

- Set `PNPM_VERSION=10.14.0` and `SKIP_DEPENDENCY_INSTALL=1`.
- Run `pnpm --filter website... install --frozen-lockfile && pnpm build:website`
  to install the site and its workspace dependencies and build the docs.
- Serve `apps/website/dist`.

`scripts/deployment.ts` uses the Pages branch to select a stable URL for
bookmarks, language links and sitemaps. Only `https://tailwind-joy.pages.dev`
should appear in search results. The production build scopes `noindex` to
deployment URLs such as `<hash>.tailwind-joy.pages.dev` in `_headers`. Pages
supplies `noindex` on `dev.tailwind-joy.pages.dev` and other previews.
Both Pages builds copy the legacy redirects from `vercel.json`.
Both hosts retain `/sitemap.xml` as an alias for the sitemap index.

Only the Pages `master` build adds the Google Search Console verification file.
Its `200` rule in `_redirects` serves the requested `.html` URL directly.
Keep the file available after verification so Google can recheck ownership.

Reproduce either Pages build locally from the repository root.

```sh
CF_PAGES=1 CF_PAGES_BRANCH=dev pnpm build:website
CF_PAGES=1 CF_PAGES_BRANCH=master pnpm build:website
```
