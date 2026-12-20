import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type {
  ResponsiveStyleValue,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type StackSlot = "root";

export interface StackSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type StackSlotsAndSlotProps = CreateSlotsAndSlotProps<
  StackSlots,
  {
    root: SlotProps<"div", {}, StackOwnerState>;
  }
>;

export interface StackTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P & {
    /**
     * The content of the component.
     */
    children?: React.ReactNode;
    /**
     * Defines the `flex-direction` style property.
     * It is applied for all screen sizes.
     * @default 'column'
     */
    direction?: ResponsiveStyleValue<
      "row" | "row-reverse" | "column" | "column-reverse"
    >;
    /**
     * Defines the space between immediate children.
     * @default 0
     */
    spacing?: ResponsiveStyleValue<number | string>;
    /**
     * Add an element between each child.
     */
    divider?: React.ReactNode;
    /**
     * If `true`, the CSS flexbox `gap` is used instead of applying `margin` to children.
     * @default false
     */
    useFlexGap?: boolean;
  } & StackSlotsAndSlotProps;
  defaultComponent: D;
}

export type StackProps<
  D extends React.ElementType = StackTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<StackTypeMap<P, D>, D>;

export interface StackOwnerState extends StackProps {}
