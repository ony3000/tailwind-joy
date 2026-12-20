import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  CreateSlotsAndSlotProps,
  SlotProps,
} from "../internal/types.js";

export type ChipSlot =
  | "root"
  | "label"
  | "action"
  | "startDecorator"
  | "endDecorator";

export interface ChipSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
  /**
   * The component that renders the label.
   * @default 'span'
   */
  label?: React.ElementType;
  /**
   * The component that renders the action.
   * @default 'button'
   */
  action?: React.ElementType;
  /**
   * The component that renders the start decorator.
   * @default 'span'
   */
  startDecorator?: React.ElementType;
  /**
   * The component that renders the end decorator.
   * @default 'span'
   */
  endDecorator?: React.ElementType;
}

export interface ChipPropsColorOverrides {}
export interface ChipPropsSizeOverrides {}
export interface ChipPropsVariantOverrides {}

export type ChipSlotsAndSlotProps = CreateSlotsAndSlotProps<
  ChipSlots,
  {
    root: SlotProps<"div", {}, ChipOwnerState>;
    label: SlotProps<"span", {}, ChipOwnerState>;
    action: SlotProps<
      "button",
      {
        href?: string;
        to?: string;
      },
      ChipOwnerState
    >;
    startDecorator: SlotProps<"span", {}, ChipOwnerState>;
    endDecorator: SlotProps<"span", {}, ChipOwnerState>;
  }
>;

export interface ChipTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P &
    ChipSlotsAndSlotProps & {
      /**
       * The content of the component.
       */
      children?: React.ReactNode;
      /**
       * The color palette for this component.
       * @default 'neutral'
       */
      color?: OverridableStringUnion<ColorPaletteProp, ChipPropsColorOverrides>;
      /**
       * If `true`, the component is disabled.
       * @default false
       */
      disabled?: boolean;
      /**
       * Element placed after the children.
       */
      endDecorator?: React.ReactNode;
      /**
       * Element action click handler.
       */
      onClick?: React.MouseEventHandler<HTMLButtonElement>;
      /**
       * The size of the component.
       * It accepts theme values between 'sm' and 'lg'.
       * @default 'md'
       */
      size?: OverridableStringUnion<"sm" | "md" | "lg", ChipPropsSizeOverrides>;
      /**
       * Element placed before the children.
       */
      startDecorator?: React.ReactNode;

      /**
       * The visual variant to use.
       * @default 'soft'
       */
      variant?: OverridableStringUnion<VariantProp, ChipPropsVariantOverrides>;
    };
  defaultComponent: D;
}

export type ChipProps<
  D extends React.ElementType = ChipTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<ChipTypeMap<P, D>, D>;

export interface ChipOwnerState extends ApplyColorInversion<ChipProps> {
  /**
   * If `true`, the chip is clickable.
   */
  clickable: boolean;
  /**
   * If `true`, the action slot's focus is visible.
   */
  focusVisible?: boolean;
}
