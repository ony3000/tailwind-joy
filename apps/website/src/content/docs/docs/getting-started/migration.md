---
title: Migration from 0.7.0
description: Upgrade from the React 18 package to the latest version for React 19 and Tailwind CSS 4.
---

When upgrading from Tailwind Joy 0.7.0, update React and your stylesheet together. You can keep your existing component imports.

If your app imports `@mui/joy`, follow [Migration from Joy UI](/docs/getting-started/migration-from-joy-ui/).

## Dependencies

Upgrade React and React DOM to 19, then update Tailwind Joy and Tailwind CSS.

```sh
pnpm add react@19 react-dom@19 tailwind-joy@latest
pnpm add -D tailwindcss@4 @types/react@19 @types/react-dom@19
```

Follow the [installation guide](/docs/getting-started/installation/) to configure your Tailwind CSS 4 integration.

## CSS

Remove the `tjTheme` and `tjPlugin` configuration imported from `tailwind-joy/tw-extension`. Remove the safelist path from your content configuration.

**Earlier stylesheet**

```css
@import "tailwindcss";
@import "tailwind-joy/theme-extension.css";
@source "../node_modules/tailwind-joy/dist/safelist.js";
```

**Current stylesheet**

```css
@import "tailwindcss";
@import "tailwind-joy/styles.css";
```

Move shared overrides to [CSS variables](/docs/getting-started/theming/). Check the app’s own font and base styles.

## Responsive layouts

The default breakpoints follow Tailwind CSS 4. With a 16px initial browser font, `md` starts at 768px. To keep Joy UI's original thresholds, follow [the custom breakpoint setup](/docs/getting-started/styling/) for the generated CSS and `BreakpointProvider`, then use this `@theme` block in place of the example.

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

Only the keys you redeclare remain after a reset. Inserting a key shifts array positions. In particular, `Stack` uses the full breakpoint order even when you mix objects and arrays. Use named keys for both direction and spacing if they should change together.

## Modules

The package ships ES modules. Convert CommonJS calls to imports. Existing `import` statements from `tailwind-joy/components` still work.

```diff
-const { Button } = require("tailwind-joy/components");
+import { Button } from "tailwind-joy";
```

## Icons

Replace `IconAdapter` from `tailwind-joy/components` and `iconClass()` from `tailwind-joy/utils` with a decorator. Install your own icon package, for example with `pnpm add react-icons`. Internal icons are private.

**Earlier icon helper**

```tsx
import { Button } from "tailwind-joy/components";
import { iconClass } from "tailwind-joy/utils";
import { MdAdd } from "react-icons/md";

<Button startDecorator={<MdAdd className={iconClass()} />}>Add</Button>;
```

**Current decorator**

```tsx
import { Button } from "tailwind-joy";
import { MdAdd } from "react-icons/md";

export function AddButton() {
  return <Button startDecorator={<MdAdd aria-hidden="true" />}>Add</Button>;
}
```

## Verify the result

Replace `sx` and generic system props with utility classes. Check component-specific props in the [API reference](/docs/apis/). Test both color schemes, label associations, keyboard focus and portalled menus before removing old settings from other apps.
