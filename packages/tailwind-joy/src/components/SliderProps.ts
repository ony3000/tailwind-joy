import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type { UseSliderParameters } from "../internal/useSlider.js";
import type {
  ColorPaletteProp,
  VariantProp,
  ApplyColorInversion,
  CreateSlotsAndSlotProps,
  SlotProps,
} from "../internal/types.js";

export interface SliderClasses {
  /** Class name applied to the root element. */
  root: string;
  /** Class name applied to the root element if `marks` is provided with at least one label. */
  marked: string;
  /** Class name applied to the root element if `orientation="vertical"`. */
  vertical: string;
  /** State class applied to the root and thumb element if `disabled={true}`. */
  disabled: string;
  /** State class applied to the root if a thumb is being dragged. */
  dragging: string;
  /** Class name applied to the rail element. */
  rail: string;
  /** Class name applied to the track element. */
  track: string;
  /** Class name applied to the root element if `track={false}`. */
  trackFalse: string;
  /** Class name applied to the root element if `track="inverted"`. */
  trackInverted: string;
  /** Class name applied to the thumb element. */
  thumb: string;
  /** State class applied to the thumb element if it's active. */
  active: string;
  /** State class applied to the thumb element if keyboard focused. */
  focusVisible: string;
  /** Class name applied to the mark element. */
  mark: string;
  /** Class name applied to the mark element if active (depending on the value). */
  markActive: string;
  /** Class name applied to the mark label element. */
  markLabel: string;
  /** Class name applied to the mark label element if active (depending on the value). */
  markLabelActive: string;
}
interface SliderOwnProps extends Omit<UseSliderParameters, "ref"> {
  "aria-label"?: string;
  "aria-valuetext"?: string;
  getAriaLabel?: (index: number) => string;
  getAriaValueText?: (value: number, index: number) => string;
  track?: "normal" | false | "inverted";
  valueLabelFormat?:
    | string
    | ((value: number, index: number) => React.ReactNode);
}

export type SliderSlot =
  | "root"
  | "mark"
  | "markLabel"
  | "rail"
  | "track"
  | "thumb"
  | "valueLabel"
  | "input";

export interface SliderSlots {
  /**
   * The component that renders the root.
   * @default 'span'
   */
  root?: React.ElementType;
  /**
   * The component that renders the track.
   * @default 'span'
   */
  track?: React.ElementType;
  /**
   * The component that renders the rail.
   * @default 'span'
   */
  rail?: React.ElementType;
  /**
   * The component that renders the thumb.
   * @default 'span'
   */
  thumb?: React.ElementType;
  /**
   * The component that renders the mark.
   * @default 'span'
   */
  mark?: React.ElementType;
  /**
   * The component that renders the mark label.
   * @default 'span'
   */
  markLabel?: React.ElementType;
  /**
   * The component that renders the value label.
   * @default 'span'
   */
  valueLabel?: React.ElementType;
  /**
   * The component that renders the input.
   * @default 'input'
   */
  input?: React.ElementType;
}

export type SliderSlotsAndSlotProps = CreateSlotsAndSlotProps<
  SliderSlots,
  {
    root: SlotProps<"span", {}, SliderOwnerState>;
    track: SlotProps<"span", {}, SliderOwnerState>;
    rail: SlotProps<"span", {}, SliderOwnerState>;
    thumb: SlotProps<"span", {}, SliderOwnerState>;
    mark: SlotProps<"span", {}, SliderOwnerState & { percent?: number }>;
    markLabel: SlotProps<"span", {}, SliderOwnerState>;
    valueLabel: SlotProps<"span", {}, SliderOwnerState>;
    input: SlotProps<"input", {}, SliderOwnerState>;
  }
>;

export interface SliderPropsVariantOverrides {}
export interface SliderPropsColorOverrides {}
export interface SliderPropsSizeOverrides {}

export type SliderTypeMap<D extends React.ElementType = "span", P = {}> = {
  props: P &
    Omit<SliderOwnProps, "slots" | "slotProps"> & {
      /**
       * Override or extend the styles applied to the component.
       */
      classes?: Partial<SliderClasses>;
      /**
       * The color palette for this component.
       * @default 'primary'
       */
      color?: OverridableStringUnion<
        ColorPaletteProp,
        SliderPropsColorOverrides
      >;
      /**
       * The size of the component.
       * It accepts theme values between 'sm' and 'lg'.
       * @default 'md'
       */
      size?: OverridableStringUnion<
        "sm" | "md" | "lg",
        SliderPropsSizeOverrides
      >;

      /**
       * Controls when the value label is displayed:
       *
       * - `auto` the value label will display when the thumb is hovered or focused.
       * - `on` will display persistently.
       * - `off` will never display.
       * @default 'off'
       */
      valueLabelDisplay?: "on" | "auto" | "off";
      /**
       * The visual variant to use.
       * @default 'solid'
       */
      variant?: OverridableStringUnion<
        VariantProp,
        SliderPropsVariantOverrides
      >;
    } & SliderSlotsAndSlotProps;
  defaultComponent: D;
};

export type SliderProps<
  D extends React.ElementType = SliderTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<SliderTypeMap<D, P>, D>;

export interface SliderOwnerState extends ApplyColorInversion<SliderProps> {
  /**
   * If `true`, the thumb is in dragging state.
   */
  dragging: boolean;
  /**
   * If `true`, some of the marks has `label` property.
   */
  marked: boolean;
}
