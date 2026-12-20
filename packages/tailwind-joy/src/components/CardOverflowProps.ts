import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type CardOverflowSlot = "root";

export interface CardOverflowSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type CardOverflowSlotsAndSlotProps = CreateSlotsAndSlotProps<
  CardOverflowSlots,
  {
    root: SlotProps<"div", {}, CardOverflowOwnerState>;
  }
>;

export interface CardOverflowPropsColorOverrides {}
export interface CardOverflowPropsVariantOverrides {}

export interface CardOverflowTypeMap<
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
      CardOverflowPropsColorOverrides
    >;
    /**
     * Content of the component.
     */
    children?: React.ReactNode;

    /**
     * The visual variant to use.
     * @default 'plain'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      CardOverflowPropsVariantOverrides
    >;
  } & CardOverflowSlotsAndSlotProps;
  defaultComponent: D;
}

export type CardOverflowProps<
  D extends React.ElementType = CardOverflowTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<CardOverflowTypeMap<P, D>, D>;

export interface CardOverflowOwnerState extends ApplyColorInversion<CardOverflowProps> {}
