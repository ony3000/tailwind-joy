import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type ModalOverflowSlot = "root";

export interface ModalOverflowSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root: React.ElementType;
}

export type ModalOverflowSlotsAndSlotProps = CreateSlotsAndSlotProps<
  ModalOverflowSlots,
  {
    root: SlotProps<"div", {}, ModalOverflowOwnerState>;
  }
>;

export interface ModalOverflowTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {} & ModalOverflowSlotsAndSlotProps;
  defaultComponent: D;
}

export type ModalOverflowProps<
  D extends React.ElementType = ModalOverflowTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<ModalOverflowTypeMap<P, D>, D>;

export interface ModalOverflowOwnerState extends ModalOverflowProps {}
