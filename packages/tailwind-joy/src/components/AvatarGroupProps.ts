import type * as React from "react";
import type { OverrideProps } from "@mui/types";
import type {
  ApplyColorInversion,
  SlotProps,
  CreateSlotsAndSlotProps,
} from "../internal/types.js";
import type { AvatarProps } from "./AvatarProps.js";

export type AvatarGroupSlot = "root";

export interface AvatarGroupSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type AvatarGroupSlotsAndSlotProps = CreateSlotsAndSlotProps<
  AvatarGroupSlots,
  {
    root: SlotProps<"div", {}, AvatarGroupOwnerState>;
  }
>;

export interface AvatarGroupTypeMap<
  P = {},
  D extends React.ElementType = "div",
> {
  props: P &
    Pick<AvatarProps, "color" | "size" | "variant"> & {
      /**
       * The color context for the avatar children.
       * It has no effect on the AvatarGroup.
       * @default 'neutral'
       */
      color?: AvatarProps["color"];
      /**
       * Content of the component.
       */
      children?: React.ReactNode;
      /**
       * The size of the component and the avatar children.
       * @default 'md'
       */
      size?: AvatarProps["size"];

      /**
       * The variant context for the avatar children.
       * It has no effect on the AvatarGroup.
       * @default 'soft'
       */
      variant?: AvatarProps["variant"];
    } & AvatarGroupSlotsAndSlotProps;
  defaultComponent: D;
}

export type AvatarGroupProps<
  D extends React.ElementType = AvatarGroupTypeMap["defaultComponent"],
  P = { component?: React.ElementType },
> = OverrideProps<AvatarGroupTypeMap<P, D>, D>;

export interface AvatarGroupOwnerState extends ApplyColorInversion<AvatarGroupProps> {}
