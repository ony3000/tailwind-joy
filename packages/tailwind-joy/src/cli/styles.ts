export interface Screen {
  name: string | null;
  width: string;
}

// Each responsive declaration reads the static value or its current slot.
// Only numeric indices are interpolated into CSS identifiers.
const declarations = {
  ".tj-Stack-root": {
    "flex-direction": "stackDirection",
    "--tj-stackGap": "stackSpace",
    "--tj-itemMargin": "stackMargin",
  },
  ".tj-Grid-root": {
    "--Grid-parent-columns": "parentColumns",
    "--Grid-parent-columnSpacing": "parentColumnGap",
  },
  ".tj-Grid-root.tj-container": {
    "flex-direction": "gridDirection",
    "--Grid-columns": "gridColumns",
    "--Grid-rowSpacing": "gridRows",
    "--Grid-columnSpacing": "gridCols",
  },
  ".tj-Grid-root.tj-sized": {
    width: "gridSize",
    flex: "gridFlex",
    "max-width": "gridMax",
  },
  ".tj-Grid-root.tj-offset": { "margin-left": "gridOffset" },
  ".tj-group": { "--ButtonGroup-connected": "connected", gap: "groupGap" },
  ".tj-Skeleton-root.tj-width": { width: "skeletonW" },
  ".tj-Skeleton-root.tj-height": { height: "skeletonH" },
};

function atWidth(width: string, index: number, rules: string) {
  return index === 0 ? rules : `@media (min-width: ${width}) {\n${rules}\n}`;
}

export function responsiveCss(screens: Screen[]) {
  const widths: string[] = [];
  const rules: string[] = [];
  const limits: string[] = [];
  for (const [index, { name, width }] of screens.entries()) {
    widths.push(`--tj-breakpoint-${index}: ${width};`);
    const slot = Object.entries(declarations).map(([selector, props]) => {
      const values = Object.entries(props).map(
        ([property, key]) =>
          `${property}: var(--tj-${key}, var(--tj-${key}-${index}));`,
      );
      return `${selector} { ${values.join(" ")} }`;
    });
    if (name === "sm") {
      slot.push(
        ".tj-Container-root.tj-gutters { padding-inline: calc(var(--joy-spacing) * 3); }",
      );
    }
    if (index > 0) {
      slot.push(`.tj-Container-root.tj-fixed { max-width: ${width}; }`);
    }
    rules.push(atWidth(width, index, slot.join("\n")));
    if (name != null) {
      const limit = name === "xs" ? `max(444px, ${width})` : width;
      limits.push(
        atWidth(
          width,
          index,
          `.tj-Container-root.tj-max-${index} { max-width: ${limit}; }`,
        ),
      );
    }
  }
  // Explicit maxWidth must cap fixed containers even at wider breakpoints.
  return [
    "@layer components {",
    `.tj-ModalDialog-root { ${widths.join(" ")} }`,
    ...rules,
    ...limits,
    "}",
    "",
  ].join("\n");
}
