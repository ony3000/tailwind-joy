"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import CloseModalContext from "./CloseModalContext.js";
import ModalDialogSizeContext from "./ModalDialogSizeContext.js";
import ModalDialogVariantColorContext from "./ModalDialogVariantColorContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ModalCloseProps,
  ModalCloseOwnerState,
  ModalCloseTypeMap,
} from "./ModalCloseProps.js";
import { useButton } from "../internal/useButton.js";
import { CloseIcon } from "../internal/icons.js";

const useUtilityClasses = (ownerState: ModalCloseOwnerState) => {
  const { variant, color, disabled, focusVisible, size } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      focusVisible && "focusVisible",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("ModalClose", slots);
};
const modalDialogVariantMapping = {
  plain: "plain",
  outlined: "plain",
  soft: "soft",
  solid: "solid",
} as const;
const ModalClose = React.forwardRef(function ModalClose(inProps, ref) {
  const props = inProps as ModalCloseProps;

  const {
    component = "button",
    color: colorProp = "neutral",
    variant: variantProp = "plain",
    size: sizeProp = "md",
    onClick,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const closeModalContext = React.useContext(CloseModalContext);
  const modalDialogVariantColor = React.useContext(
    ModalDialogVariantColorContext,
  );
  const variant =
    inProps.variant ??
    modalDialogVariantMapping[modalDialogVariantColor?.variant!] ??
    variantProp;
  const color = inProps.color ?? modalDialogVariantColor?.color ?? colorProp;

  const modalDialogSize = React.useContext(ModalDialogSizeContext);
  const size = inProps.size ?? modalDialogSize ?? sizeProp;

  const { focusVisible, getRootProps } = useButton({
    ...props,
    rootRef: ref,
  });

  const ownerState = {
    ...props,
    color,
    component,
    variant,
    size,
    focusVisible,
  };

  const classes = useUtilityClasses(ownerState);

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "button",
    getSlotProps: getRootProps,
    externalForwardedProps: {
      onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
        closeModalContext?.(event, "closeClick");
        onClick?.(event);
      },
      ...other,
      component,
      slots,
      slotProps,
    },
    className: [
      classes.root,
      "tj-IconButton-root tj-surface tj-interactive tj-focus",
    ],
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      <CloseIcon />
    </SlotRoot>
  );
}) as OverridableComponent<ModalCloseTypeMap>;
export default ModalClose;
