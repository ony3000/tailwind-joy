---
title: Migration from Joy UI
description: Move a React app from @mui/joy to Tailwind Joy all at once or in stages. Convert styles, preserve form behavior and check breakpoints.
---

Start here if your app imports `@mui/joy`. If it already uses Tailwind Joy 0.7.0, follow [Migration from 0.7.0](/docs/getting-started/migration/).

This guide uses [Joy UI 5.0.0-beta.49](https://github.com/mui/material-ui/tree/f26f8aa4381493c58d296e5ce997343b064985a7/packages/mui-joy) as its reference. Keep your state and event handlers where the [component APIs](/docs/apis/) match. Try the changes on one screen, then [migrate all at once](#migrate-all-at-once) or [migrate in stages](#migrate-in-stages).

## Prepare the app

Use React 19 and React DOM 19. Follow [Installation](/docs/getting-started/installation/) to configure Tailwind CSS 4, then install Tailwind Joy. Keep Joy UI installed while any part of your app still uses it.

```sh
pnpm add tailwind-joy
```

Import this stylesheet once from your app entry point. If you already import Tailwind CSS, add only the second line.

```css title="src/index.css"
@import "tailwindcss";
@import "tailwind-joy/styles.css";
```

Tailwind's Preflight affects the whole document. Check existing forms, headings and lists as soon as you load the CSS. Keep the app's font setup.

## Change imports and styles

Import components and prop types by name, including components you previously imported from individual files. The `tailwind-joy` and `tailwind-joy/components` entry points expose the same API.

```diff
-import Button, { type ButtonProps } from "@mui/joy/Button";
-import { Checkbox } from "@mui/joy";
+import { Button, Checkbox, type ButtonProps } from "tailwind-joy";
```

Keep component props such as `variant`, `color` and `size`. Replace `sx` and MUI System props such as `p` and `mt` with utilities on `className`. With Joy's default spacing, `p: 2` means 16px. Tailwind's `p-2` uses a different scale.

```diff
 <Checkbox
   label="Weekly summary"
-  sx={{ p: 2 }}
-  slotProps={{ label: { sx: { fontWeight: 700 } } }}
+  className="p-[16px]"
+  slotProps={{ label: { className: "font-bold" } }}
 />
```

Use [slotProps](/docs/getting-started/slots/) for inner elements. A callback can read the current state. In this controlled example, selecting the checkbox makes its label bold.

```tsx title="src/WeeklySummary.tsx"
import { useState } from "react";
import { Checkbox } from "tailwind-joy";

export default function WeeklySummary() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Checkbox
      label="Weekly summary"
      checked={enabled}
      onChange={(event) => setEnabled(event.target.checked)}
      className="p-[16px]"
      slotProps={{
        label: ({ checked }) => ({
          className: checked ? "font-bold" : "font-normal",
        }),
      }}
    />
  );
}
```

### Replace shared styles

- For a `styled("div")({ display: "flex", gap: 16 })` wrapper, use `<div className="flex gap-[16px]">`. Put reusable variants in an app component.
- Replace selectors based on Joy's generated classes or `buttonClasses` with `slotProps` on the [documented slots](/docs/apis/button/#slot-list). If you replace a slot through `slots`, supply its styles too.
- Keep your decorator icons in the app. Tailwind Joy's built-in icons are private.

## Move theme and layout settings

- **Theme.** Map values from `extendTheme` to [CSS variables](/docs/getting-started/theming/) after the imports. For example, use `:root { --joy-radius-sm: 4px; }` for small radii. Replace `useTheme()` lookups in styles with `var(--joy-radius-sm)` or the corresponding token. Check any custom variable prefix. Move `defaultProps` and `styleOverrides` to shared wrappers or classes.
- **Color scheme.** Let the app own the saved preference and initial mode when retiring `CssVarsProvider` and `useColorScheme`. Set `data-joy-color-scheme="dark"` or the `dark` class on `<html>` so portalled menus and dialogs also receive it.
- **Global styles.** Move rules from `CssBaseline` and `GlobalStyles` into the app stylesheet. Scope rules from `ScopedCssBaseline` to a wrapper. Preflight is global, so check the rest of the page too.

## Check responsive props

With `direction={{ xs: "column", md: "row" }}`, [Stack](/docs/components/stack/) switches to a row at 900px in Joy UI. In Tailwind Joy, `md` starts at 48rem, or 768px with a 16px initial browser font. Between those widths, check [responsive props](/docs/getting-started/styling/#component-behavior) such as `Grid` sizes and the width limits on `Container` and `ModalDialog`.

To keep Joy's thresholds, use the following `@theme` block in the [custom breakpoint setup](/docs/getting-started/styling/#custom-breakpoints). Replace the `tailwind-joy/styles.css` import with `./generated/tailwind-joy.css`, run the sync command and wrap each React root in the generated `BreakpointProvider`.

```css
@theme {
  --breakpoint-*: initial;
  --breakpoint-xs: 0px;
  --breakpoint-sm: 600px;
  --breakpoint-md: 900px;
  --breakpoint-lg: 1200px;
  --breakpoint-xl: 1536px;
}
```

This reset also changes Tailwind utility breakpoints and removes `2xl`. Check any `2xl:` classes first. If you keep the defaults, no CLI or Provider is needed.

`Stack` reads arrays in the full breakpoint order even when another prop names only two keys. With the defaults, the second spacing value applies at `sm`. To change both direction and spacing at `lg`, name the keys in both props.

```diff
 <Stack
   direction={{ xs: "column", lg: "row" }}
-  spacing={[1, 2]}
+  spacing={{ xs: 1, lg: 2 }}
 >
   {children}
 </Stack>
```

## Replace the retired TextField

For older screens that still use `TextField`, import the four components below from `tailwind-joy`. [FormControl](/docs/components/form-control/) connects the label and helper text to the input.

```diff
-<TextField label="Email" type="email" helperText="Use your work address." />
+<FormControl>
+  <FormLabel>Email</FormLabel>
+  <Input type="email" />
+  <FormHelperText>Use your work address.</FormHelperText>
+</FormControl>
```

For an invalid field, set `error` on both `FormControl` and `Input` or `Textarea` for group styling and the field's `aria-invalid` state. See [accessible forms](/docs/getting-started/accessibility/).

## Migrate all at once

1. Find `@mui/joy` imports in screens, shared wrappers, re-exports and tests. Convert them together, including theme hooks and class selectors.
2. Replace Joy's theme provider and global styles once the app owns the theme. Check the initial paint and reload with a saved dark preference.
3. Remove `@mui/joy` when no imports remain. Remove Emotion packages only if no other component library or app code uses them.

**Before shipping**

- Type-check and build the app after removing unused dependencies.
- Tab through forms, submit values and verify errors.
- Open a menu and a dialog in both modes. Close them with Escape and check that focus and scrolling return.
- Resize across each changed breakpoint and compare the layout with the original screen.

## Migrate in stages

Start with an independent screen. The two libraries have separate React contexts, so migrate a whole control at a time. Move `FormControl`, its label, [Select](/docs/apis/select/#onChange) and every `Option` together. The selection still comes from the second argument of `onChange`.

```tsx title="src/Delivery.tsx"
import { useState } from "react";
import { FormControl, FormLabel, Option, Select } from "tailwind-joy";

export default function Delivery() {
  const [time, setTime] = useState<string | null>("morning");

  return (
    <FormControl>
      <FormLabel>Delivery time</FormLabel>
      <Select<string>
        name="delivery"
        value={time}
        onChange={(_, next) => setTime(next)}
      >
        <Option value="morning">Morning</Option>
        <Option value="evening">Evening</Option>
      </Select>
    </FormControl>
  );
}
```

Apply the same rule to a `Dropdown` and its menu, or `Tabs` and its panels. Move dialogs that open on top of one another together because each library manages focus and scroll locking independently.

Both libraries use `--joy-*` variables and `data-joy-color-scheme` by default. While Joy screens still need their provider, let it manage the color scheme for both libraries. Check for conflicting global styles before and after removing it.

**After migrating each screen**

- Compare the old and new screens at narrow and wide widths in both modes.
- Use the keyboard to select Evening. Check that the form submits `delivery=evening`.
- Verify popup colors, Escape, focus return and scrolling on screens using each library.
- Check remaining imports before removing dependencies. After the last screen, follow the [whole-app cleanup checks](#migrate-all-at-once).
