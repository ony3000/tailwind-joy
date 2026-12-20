import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type CardCoverSlot = "root";

export interface CardCoverSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type CardCoverSlotsAndSlotProps = CreateSlotsAndSlotProps<
  CardCoverSlots,
  {
    root: SlotProps<"div", {}, CardCoverOwnerState>;
  }
>;

export interface CardCoverTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P & {
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
  } & CardCoverSlotsAndSlotProps;
  defaultComponent: D;
}

export type CardCoverProps<
  D extends React.ElementType = CardCoverTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<CardCoverTypeMap<P, D>, D>;

export interface CardCoverOwnerState extends CardCoverProps {}
