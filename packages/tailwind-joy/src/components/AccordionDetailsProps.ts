import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type AccordionDetailsSlot = "root" | "content";

export interface AccordionDetailsSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
  /**
   * The component that renders the content.
   * @default 'div'
   */
  content?: React.ElementType;
}

export type AccordionDetailsSlotsAndSlotProps = CreateSlotsAndSlotProps<
  AccordionDetailsSlots,
  {
    root: SlotProps<"div", {}, AccordionDetailsOwnerState>;
    content: SlotProps<"div", {}, AccordionDetailsOwnerState>;
  }
>;

export interface AccordionDetailsPropsVariantOverrides {}
export interface AccordionDetailsPropsColorOverrides {}

export interface AccordionDetailsTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<
      ColorPaletteProp,
      AccordionDetailsPropsColorOverrides
    >;
    /**
     * The visual variant to use.
     * @default 'plain'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      AccordionDetailsPropsVariantOverrides
    >;
  } & AccordionDetailsSlotsAndSlotProps;
  defaultComponent: D;
}

export type AccordionDetailsProps<
  D extends React.ElementType = AccordionDetailsTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<AccordionDetailsTypeMap<P, D>, D>;

export interface AccordionDetailsOwnerState extends ApplyColorInversion<AccordionDetailsProps> {
  /**
   * The expanded state of the accordion.
   */
  expanded: boolean;
}
