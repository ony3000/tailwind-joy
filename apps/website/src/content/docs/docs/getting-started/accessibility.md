---
title: Accessibility
description: Label controls, announce errors and verify keyboard navigation and focus restoration.
---

## Name each control

Give each field a visible label. A placeholder disappears when the user types. Use `aria-label` on an [IconButton](/docs/apis/icon-button/) and hide decorative SVGs with `aria-hidden="true"`. Give the two thumbs of a [range slider](/docs/apis/slider/#getAriaLabel) distinct names.

## Connect hints and errors

Use one field per [FormControl](/docs/components/form-control/). Clicking the label focuses the field. The helper text describes it. Use `error` on the group for styling and on [Input](/docs/apis/input/) or [Textarea](/docs/apis/textarea/) for `aria-invalid`.

```tsx
import { FormControl, FormHelperText, FormLabel, Input } from "tailwind-joy";

export function Email({ invalid }: { invalid: boolean }) {
  return (
    <FormControl required error={invalid}>
      <FormLabel>Email</FormLabel>
      <Input type="email" name="email" required error={invalid} />
      <FormHelperText>
        {invalid ? "Enter a valid email address." : "For receipts only."}
      </FormHelperText>
    </FormControl>
  );
}
```

## Test without a mouse

1. Use Tab and Shift+Tab. Check for a visible focus ring and a logical order in both themes.
2. Open a [Select](/docs/components/select/), move with the arrow keys and confirm with Enter. Disabled options should be skipped.
3. Open a [Modal](/docs/components/modal/), verify that focus stays inside and press Escape. Focus should return to the trigger.
4. Use a screen reader to check the field name, error description, selected options and toggle states. Include text or an icon as well as color to communicate status.
