import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type AccordionGroupSlot = "root";

export interface AccordionGroupSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type AccordionGroupSlotsAndSlotProps = CreateSlotsAndSlotProps<
  AccordionGroupSlots,
  {
    root: SlotProps<"div", {}, AccordionGroupOwnerState>;
  }
>;

export interface AccordionGroupPropsSizeOverrides {}
export interface AccordionGroupPropsVariantOverrides {}
export interface AccordionGroupPropsColorOverrides {}

export interface AccordionGroupTypeMap<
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
      AccordionGroupPropsColorOverrides
    >;
    /**
     * If `true`, the divider between accordions will be hidden.
     * @default false
     */
    disableDivider?: boolean;
    /**
     * The size of the component (affect other nested list* components).
     * @default 'md'
     */
    size?: OverridableStringUnion<
      "sm" | "md" | "lg",
      AccordionGroupPropsSizeOverrides
    >;
    /**
     * The CSS transition for the Accordion details.
     * @default '0.2s ease'
     */
    transition?: string | { initial: string; expanded: string };
    /**
     * The visual variant to use.
     * @default 'plain'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      AccordionGroupPropsVariantOverrides
    >;
  } & AccordionGroupSlotsAndSlotProps;
  defaultComponent: D;
}

export type AccordionGroupProps<
  D extends React.ElementType = AccordionGroupTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<AccordionGroupTypeMap<P, D>, D>;

export interface AccordionGroupOwnerState extends ApplyColorInversion<AccordionGroupProps> {}
