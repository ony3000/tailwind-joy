import type * as React from "react";
import type { OverrideProps, OverridableStringUnion } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type AutocompleteOptionSlot = "root";

export interface AutocompleteOptionSlots {
  /**
   * The component that renders the root.
   * @default 'li'
   */
  root?: React.ElementType;
}

export type AutocompleteOptionSlotsAndSlotProps = CreateSlotsAndSlotProps<
  AutocompleteOptionSlots,
  {
    root: SlotProps<"li", {}, AutocompleteOptionOwnerState>;
  }
>;

export interface AutocompleteOptionPropsColorOverrides {}
export interface AutocompleteOptionPropsVariantOverrides {}

export interface AutocompleteOptionTypeMap<
  P = {},
  D extends React.ElementType = "li",
> {
  props: P & {
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<
      ColorPaletteProp,
      AutocompleteOptionPropsColorOverrides
    >;
    /**
     * The visual variant to use.
     * @default 'plain'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      AutocompleteOptionPropsVariantOverrides
    >;
  } & AutocompleteOptionSlotsAndSlotProps;
  defaultComponent: D;
}

export type AutocompleteOptionProps<
  D extends React.ElementType = AutocompleteOptionTypeMap["defaultComponent"],
  P = {
    component?: React.ElementType;
  },
> = OverrideProps<AutocompleteOptionTypeMap<P, D>, D>;

export interface AutocompleteOptionOwnerState extends ApplyColorInversion<AutocompleteOptionProps> {}
