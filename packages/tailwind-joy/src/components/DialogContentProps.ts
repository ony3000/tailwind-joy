import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type DialogContentSlot = "root";

export interface DialogContentSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type DialogContentSlotsAndSlotProps = CreateSlotsAndSlotProps<
  DialogContentSlots,
  {
    root: SlotProps<"div", {}, DialogContentOwnerState>;
  }
>;

export interface DialogContentPropsColorOverrides {}
export interface DialogContentPropsVariantOverrides {}

export interface DialogContentTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
    /**
     * The component orientation.
     * @default 'vertical'
     */
    orientation?: "horizontal" | "vertical";
  } & DialogContentSlotsAndSlotProps;
  defaultComponent: D;
}

export type DialogContentProps<
  D extends React.ElementType = DialogContentTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<DialogContentTypeMap<P, D>, D>;

export interface DialogContentOwnerState extends DialogContentProps {}
