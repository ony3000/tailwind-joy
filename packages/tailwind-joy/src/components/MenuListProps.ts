import type * as React from "react";
import type { OverrideProps, OverridableStringUnion } from "@mui/types";
import type { MenuActions as BaseMenuActions } from "../internal/MenuActions.js";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type MenuListSlot = "root";

export interface MenuListSlots {
  /**
   * The component that renders the root.
   * @default 'ul'
   */
  root?: React.ElementType;
}

export type MenuListSlotsAndSlotProps = CreateSlotsAndSlotProps<
  MenuListSlots,
  {
    root: SlotProps<"ul", {}, MenuListOwnerState>;
  }
>;

export interface MenuListPropsSizeOverrides {}
export interface MenuListPropsColorOverrides {}
export interface MenuListPropsVariantOverrides {}

export interface MenuListTypeMap<P = {}, D extends React.ElementType = "ul"> {
  props: P & {
    /**
     * A ref with imperative actions.
     * It allows to select the first or last menu item.
     */
    actions?: React.Ref<BaseMenuActions>;
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<
      ColorPaletteProp,
      MenuListPropsColorOverrides
    >;
    /**
     * Function called when the items displayed in the menu change.
     */
    onItemsChange?: (items: string[]) => void;
    /**
     * The size of the component (affect other nested list* components because the `Menu` inherits `List`).
     * @default 'md'
     */
    size?: OverridableStringUnion<
      "sm" | "md" | "lg",
      MenuListPropsSizeOverrides
    >;

    /**
     * The visual variant to use.
     * @default 'outlined'
     */
    variant?: OverridableStringUnion<
      VariantProp,
      MenuListPropsVariantOverrides
    >;
  } & MenuListSlotsAndSlotProps;
  defaultComponent: D;
}

export type MenuListProps<
  D extends React.ElementType = MenuListTypeMap["defaultComponent"],
  P = {
    component?: React.ElementType;
  },
> = OverrideProps<MenuListTypeMap<P, D>, D>;

export interface MenuListOwnerState extends ApplyColorInversion<MenuListProps> {}
