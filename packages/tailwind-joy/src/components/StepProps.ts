import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type { SlotProps, CreateSlotsAndSlotProps } from "../internal/types.js";

export type StepSlot = keyof StepSlots;

export interface StepSlots {
  /**
   * The component that renders the root.
   * @default 'li'
   */
  root?: React.ElementType;
  /**
   * The component that renders the indicator.
   * @default 'div'
   */
  indicator?: React.ElementType;
}

export type StepSlotsAndSlotProps = CreateSlotsAndSlotProps<
  StepSlots,
  {
    root: SlotProps<"li", {}, StepOwnerState>;
    indicator: SlotProps<"div", {}, StepOwnerState>;
  }
>;

export interface StepTypeMap<P = {}, D extends React.ElementType = "li"> {
  props: P & {
    /**
     * If `true`, the active className is appended.
     * @default false
     */
    active?: boolean;
    /**
     * Content of the component.
     */
    children?: React.ReactNode;
    /**
     * If `true`, the completed className is appended.
     * @default false
     */
    completed?: boolean;
    /**
     * If `true`, the disabled className is appended.
     * @default false
     */
    disabled?: boolean;
    /**
     * The indicator to display. If provided, a wrapper element will be used.
     */
    indicator?: React.ReactNode;
    /**
     * The component orientation.
     * @default 'horizontal'
     */
    orientation?: "horizontal" | "vertical";
  } & StepSlotsAndSlotProps;
  defaultComponent: D;
}

export type StepProps<
  D extends React.ElementType = StepTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<StepTypeMap<P, D>, D>;

export interface StepOwnerState extends StepProps {}
