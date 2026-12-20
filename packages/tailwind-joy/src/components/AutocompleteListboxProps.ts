import type * as React from "react";
import type { OverrideProps, OverridableStringUnion } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type AutocompleteListboxSlot = "root";

export interface AutocompleteListboxSlots {
  /**
   * The component that renders the root.
   * @default 'ul'
   */
  root?: React.ElementType;
}

export type AutocompleteListboxSlotsAndSlotProps = CreateSlotsAndSlotProps<
  AutocompleteListboxSlots,
  {
    root: SlotProps<"ul", {}, AutocompleteListboxOwnerState>;
  }
>;

export interface AutocompleteListboxPropsSizeOverrides {}
export interface AutocompleteListboxPropsColorOverrides {}
export interface AutocompleteListboxPropsVariantOverrides {}

export interface AutocompleteListboxTypeMap<
  P = {},
  D extends React.ElementType = "ul",
> {
  props: P & {
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<
      ColorPaletteProp,
      AutocompleteListboxPropsColorOverrides
    >;
    /**
     * The visual variant to use.
     * @default 'outlined'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      AutocompleteListboxPropsVariantOverrides
    >;
    /**
     * The size of the component (affect other nested list* components).
     * @default 'md'
     */
    size?: OverridableStringUnion<
      "sm" | "md" | "lg",
      AutocompleteListboxPropsSizeOverrides
    >;
  } & AutocompleteListboxSlotsAndSlotProps;
  defaultComponent: D;
}

export type AutocompleteListboxProps<
  D extends React.ElementType = AutocompleteListboxTypeMap["defaultComponent"],
  P = {
    component?: React.ElementType;
  },
> = OverrideProps<AutocompleteListboxTypeMap<P, D>, D>;

export interface AutocompleteListboxOwnerState extends ApplyColorInversion<AutocompleteListboxProps> {}
