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
Keep `site` in `src/catalog.ts` aligned with the production domain. The build
also retains `/sitemap.xml` as an alias for the sitemap index.
