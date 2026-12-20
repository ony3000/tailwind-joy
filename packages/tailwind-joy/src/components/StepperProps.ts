import type * as React from "react";
import type { OverridableStringUnion, OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type StepperSlot = "root";

export interface StepperSlots {
  /**
   * The component that renders the root.
   * @default 'ol'
   */
  root?: React.ElementType;
}

export type StepperSlotsAndSlotProps = CreateSlotsAndSlotProps<
  StepperSlots,
  {
    root: SlotProps<"ol", {}, StepperOwnerState>;
  }
>;

export interface StepperPropsSizeOverrides {}

export interface StepperTypeMap<P = {}, D extends React.ElementType = "ol"> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
    /**
     * The component orientation.
     * @default 'horizontal'
     */
    orientation?: "horizontal" | "vertical";
    /**
     * The size of the component.
     * It accepts theme values between 'sm' and 'lg'.
     * @default 'md'
     */
    size?: OverridableStringUnion<
      "sm" | "md" | "lg",
      StepperPropsSizeOverrides
    >;
  } & StepperSlotsAndSlotProps;
  defaultComponent: D;
}

export type StepperProps<
  D extends React.ElementType = StepperTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<StepperTypeMap<P, D>, D>;

export interface StepperOwnerState extends StepperProps {}
