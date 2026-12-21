---
title: Slots
description: Target internal elements with slotProps, read owner state and replace slot elements.
---

A slot is a named part of a component. Check the **Slots** section of its API page for the available names and default elements. For example, [Checkbox](/docs/apis/checkbox/#slot-list) exposes root, checkbox, action, input and label.

## Pass props to an element

Use an object for static props or a callback when styles depend on the component’s owner state. This label becomes bold when checked.

```tsx
import { Checkbox, type CheckboxProps } from "tailwind-joy";

const options: CheckboxProps = {
  label: "Send updates",
  slotProps: {
    input: { "aria-describedby": "frequency" },
    label: ({ checked }) => ({
      className: checked ? "font-bold" : "font-normal",
    }),
  },
};

export function Updates() {
  return (
    <div>
      <Checkbox {...options} />
      <p id="frequency">At most once a week.</p>
    </div>
  );
}
```

## Change the element

- Use `component="section"` on a [Sheet](/docs/apis/sheet/) to change the root tag while retaining the default styles.
- Use `slotProps={{ startDecorator: { component: "strong" } }}` on a Button to change only the decorator’s tag.
- Use `slots` to replace a slot and supply your own styling. The slot’s default classes are omitted.

```tsx
import { Button } from "tailwind-joy";

export function Add() {
  return (
    <Button
      startDecorator="+"
      slots={{ startDecorator: "span" }}
      slotProps={{
        startDecorator: { "aria-hidden": true, className: "me-2 text-lg" },
      }}
    >
      Add
    </Button>
  );
}
```

When supplying a React component, forward the received ref, handlers, className, style and ARIA attributes. Consume `ownerState` inside the component before spreading props onto a DOM element. Keep interactive native elements keyboard accessible.
