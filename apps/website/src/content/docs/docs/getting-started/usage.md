---
title: Basic usage
description: Import components, type props, handle events and choose the right HTML element.
---

## Props and state

Use `value` with `onChange` when your app owns the current value. For an initial value only, use `defaultValue`. Checkboxes and switches use `checked` or `defaultChecked`. Keep a field controlled or uncontrolled for its entire lifetime.

```tsx
import { useState } from "react";
import { Button, Input, type ButtonProps } from "tailwind-joy";

const save = { size: "sm", variant: "solid" } satisfies ButtonProps;

export function Profile() {
  const [name, setName] = useState("");
  return (
    <form className="flex gap-2">
      <Input
        value={name}
        name="displayName"
        onChange={(event) => setName(event.target.value)}
        slotProps={{ input: { "aria-label": "Display name" } }}
      />
      <Button {...save} type="submit" disabled={!name.trim()}>
        Save
      </Button>
    </form>
  );
}
```

Handlers differ between controls. An [Input](/docs/apis/input/#onChange) supplies the native field event. A [Select](/docs/apis/select/#onChange) supplies the selected value as its second argument.

## HTML

Pass ordinary HTML attributes, `data-*` attributes, ARIA names and event handlers to the relevant element. For a composite control, inspect its slots. The input in the example receives its name through `slotProps.input` because the root is a `div`.

Use `component` where supported to change semantics. The following example also shows the equivalent `tailwind-joy/components` import path.

```tsx
import { Button, type ButtonProps } from "tailwind-joy/components";

const docs = {
  component: "a",
  href: "/docs/getting-started/overview/",
  target: "_blank",
  rel: "noreferrer",
} satisfies ButtonProps<"a">;

export function DocsLink() {
  return <Button {...docs}>Docs</Button>;
}
```

Use `type="button"` for non-submit actions in a form. Use a real anchor for navigation. A custom component must forward the attributes and ref it receives.

## Refs and composition

A ref generally points to the root. For [Select](/docs/apis/select/#action), use `action.current?.focusVisible()` to focus its button. For an [Input](/docs/apis/input/), pass a field ref in `slotProps.input.ref`.

Keep related components in the same React tree. [Tabs](/docs/components/tabs/) and [Menu](/docs/components/menu/) share state with their children through context. In Astro, hydrate the entire example as one React island.
