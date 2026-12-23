import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type ListItemContentSlot = "root";

export interface ListItemContentSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type ListItemContentSlotsAndSlotProps = CreateSlotsAndSlotProps<
  ListItemContentSlots,
  {
    root: SlotProps<"div", {}, ListItemContentOwnerState>;
  }
>;

export interface ListItemContentTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P & {
    /**
     * The content of the component.
     */
    children?: React.ReactNode;
  } & ListItemContentSlotsAndSlotProps;
  defaultComponent: D;
}

export type ListItemContentProps<
  D extends React.ElementType = ListItemContentTypeMap["defaultComponent"],
  P = {
    component?: React.ElementType;
  },
> = OverrideProps<ListItemContentTypeMap<P, D>, D>;

export interface ListItemContentOwnerState extends ListItemContentProps {}
