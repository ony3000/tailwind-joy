import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type DialogActionsSlot = "root";

export interface DialogActionsSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type DialogActionsSlotsAndSlotProps = CreateSlotsAndSlotProps<
  DialogActionsSlots,
  {
    root: SlotProps<"div", {}, DialogActionsOwnerState>;
  }
>;

export interface DialogActionsTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
    /**
     * The CSS `flex` for the Button and its wrapper.
     */
    buttonFlex?: string | number;
    /**
     * The component orientation.
     * @default 'horizontal-reverse'
     */
    orientation?: "horizontal" | "horizontal-reverse" | "vertical";
  } & DialogActionsSlotsAndSlotProps;
  defaultComponent: D;
}

export type DialogActionsProps<
  D extends React.ElementType = DialogActionsTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<DialogActionsTypeMap<P, D>, D>;

export interface DialogActionsOwnerState extends DialogActionsProps {}
