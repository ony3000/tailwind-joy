import type { Simplify } from "@mui/types";
import type * as React from "react";
import type { Breakpoint } from "../breakpoints.js";

export type VariantProp = "plain" | "outlined" | "soft" | "solid";
export type ColorPaletteProp =
  | "primary"
  | "neutral"
  | "danger"
  | "success"
  | "warning";
export type ApplyColorInversion<Props> = Simplify<Props>;
export type FontSize = Record<
  "xs" | "sm" | "md" | "lg" | "xl" | "xl2" | "xl3" | "xl4",
  string
>;
export type TypographySystem = Record<
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "title-lg"
  | "title-md"
  | "title-sm"
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "body-xs",
  React.CSSProperties
>;
export type TextColor = React.CSSProperties["color"];
export type { Breakpoint };
export type ResponsiveStyleValue<T> =
  | T
  | Array<T | null>
  | ([Breakpoint] extends [never]
      ? never
      : Partial<Record<Breakpoint, T | null>>);

type ElementProps<Tag extends React.ElementType, Extra> = Omit<
  React.ComponentPropsWithRef<Tag>,
  "color"
> &
  Extra & {
    component?: React.ElementType;
    sx?: never;
    [attribute: string]: unknown;
  };

export type SlotProps<Tag extends React.ElementType, Extra, State> =
  | ElementProps<Tag, Extra>
  | ((state: State) => ElementProps<Tag, Extra>);

export type CreateSlotsAndSlotProps<
  Slots,
  Props extends Record<keyof Slots, unknown>,
> = {
  slots?: Slots;
  slotProps?: Partial<Props>;
};
