import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type CardSlot = "root";

export interface CardSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type CardSlotsAndSlotProps = CreateSlotsAndSlotProps<
  CardSlots,
  {
    root: SlotProps<"div", {}, CardOwnerState>;
  }
>;

export interface CardPropsColorOverrides {}
export interface CardPropsVariantOverrides {}
export interface CardPropsSizeOverrides {}

export interface CardTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<ColorPaletteProp, CardPropsColorOverrides>;
    /**
     * If `true`, the children with an implicit color prop invert their colors to match the component's variant and color.
     * @default false
     */
    invertedColors?: boolean;
    /**
     * The component orientation.
     * @default 'vertical'
     */
    orientation?: "horizontal" | "vertical";
    /**
     * The size of the component.
     * It accepts theme values between 'sm' and 'lg'.
     * @default 'md'
     */
    size?: OverridableStringUnion<"sm" | "md" | "lg", CardPropsSizeOverrides>;

    /**
     * The visual variant to use.
     * @default 'outlined'
     */
    variant?: OverridableStringUnion<VariantProp, CardPropsVariantOverrides>;
  } & CardSlotsAndSlotProps;
  defaultComponent: D;
}

export type CardProps<
  D extends React.ElementType = CardTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<CardTypeMap<P, D>, D>;

export interface CardOwnerState extends ApplyColorInversion<CardProps> {}
