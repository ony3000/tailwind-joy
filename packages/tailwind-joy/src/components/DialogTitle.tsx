"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import ModalDialogVariantColorContext from "./ModalDialogVariantColorContext.js";
import ModalDialogSizeContext from "./ModalDialogSizeContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  DialogTitleProps,
  DialogTitleOwnerState,
  DialogTitleTypeMap,
} from "./DialogTitleProps.js";

const useUtilityClasses = (ownerState: DialogTitleOwnerState) => {
  const { level, color, variant } = ownerState;
  const slots = {
    root: [
      "root",
      level,
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
  };

  return slotClasses("DialogTitle", slots);
};
const sizeToLevel = { sm: "title-md", md: "title-lg", lg: "h4" } as const;
const DialogTitle = React.forwardRef(function DialogTitle(inProps, ref) {
  const props = inProps as DialogTitleProps;
  const size = React.useContext(ModalDialogSizeContext);
  const context = React.useContext(ModalDialogVariantColorContext);

  const {
    component = "h2",
    children,
    variant,
    color: colorProp,
    level = sizeToLevel[size || "md"],
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const color =
    inProps.color || (variant ? (colorProp ?? "neutral") : colorProp);

  const externalForwardedProps = { ...other, component, slots, slotProps };

  const ownerState = {
    ...props,
    component,
    color,
    variant,
    level,
  };

  const classes = useUtilityClasses(ownerState);

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      "tj-Typography-root",
      variant && "tj-surface",
      color && "tj-explicitColor",
    ],
    elementType: "h2",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      id: context?.labelledBy,
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<DialogTitleTypeMap>;
export default DialogTitle;
