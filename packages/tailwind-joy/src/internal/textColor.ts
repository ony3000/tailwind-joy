// Joy accepts a palette path such as "neutral.500" or an ordinary CSS color.
export function textColorStyle(color?: string) {
  if (!color) return undefined;
  const value = /^(?:[a-zA-Z]+\.[a-zA-Z0-9]+|divider|focusVisible)$/.test(color)
    ? `var(--joy-palette-${color.replace(".", "-")})`
    : color;
  return { "--tj-textColor": value };
}
