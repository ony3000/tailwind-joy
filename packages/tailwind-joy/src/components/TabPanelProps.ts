import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export interface TabPanelOwnProps {
  /**
   * The content of the component.
   */
  children?: React.ReactNode;
  className?: string;
  /**
   * The value of the TabPanel. It will be shown when the Tab with the corresponding value is selected.
   * If not provided, it will fall back to the index of the panel.
   * It is recommended to explicitly provide it, as it's required for the tab panel to be rendered on the server.
   */
  value?: number | string;
}

export type TabPanelSlot = "root";

export interface TabPanelSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type TabPanelSlotsAndSlotProps = CreateSlotsAndSlotProps<
  TabPanelSlots,
  {
    root: SlotProps<"div", {}, TabPanelOwnerState>;
  }
>;

export interface TabPanelPropsColorOverrides {}

export interface TabPanelPropsVariantOverrides {}

export interface TabPanelPropsSizeOverrides {}

export interface TabPanelTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P &
    Omit<TabPanelOwnProps, "value" | "slots" | "slotProps"> & {
      /**
       * The color palette for this component.
       * @default 'neutral'
       */
      color?: OverridableStringUnion<
        ColorPaletteProp,
        TabPanelPropsColorOverrides
      >;
      /**
       * The value of the TabPanel. It will be shown when the Tab with the corresponding value is selected.
       * @default 0
       */
      value?: number | string;
      /**
       * The size of the component.
       */
      size?: OverridableStringUnion<
        "sm" | "md" | "lg",
        TabPanelPropsSizeOverrides
      >;

      /**
       * The visual variant to use.
       * @default 'plain'
       */
      variant?: OverridableStringUnion<
        VariantProp,
        TabPanelPropsVariantOverrides
      >;
      /**
       * Always keep the children in the DOM.
       * @default false
       */
      keepMounted?: boolean;
    } & TabPanelSlotsAndSlotProps;
  defaultComponent: D;
}

export type TabPanelProps<
  D extends React.ElementType = TabPanelTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<TabPanelTypeMap<P, D>, D>;

export interface TabPanelOwnerState extends ApplyColorInversion<TabPanelProps> {
  /**
   * If `true`, the element is not visible on the screen.
   */
  hidden: boolean;
  /**
   * The orientation of the Tabs.
   */
  orientation?: "horizontal" | "vertical";
}
