import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type SheetSlot = "root";

export interface SheetSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type SheetSlotsAndSlotProps = CreateSlotsAndSlotProps<
  SheetSlots,
  {
    root: SlotProps<"div", {}, SheetOwnerState>;
  }
>;

export interface SheetPropsColorOverrides {}
export interface SheetPropsVariantOverrides {}

export interface SheetTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P & {
    /**
     * The content of the component.
     */
    children?: React.ReactNode;
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<ColorPaletteProp, SheetPropsColorOverrides>;
    /**
     * If `true`, the children with an implicit color prop invert their colors to match the component's variant and color.
     * @default false
     */
    invertedColors?: boolean;

    /**
     * The visual variant to use.
     * @default 'plain'
     */
    variant?: OverridableStringUnion<VariantProp, SheetPropsVariantOverrides>;
  } & SheetSlotsAndSlotProps;
  defaultComponent: D;
}

export type SheetProps<
  D extends React.ElementType = SheetTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<SheetTypeMap<P, D>, D>;

export interface SheetOwnerState extends ApplyColorInversion<SheetProps> {}
