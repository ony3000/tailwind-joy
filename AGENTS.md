# Repository Guidelines

## Project Structure

Tailwind Joy is a React component library for styling Joy UI components with Tailwind CSS. This pnpm workspace includes `apps/*` and `packages/*`.

- Keep library code in `packages/tailwind-joy/`. The package uses ES modules and lists `dist/` as its publish directory. This branch has no component sources yet.
- Edit `packages/tailwind-joy/README.md` for both the package and repository. The root `README.md` is a symlink. The banner lives at `.github/banner.jpg`.
- `apps/website/` is a placeholder containing only `.gitkeep`.

## Setup and Development Commands

Run these commands from the repository root.

- `nvm use` selects Node.js 24.22 from `.nvmrc`. Use pnpm 10.14.0 as pinned in `package.json`.
- `pnpm install --frozen-lockfile` installs workspace dependencies without changing the lockfile.
- `pnpm --filter tailwind-joy list --depth 0` lists the library’s direct dependencies.

Neither manifest defines build, development server, lint, or test scripts. The release workflow references `pnpm run build`, which is currently unavailable.

## Coding Style and Naming

Follow `.editorconfig` with two-space indentation, UTF-8, LF line endings, and a final newline. Trim trailing whitespace. Use Prettier with trailing commas wherever supported. Let pnpm manage `pnpm-lock.yaml`, which Prettier ignores.

For new components, follow the earlier PascalCase convention, such as `src/components/ListItem.tsx` inside the library. Keep dependency versions exact as configured in `.npmrc`.

## Testing Guidelines

This branch has no test suite, configured runner, or coverage threshold. Earlier component tests used numbered kebab-case filenames such as `42-list-item.spec.tsx`. If you introduce a test runner, document the command and file pattern alongside it. Until then, include reproducible manual checks and expected results in your pull request.

## Commits

- Keep each commit focused on one logical change.
- Use short, action-oriented subjects such as `Fix broken link` or `Update component template`. The release workflow uses `chore: release <version>`.
- Add a commit body when the diff alone leaves the rationale, trade-offs, or migration steps unclear.
- Keep generated files and unrelated changes out of the same commit.
- Before committing, run `git status --short` to verify that only the intended files are staged.
- For AI-assisted changes, skip GPG signing with `git commit --no-gpg-sign` and add a `Co-Authored-By` trailer to the commit message.

## Pull Requests

Fill in the **Summary** section of `.github/pull_request_template.md`. Explain what changed and why, link related issues when applicable, and include screenshots for visible UI changes.

If an AI agent opens a pull request, name the agent on the last line of the pull request description.
