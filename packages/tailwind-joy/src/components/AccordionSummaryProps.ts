import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type AccordionSummarySlot = "root" | "button" | "indicator";

export interface AccordionSummarySlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
  /**
   * The component that renders the button.
   * @default 'button'
   */
  button?: React.ElementType;
  /**
   * The component that renders the indicator.
   * @default 'span'
   */
  indicator?: React.ElementType;
}

export type AccordionSummarySlotsAndSlotProps = CreateSlotsAndSlotProps<
  AccordionSummarySlots,
  {
    root: SlotProps<"div", {}, AccordionSummaryOwnerState>;
    button: SlotProps<"button", {}, AccordionSummaryOwnerState>;
    indicator: SlotProps<"span", {}, AccordionSummaryOwnerState>;
  }
>;

export interface AccordionSummaryPropsVariantOverrides {}

export interface AccordionSummaryPropsColorOverrides {}

export interface AccordionSummaryTypeMap<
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
      AccordionSummaryPropsColorOverrides
    >;
    /**
     * The indicator element to display.
     * @default <KeyboardArrowDown />
     */
    indicator?: React.ReactNode;
    /**
     * The visual variant to use.
     * @default 'plain'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      AccordionSummaryPropsVariantOverrides
    >;
  } & AccordionSummarySlotsAndSlotProps;
  defaultComponent: D;
}

export type AccordionSummaryProps<
  D extends React.ElementType = AccordionSummaryTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<AccordionSummaryTypeMap<P, D>, D>;

export interface AccordionSummaryOwnerState extends ApplyColorInversion<AccordionSummaryProps> {
  /**
   * If `true`, the accordion is disabled.
   */
  disabled: boolean;
  /**
   * The expanded state of the accordion.
   */
  expanded: boolean;
}
