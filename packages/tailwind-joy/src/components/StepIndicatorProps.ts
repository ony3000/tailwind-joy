import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type StepIndicatorSlot = "root";

export interface StepIndicatorSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type StepIndicatorSlotsAndSlotProps = CreateSlotsAndSlotProps<
  StepIndicatorSlots,
  {
    root: SlotProps<"div", {}, StepIndicatorOwnerState>;
  }
>;

export interface StepIndicatorPropsColorOverrides {}
export interface StepIndicatorPropsVariantOverrides {}

export interface StepIndicatorTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<
      ColorPaletteProp,
      StepIndicatorPropsColorOverrides
    >;
    /**
     * Content of the component.
     */
    children?: React.ReactNode;

    /**
     * The visual variant to use.
     * @default 'soft'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      StepIndicatorPropsVariantOverrides
    >;
  } & StepIndicatorSlotsAndSlotProps;
  defaultComponent: D;
}

export type StepIndicatorProps<
  D extends React.ElementType = StepIndicatorTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<StepIndicatorTypeMap<P, D>, D>;

export interface StepIndicatorOwnerState extends ApplyColorInversion<StepIndicatorProps> {}
