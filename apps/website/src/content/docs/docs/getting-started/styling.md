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

The [Stack](/docs/components/stack/) above uses a 16px gap and changes to a row at 900px. A numeric spacing unit is 8px. [Grid](/docs/components/grid/) also accepts responsive values for size and spacing.

| Key | Minimum width |
| --- | ------------- |
| xs  | 0px           |
| sm  | 600px         |
| md  | 900px         |
| lg  | 1200px        |
| xl  | 1536px        |

These keys apply to component props. Tailwind variants such as `md:` use your app’s breakpoints. Use `min-[900px]:` when you need the exact same threshold.

## Choose where to style

Style inner elements with [slotProps](/docs/getting-started/slots/) and shared colors with [CSS variables](/docs/getting-started/theming/). Replace `sx` and generic system spacing props such as `p={2}` with utilities such as `className="p-[16px]"`.
