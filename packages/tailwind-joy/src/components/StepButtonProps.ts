import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type StepButtonSlot = "root";

export interface StepButtonSlots {
  /**
   * The component that renders the root.
   * @default 'button'
   */
  root?: React.ElementType;
}

export type StepButtonSlotsAndSlotProps = CreateSlotsAndSlotProps<
  StepButtonSlots,
  {
    root: SlotProps<"button", {}, StepButtonOwnerState>;
  }
>;

export interface StepButtonTypeMap<
  P = {},
  D extends React.ElementType = "button",
> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
  } & StepButtonSlotsAndSlotProps;
  defaultComponent: D;
}

export type StepButtonProps<
  D extends React.ElementType = StepButtonTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<StepButtonTypeMap<P, D>, D>;

export interface StepButtonOwnerState extends StepButtonProps {}
