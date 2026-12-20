import type * as React from "react";
import type { OverrideProps, OverridableStringUnion } from "@mui/types";
import type { PopperProps } from "../internal/Popper.js";
import type { MenuActions } from "../internal/MenuActions.js";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type MenuSlot = "root";

export interface MenuSlots {
  /**
   * The component that renders the root.
   * @default 'ul'
   */
  root?: React.ElementType;
}

export type MenuSlotsAndSlotProps = CreateSlotsAndSlotProps<
  MenuSlots,
  {
    root: SlotProps<"ul", {}, MenuOwnerState>;
  }
>;

export interface MenuPropsSizeOverrides {}
export interface MenuPropsColorOverrides {}
export interface MenuPropsVariantOverrides {}

export type { MenuActions } from "../internal/MenuActions.js";

export interface MenuTypeMap<P = {}, D extends React.ElementType = "ul"> {
  props: P & {
    /**
     * A ref with imperative actions.
     * It allows to select the first or last menu item.
     */
    actions?: React.Ref<MenuActions>;
    /**
     * The color palette for this component.
     * @default 'neutral'
     */
    color?: OverridableStringUnion<ColorPaletteProp, MenuPropsColorOverrides>;
    /**
     * The component used for the root node.
     * Either a string to use a HTML element or a component.
     */
    component?: React.ElementType;
    /**
     * If `true`, the children with an implicit color prop invert their colors to match the component's variant and color.
     * @default false
     */
    invertedColors?: boolean;
    /**
     * Triggered when focus leaves the menu and the menu should close.
     */
    onClose?: () => void;
    /**
     * Function called when the items displayed in the menu change.
     */
    onItemsChange?: (items: string[]) => void;
    /**
     * Controls whether the menu is displayed.
     * @default false
     */
    open?: boolean;
    /**
     * The size of the component (affect other nested list* components because the `Menu` inherits `List`).
     * @default 'md'
     */
    size?: OverridableStringUnion<"sm" | "md" | "lg", MenuPropsSizeOverrides>;

    /**
     * The visual variant to use.
     * @default 'outlined'
     */
    variant?: OverridableStringUnion<VariantProp, MenuPropsVariantOverrides>;
  } & MenuSlotsAndSlotProps &
    Omit<PopperProps, "children" | "open" | "slots" | "slotProps" | "ref">;
  defaultComponent: D;
}

export type MenuProps<
  D extends React.ElementType = MenuTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<MenuTypeMap<P, D>, D>;

export interface MenuOwnerState extends ApplyColorInversion<MenuProps> {}
