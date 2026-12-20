import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type CardContentSlot = "root";

export interface CardContentSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type CardContentSlotsAndSlotProps = CreateSlotsAndSlotProps<
  CardContentSlots,
  {
    root: SlotProps<"div", {}, CardContentOwnerState>;
  }
>;

export interface CardContentTypeMap<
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
  } & CardContentSlotsAndSlotProps;
  defaultComponent: D;
}

export type CardContentProps<
  D extends React.ElementType = CardContentTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<CardContentTypeMap<P, D>, D>;

export interface CardContentOwnerState extends CardContentProps {}
