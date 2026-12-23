import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type { UseSwitchParameters } from "../internal/useSwitch.js";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  CreateSlotsAndSlotProps,
  SlotProps,
} from "../internal/types.js";

export type SwitchSlot =
  | "root"
  | "action"
  | "input"
  | "track"
  | "thumb"
  | "startDecorator"
  | "endDecorator";

export interface SwitchSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
  /**
   * The component that renders the thumb.
   * @default 'span'
   */
  thumb?: React.ElementType;
  /**
   * The component that renders the action.
   * @default 'div'
   */
  action?: React.ElementType;
  /**
   * The component that renders the input.
   * @default 'input'
   */
  input?: React.ElementType;
  /**
   * The component that renders the track.
   * @default 'span'
   */
  track?: React.ElementType;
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

export interface SwitchPropsVariantOverrides {}
export interface SwitchPropsColorOverrides {}
export interface SwitchPropsSizeOverrides {}

export type SwitchSlotsAndSlotProps = CreateSlotsAndSlotProps<
  SwitchSlots,
  {
    root: SlotProps<"div", {}, SwitchOwnerState>;
    thumb: SlotProps<"span", {}, SwitchOwnerState>;
    action: SlotProps<"div", {}, SwitchOwnerState>;
    input: SlotProps<"input", {}, SwitchOwnerState>;
    track: SlotProps<"span", {}, SwitchOwnerState>;
    startDecorator: SlotProps<"span", {}, SwitchOwnerState>;
    endDecorator: SlotProps<"span", {}, SwitchOwnerState>;
  }
>;

export interface SwitchTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P &
    UseSwitchParameters & {
      /**
       * The color palette for this component.
       * @default 'neutral'
       */
      color?: OverridableStringUnion<
        ColorPaletteProp,
        SwitchPropsColorOverrides
      >;
      /**
       * The element that appears at the end of the switch.
       */
      endDecorator?:
        | React.ReactNode
        | ((ownerState: SwitchOwnerState) => React.ReactNode);
      /**
       * The size of the component.
       * @default 'md'
       */
      size?: OverridableStringUnion<
        "sm" | "md" | "lg",
        SwitchPropsSizeOverrides
      >;
      /**
       * The element that appears at the end of the switch.
       */
      startDecorator?:
        | React.ReactNode
        | ((ownerState: SwitchOwnerState) => React.ReactNode);

      /**
       * The visual variant to use.
       * @default 'solid'
       */
      variant?: OverridableStringUnion<
        VariantProp,
        SwitchPropsVariantOverrides
      >;
    } & SwitchSlotsAndSlotProps;
  defaultComponent: D;
}

export type SwitchProps<
  D extends React.ElementType = SwitchTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<SwitchTypeMap<P, D>, D>;

export interface SwitchOwnerState extends ApplyColorInversion<SwitchProps> {
  /**
   * If `true`, the switch's focus is visible.
   */
  focusVisible?: boolean;
}
