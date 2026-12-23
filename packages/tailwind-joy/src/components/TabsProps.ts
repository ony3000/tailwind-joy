import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export interface TabsOwnProps {
  /**
   * The content of the component.
   */
  children?: React.ReactNode;
  /**
   * The value of the currently selected `Tab`.
   * If you don't want any selected `Tab`, you can set this prop to `null`.
   */
  value?: string | number | null;
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue?: string | number | null;
  /**
   * The component orientation (layout flow direction).
   * @default 'horizontal'
   */
  orientation?: "vertical" | "horizontal";
  /**
   * The direction of the text.
   * @default 'ltr'
   */
  direction?: "ltr" | "rtl";
  className?: string;
  /**
   * Callback invoked when new value is being set.
   */
  onChange?: (
    event: React.SyntheticEvent | null,
    value: number | string | null,
  ) => void;
  /**
   * If `true` the selected tab changes on focus. Otherwise it only
   * changes on activation.
   */
  selectionFollowsFocus?: boolean;
}

export type TabsSlot = "root";

export interface TabsSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type TabsSlotsAndSlotProps = CreateSlotsAndSlotProps<
  TabsSlots,
  {
    root: SlotProps<"div", {}, TabsOwnerState>;
  }
>;

export interface TabsPropsColorOverrides {}
export interface TabsPropsVariantOverrides {}
export interface TabsPropsSizeOverrides {}

export interface TabsTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P &
    TabsOwnProps & {
      /**
       * The color palette for this component.
       * @default 'neutral'
       */
      color?: OverridableStringUnion<ColorPaletteProp, TabsPropsColorOverrides>;
      /**
       * The size of the component.
       * @default 'md'
       */
      size?: OverridableStringUnion<"sm" | "md" | "lg", TabsPropsSizeOverrides>;

      /**
       * The visual variant to use.
       * @default 'plain'
       */
      variant?: OverridableStringUnion<VariantProp, TabsPropsVariantOverrides>;
    } & TabsSlotsAndSlotProps;
  defaultComponent: D;
}

export type TabsProps<
  D extends React.ElementType = TabsTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<TabsTypeMap<P, D>, D>;

export interface TabsOwnerState extends ApplyColorInversion<TabsProps> {}
