import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type ListSubheaderSlot = "root";

export interface ListSubheaderSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type ListSubheaderSlotsAndSlotProps = CreateSlotsAndSlotProps<
  ListSubheaderSlots,
  {
    root: SlotProps<"div", {}, ListSubheaderOwnerState>;
  }
>;

export interface ListSubheaderVariantOverrides {}
export interface ListSubheaderColorOverrides {}

export interface ListSubheaderTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {
    /**
     * The color palette for this component.
     */
    color?: OverridableStringUnion<
      ColorPaletteProp,
      ListSubheaderColorOverrides
    >;
    /**
     * The content of the component.
     */
    children?: React.ReactNode;

    /**
     * If `true`, the component has sticky position (with top = 0).
     * @default false
     */
    sticky?: boolean;
    /**
     * The visual variant to use.
     */
    variant?: OverridableStringUnion<
      VariantProp,
      ListSubheaderVariantOverrides
    >;
  } & ListSubheaderSlotsAndSlotProps;
  defaultComponent: D;
}

export type ListSubheaderProps<
  D extends React.ElementType = ListSubheaderTypeMap["defaultComponent"],
  P = {
    component?: React.ElementType;
  },
> = OverrideProps<ListSubheaderTypeMap<P, D>, D>;

export interface ListSubheaderOwnerState extends ApplyColorInversion<ListSubheaderProps> {
  /**
   * @internal
   */
  instanceColor?: OverridableStringUnion<
    ColorPaletteProp,
    ListSubheaderColorOverrides
  >;
}
