---
title: Theming and dark mode
description: Customize CSS variables, choose your app font and apply the same dark theme to popups.
---

## CSS variables

Set CSS variables after both imports. Start with the semantic token for the state you want to change. These overrides affect solid primary components and small radii.

```css
@import "tailwindcss";
@import "tailwind-joy/styles.css";

:root {
  --joy-palette-primary-solidBg: #6542ca;
  --joy-palette-primary-solidHoverBg: #5234a8;
  --joy-radius-sm: 4px;
}

:root[data-joy-color-scheme="dark"] {
  --joy-palette-primary-solidBg: #5e42bc;
}
```

Scope variables to a wrapper for a local treatment. Check hover, active, disabled and keyboard focus states in both themes. The app chooses the font and loads any font files.

## Dark mode

Light mode is the default. On the client, set `data-joy-color-scheme` on `<html>`. An app that already uses the `dark` class can toggle that class on the same element instead. Keep one source of truth.

```ts
export function setDarkMode(enabled: boolean) {
  document.documentElement.dataset.joyColorScheme = enabled ? "dark" : "light";
}
```

Apply a saved choice before the first paint to avoid a flash. For SSR, render the initial attribute on the server if you know the preference.

## Portals

A [Select](/docs/components/select/) list or [Modal](/docs/components/modal/) can render under `body`. Styles on a local wrapper will not reach that portal. Put shared variables and the scheme on `html` and reopen the popup to verify text, background and focus contrast.
