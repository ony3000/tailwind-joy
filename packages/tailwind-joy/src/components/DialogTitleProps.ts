import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type {
  ColorPaletteProp,
  TypographySystem,
  VariantProp,
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";

export type DialogTitleSlot = "root";

export interface DialogTitleSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type DialogTitleSlotsAndSlotProps = CreateSlotsAndSlotProps<
  DialogTitleSlots,
  {
    root: SlotProps<"div", {}, DialogTitleOwnerState>;
  }
>;

export interface DialogTitlePropsColorOverrides {}
export interface DialogTitlePropsVariantOverrides {}

export interface DialogTitleTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
    /**
     * The color palette for this component.
     */
    color?: OverridableStringUnion<
      ColorPaletteProp,
      DialogTitlePropsColorOverrides
    >;
    /**
     * Applies the theme typography styles.
     * @default { sm: 'title-md', md: 'title-lg', lg: 'h4' }
     */
    level?: keyof TypographySystem | "inherit";

    /**
     * The visual variant to use.
     */
    variant?: OverridableStringUnion<
      VariantProp,
      DialogTitlePropsVariantOverrides
    >;
  } & DialogTitleSlotsAndSlotProps;
  defaultComponent: D;
}

export type DialogTitleProps<
  D extends React.ElementType = DialogTitleTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<DialogTitleTypeMap<P, D>, D>;

export interface DialogTitleOwnerState extends ApplyColorInversion<DialogTitleProps> {}
