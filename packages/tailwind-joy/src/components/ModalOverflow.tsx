"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import CloseModalContext from "./CloseModalContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ModalOverflowProps,
  ModalOverflowTypeMap,
} from "./ModalOverflowProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("ModalOverflow", slots);
};

const ModalOverflow = React.forwardRef(function ModalOverflow(inProps, ref) {
  const props = inProps as ModalOverflowProps;

  const { children, onClick, ...other } = props;

  const onClose = React.useContext(CloseModalContext);

  const ownerState = props;

  const classes = useUtilityClasses();

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: classes.root,
    elementType: "div",
    externalForwardedProps: other,
    ownerState,
    additionalProps: {
      role: "presentation",
      tabIndex: -1,
      onClick: (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
          onClose?.(event, "backdropClick");
        }
        onClick?.(event);
      },
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<ModalOverflowTypeMap>;
export default ModalOverflow;
