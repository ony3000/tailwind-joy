---
title: Styling and layout
description: Override root styles with className and combine Tailwind CSS with responsive layout props.
---

## Start with the component

Use `variant`, `size` and `color` for the built-in appearance. Then add Tailwind utilities to `className` for one-off changes to the root. Utilities take precedence over component defaults.

```tsx
import { Button, Stack } from "tailwind-joy";

export function Actions() {
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
      <Button className="rounded-full px-6">Create</Button>
      <Button variant="outlined" className="rounded-full">
        Cancel
      </Button>
    </Stack>
  );
}
```

Write complete utility names so your Tailwind build can find them. For example, choose `active ? "bg-blue-600" : "bg-slate-600"` instead of assembling the class from fragments.

## Responsive layout

The [Stack](/docs/components/stack/) above changes to a row at `md`, or 768px with a 16px initial browser font. Each numeric spacing unit is 8px. The packaged stylesheet uses Tailwind CSS defaults and adds a base key, `xs`, for component props.

| Key | Minimum width |
| --- | ------------- |
| xs  | 0px           |
| sm  | 40rem         |
| md  | 48rem         |
| lg  | 64rem         |
| xl  | 80rem         |
| 2xl | 96rem         |

Use an object to target a named breakpoint. Arrays start at 0px and follow **all** breakpoints in ascending width, including custom ones. A zero-width key shares the first slot. If `xs` starts at 30rem, the first two slots cover the base and `xs`. Use `null` to keep the previous value.

With the defaults, `<Stack direction={{ xs: "column", lg: "row" }} spacing={[1, 2]} />` changes spacing at `sm` and direction at `lg`. To change both at `lg`, use `spacing={{ xs: 1, lg: 2 }}`. Use `useFlexGap` when you specify directions as an array.

## Custom breakpoints

When you change Tailwind breakpoints, sync the app's CSS entry point to update component props and TypeScript together. Replace the `tailwind-joy/styles.css` import with the generated stylesheet. Keep importing `src/index.css` once from your app.

```css title="src/index.css"
@import "tailwindcss";
@import "./generated/tailwind-joy.css";

@theme {
  --breakpoint-md: 56rem;
  --breakpoint-3xl: 120rem;
}
```

Run this command from the app root **before starting the dev server**, and before builds or standalone type checks in CI. It follows CSS imports and works even when the output directory is missing.

```sh
pnpm exec tailwind-joy sync --input src/index.css
```

Wrap each independent React root once with the generated Provider. Share the same wrapper between server rendering and hydration. For Astro, wrap each React island that needs custom breakpoints.

```tsx title="src/App.tsx"
import { Button, Stack } from "tailwind-joy";
import { BreakpointProvider } from "./generated/tailwind-joy.js";

export default function App() {
  return (
    <BreakpointProvider>
      <Stack direction={{ xs: "column", "3xl": "row" }} spacing={2}>
        <Button>PDF</Button>
        <Button>CSV</Button>
      </Stack>
    </BreakpointProvider>
  );
}
```

The buttons switch to a row at 120rem (1920px with a 16px initial font), even if you never use a `3xl:` utility. The Provider supplies the key order. CSS media queries handle resizing.

- Include `src/generated/tailwind-joy.d.ts` in your TypeScript project. Both `tailwind-joy` and `tailwind-joy/components` accept `3xl` and flag object keys like `3lx`.
- Run `pnpm exec tailwind-joy sync --input src/index.css --watch` in a second terminal while editing CSS. To change the output directory, pass `--out-dir` and adjust both imports and the TypeScript include path.
- Use distinct, static widths with one unit for positive values. For example, keep `rem` with the defaults. Duplicate widths, mixed positive units and expressions such as `var(...)` stop generation and leave the previous files intact.

## Component behavior

- `Stack` direction and spacing, `ButtonGroup` and `ToggleButtonGroup` spacing, and `Skeleton` width and height accept responsive values.
- `Container` uses the active keys for `maxWidth` and positive widths for `fixed`. Set `--breakpoint-lg: initial` to remove the default cap. Removing `sm` keeps the default 16px side padding. Use `--breakpoint-*: initial` before defining a replacement set.
- `ModalDialog` suggests keys for `minWidth` and `maxWidth`. Numbers mean pixels. Arbitrary CSS strings such as `60ch` remain valid, so TypeScript cannot catch misspelled keys here.

### Nested grids

[Grid](/docs/components/grid/) supports responsive `columns`, `direction`, `size`, `offset`, `spacing`, `rowSpacing` and `columnSpacing`. A directly nested container inherits columns and gaps until its first override for each prop.

```tsx
import { Grid } from "tailwind-joy";

export function Reports() {
  return (
    <Grid container columns={{ xs: 8, lg: 16 }} spacing={2}>
      <Grid
        container
        size={8}
        columns={{ md: 10 }}
        slotProps={{
          root: ({ columns }) => ({ title: JSON.stringify(columns) }),
        }}
      >
        <Grid size={4}>PDF</Grid>
        <Grid size="grow">CSV</Grid>
      </Grid>
    </Grid>
  );
}
```

The inner grid starts with 8 columns and keeps 10 from `md` onward. At `lg` it occupies 8 of the parent's 16 columns. Its `slotProps.root` callback and a replacement root's `ownerState` receive the same merged values, including on the server.

## Choose where to style

Style inner elements with [slotProps](/docs/getting-started/slots/) and shared colors with [CSS variables](/docs/getting-started/theming/). Replace `sx` and generic system spacing props such as `p={2}` with utilities such as `className="p-[16px]"`.
