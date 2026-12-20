"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import ModalDialogVariantColorContext from "./ModalDialogVariantColorContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  DialogContentProps,
  DialogContentTypeMap,
} from "./DialogContentProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("DialogContent", slots);
};

const DialogContent = React.forwardRef(function DialogContent(inProps, ref) {
  const props = inProps as DialogContentProps;
  const context = React.useContext(ModalDialogVariantColorContext);

  const {
    component = "div",
    children,
    orientation = "vertical",
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const ownerState = {
    ...props,
    component,
    orientation,
  };

  const classes = useUtilityClasses();

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [classes.root, "tj-CardContent-root", "tj-" + orientation],
    elementType: "div",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      id: context?.describedBy,
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<DialogContentTypeMap>;
export default DialogContent;
