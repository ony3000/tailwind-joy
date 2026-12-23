"use client";
import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
} from "react";
import type { OverridableComponent } from "@mui/types";
import type { GridProps, GridTypeMap } from "./GridProps.js";
import type { ResponsiveStyleValue } from "../internal/types.js";
import {
  atBreakpoint,
  useBreakpoints,
  type BreakpointOrder,
  responsive,
  spacing as space,
} from "../internal/responsive.js";
import useSlot from "../internal/useSlot.js";

type GridLayout = Pick<GridProps, "columns" | "rowSpacing" | "columnSpacing">;
const ParentGrid = createContext<GridLayout>({});

// A nested grid inherits each parent breakpoint until its first override.
function inherit<T extends string | number>(
  breakpoints: BreakpointOrder,
  input: ResponsiveStyleValue<T> | undefined,
  parent: ResponsiveStyleValue<T> | undefined,
  defaultValue: T,
): ResponsiveStyleValue<T> {
  if (input == null) return parent ?? defaultValue;
  if (parent == null || typeof input !== "object") return input;
  let overridden = false;
  return breakpoints.map((key, index) => {
    const value = atBreakpoint(input, key, index);
    if (value != null) overridden = true;
    return (overridden ? value : atBreakpoint(parent, key, index)) ?? null;
  });
}

const Grid = forwardRef(function GridRoot(props: GridProps, ref) {
  const {
    children,
    container = false,
    columns: columnsProp,
    spacing,
    rowSpacing: rows = spacing,
    columnSpacing: cols = spacing,
    direction = "row",
    wrap = "wrap",
    size,
    offset,
    unstable_level: level = 0,
    ...other
  } = props;

  // Items use their parent's column count and spacing. Directly nested
  // containers inherit the gap until they set their own spacing.
  const breakpoints = useBreakpoints();
  const parent = useContext(ParentGrid);
  const inherited = level ? parent : {};
  const columns = inherit(breakpoints, columnsProp, inherited.columns, 12);
  const rowSpacing = inherit(breakpoints, rows, inherited.rowSpacing, 0);
  const columnSpacing = inherit(breakpoints, cols, inherited.columnSpacing, 0);
  const sized = size != null && size !== false;
  // Joy's "auto" sets flex-shrink to zero. Later sizes only update
  // flex-grow and flex-basis, leaving the previous shrink value intact.
  let shrink = 1;
  let maxWidth = "none";
  let width = "auto";
  const layout = {
    ...((sized || offset != null) && {
      ...responsive<number | "initial">(
        breakpoints,
        "parentColumns",
        parent.columns,
        "initial",
      ),
      ...responsive(
        breakpoints,
        "parentColumnGap",
        parent.columnSpacing,
        "initial",
        space,
      ),
    }),
    ...(sized && {
      ...responsive(breakpoints, "gridSize", size, false, (v) => {
        if (typeof v === "number")
          width = `calc(100% * ${v} / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - ${v}) * var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns))`;
        if (v === "auto") width = "auto";
        return width;
      }),
      ...responsive(breakpoints, "gridFlex", size, false, (v) => {
        if (v === "auto") shrink = 0;
        return v === "grow" ? `1 ${shrink} 0px` : `0 ${shrink} auto`;
      }),
      ...responsive(breakpoints, "gridMax", size, false, (v) => {
        if (v === "auto") maxWidth = "none";
        if (v === "grow") maxWidth = "100%";
        return maxWidth;
      }),
    }),
    ...(offset != null &&
      responsive(breakpoints, "gridOffset", offset, 0, (v) =>
        v === "auto"
          ? "auto"
          : v === 0
            ? "0px"
            : `calc((100% + var(--Grid-parent-columnSpacing)) * ${v} / var(--Grid-parent-columns))`,
      )),
    ...(container && {
      ...responsive(breakpoints, "gridDirection", direction, "row"),
      ...responsive(breakpoints, "gridColumns", columns, 12),
      ...responsive(breakpoints, "gridRows", rowSpacing, "initial", space),
      ...responsive(breakpoints, "gridCols", columnSpacing, "initial", space),
      "--tj-gridWrap": wrap,
    }),
  };
  const [Root, rootProps] = useSlot("root", {
    ref,
    elementType: "div",
    className: [
      "tj-Grid-root",
      container && "tj-container",
      sized && "tj-sized",
      offset != null && "tj-offset",
    ],
    externalForwardedProps: other,
    ownerState: {
      ...props,
      container,
      direction,
      wrap,
      columns,
      rowSpacing,
      columnSpacing,
    },
    additionalProps: { style: layout },
  });
  return (
    <Root {...rootProps}>
      {container ? (
        <ParentGrid.Provider value={{ columns, rowSpacing, columnSpacing }}>
          {Children.map(children, (child) => {
            if (
              !isValidElement<GridProps>(child) ||
              child.type !== Grid ||
              !child.props.container
            )
              return child;
            return cloneElement(child, {
              unstable_level: child.props.unstable_level ?? level + 1,
            });
          })}
        </ParentGrid.Provider>
      ) : (
        children
      )}
    </Root>
  );
}) as OverridableComponent<GridTypeMap>;

export default Grid;
