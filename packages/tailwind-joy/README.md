# ![Tailwind Joy](https://github.com/ony3000/tailwind-joy/blob/master/.github/banner.jpg?raw=true)

Tailwind Joy provides 79 [Joy UI](https://mui.com/joy-ui/getting-started/) components for React 19 and Tailwind CSS 4. It ships ES modules, TypeScript declarations and a precompiled stylesheet. The app supplies the font and global styles.

## Get started

In a React 19 app with Tailwind CSS 4 configured, install the library.

```sh
pnpm add tailwind-joy
```

Import both stylesheets once in your app's CSS, in this order.

```css
@import "tailwindcss";
@import "tailwind-joy/styles.css";
```

Use `className` to style the root and `slotProps` to target an internal element. Tailwind utilities take precedence over the default component styles.

```tsx
import { Button, Checkbox, Stack, type CheckboxProps } from "tailwind-joy";

const terms: CheckboxProps = {
  name: "terms",
  label: "I agree to the terms",
  required: true,
  slotProps: {
    label: ({ checked }) => ({
      className: checked ? "font-bold" : "font-normal",
    }),
  },
};

export function Agreement() {
  return (
    <form>
      <Stack spacing={2} direction={{ xs: "column", md: "row" }}>
        <Checkbox {...terms} />
        <Button type="submit" className="rounded-none">
          Continue
        </Button>
      </Stack>
    </form>
  );
}
```

Use `component` or `slotProps.<slot>.component` to change the element while keeping the default styles. Use `slots` to supply your own markup and styling.

Layout props follow Joy's defaults. Here `spacing={2}` means 16px, and `md` starts at 900px. The breakpoints are `xs` (0), `sm` (600), `md` (900), `lg` (1200) and `xl` (1536) in pixels. Utility classes use the app's Tailwind settings.

## Themes and compatibility

Light mode is the default. Set `data-joy-color-scheme="dark"` or the `dark` class on `<html>` to include portalled menus and dialogs. Override CSS variables after the imports. No theme provider is required.

```css
:root {
  --joy-palette-primary-solidBg: #6542ca;
  --joy-palette-primary-solidHoverBg: #5234a8;
  --joy-radius-sm: 4px;
}
```

- `tailwind-joy` and `tailwind-joy/components` expose the same components, types and React contexts.
- Replace `tailwind-joy/theme-extension.css` and the `dist/safelist.js` source directive with `tailwind-joy/styles.css`. The stylesheet includes all components. Consumers do not scan the package.
- Component-specific props, events, refs and supported slots follow Joy UI. Replace `sx` and generic MUI System props such as `p` and `mt` with utilities. For example, use `className="p-[16px]"` for `p={2}`.
- For invalid fields, use `<FormControl error>` for the group styling and `<Input error />` or `<Textarea error />` for the input's `aria-invalid` state. Add a `FormHelperText` to describe the problem.
- Provide accessible names for icon buttons and inputs. Default icons come from `react-icons/md` and stay private. Bring your own icons for decorators. The former `IconAdapter` and `tailwind-joy/utils` helpers are outside this API.
- The library omits `CssBaseline`, `ScopedCssBaseline`, `GlobalStyles` and the retired `TextField`. Compose `FormControl`, `FormLabel`, `Input` and `FormHelperText` for a labelled field.

## Develop and test

Run the workspace commands from the repository root with Node.js 24.22 and pnpm 10.14.0.

```sh
nvm use
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
```

`pnpm build` compiles `packages/tailwind-joy/src` into `dist`. `pnpm typecheck` rebuilds the library and checks the test app against its public declarations.

The comparison suite uses Chrome and a local [Material UI checkout](https://github.com/mui/material-ui/tree/f26f8aa4381493c58d296e5ce997343b064985a7) containing commit `f26f8aa4381493c58d296e5ce997343b064985a7` (Joy UI `5.0.0-beta.49`). Place it next to this repository or set `MATERIAL_UI_DIR` to its absolute root. The runner extracts a read-only reference with `git archive` into `apps/tester/.cache`. It does not need a build of Material UI.

```sh
pnpm test
pnpm test:package
```

- `pnpm test` compares independent Joy UI and Tailwind Joy pages in light and dark modes. It checks screenshots, layout, computed styles, accessibility, keyboard and pointer interactions, and event logs. Both pages use the same test font. The check, horizontal rule and unfold glyphs may differ internally. Their position, size and color are checked.
- `pnpm test:package` installs a local tarball in a temporary React app and checks both import paths, declarations, server rendering, hydration and Tailwind CSS overrides.
- For a focused run after building, use `pnpm --filter tester test -g "Selects"`. Set `TJ_DEV=1` to check React development warnings. To use Playwright's Chromium, run `pnpm --filter tester exec playwright install chromium` and set `PLAYWRIGHT_CHANNEL=chromium`.

Add shared fixtures under `apps/tester/src/cases/` and numbered tests such as `apps/tester/tests/01-forms.spec.tsx`. Register each case with `parity` and list the components it exercises. A full run requires passing coverage for all 79 components in both modes. Inspect mismatched images and event details under `apps/tester/test-results/`.
