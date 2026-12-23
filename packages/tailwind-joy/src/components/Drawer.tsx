"use client";
import * as React from "react";
import {
  unstable_capitalize as capitalize,
  unstable_useId as useId,
} from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import CloseModalContext from "./CloseModalContext.js";
import useSlot from "../internal/useSlot.js";
import ModalDialogVariantColorContext from "./ModalDialogVariantColorContext.js";
import ModalDialogSizeContext from "./ModalDialogSizeContext.js";
import { slotClasses, palette, modifier } from "../internal/classes.js";
import type {
  DrawerProps,
  DrawerOwnerState,
  DrawerTypeMap,
} from "./DrawerProps.js";
import { useModal } from "../internal/useModal/useModal.js";
import { Portal } from "../internal/Portal.js";
import { FocusTrap } from "../internal/FocusTrap.js";

const useUtilityClasses = (ownerState: DrawerOwnerState) => {
  const { open, variant, color, size } = ownerState;

  const slots = {
    root: [
      "root",
      !open && "hidden",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    backdrop: ["backdrop"],
    content: ["content"],
  };

  return slotClasses("Drawer", slots);
};

const Drawer = React.forwardRef(function Drawer(inProps, ref) {
  const props = inProps as DrawerProps;

  const {
    children,
    anchor = "left",
    container,
    disableAutoFocus = false,
    disableEnforceFocus = false,
    disableEscapeKeyDown = false,
    disablePortal = false,
    disableRestoreFocus = false,
    disableScrollLock = false,
    hideBackdrop = false,
    color = "neutral",
    variant = "plain",
    invertedColors = false,
    size = "md",
    onClose,
    onKeyDown,
    open,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    anchor,
    disableAutoFocus,
    disableEnforceFocus,
    disableEscapeKeyDown,
    disablePortal,
    disableRestoreFocus,
    disableScrollLock,
    hideBackdrop,
    invertedColors,
    color,
    variant,
    size,
  };

  const { getRootProps, getBackdropProps, rootRef, portalRef, isTopModal } =
    useModal({
      ...ownerState,
      rootRef: ref,
      children: null,
    });

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const labelledBy = useId();
  const describedBy = useId();
  const contextValue = React.useMemo(
    () => ({ variant, color, labelledBy, describedBy }),
    [color, variant, labelledBy, describedBy],
  );

  const [SlotRoot, rootProps] = useSlot("root", {
    ref: rootRef,
    className: [classes.root, "tj-Modal-root", modifier("anchor", anchor)],
    elementType: "div",
    externalForwardedProps,
    getSlotProps: getRootProps,
    ownerState,
  });

  const [SlotBackdrop, backdropProps] = useSlot("backdrop", {
    className: [classes.backdrop, "tj-Modal-backdrop"],
    elementType: "div",
    externalForwardedProps,
    getSlotProps: getBackdropProps,
    ownerState,
  });

  const [SlotContent, contentProps] = useSlot("content", {
    className: [
      classes.content,
      "tj-surface",
      palette(ownerState),
      invertedColors && "tj-inverted",
    ],
    elementType: "div",
    additionalProps: {
      tabIndex: -1,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": labelledBy,
      "aria-describedby": describedBy,
    },
    externalForwardedProps,
    ownerState,
  });

  return (
    <CloseModalContext.Provider value={onClose}>
      <ModalDialogSizeContext.Provider value={size}>
        <ModalDialogVariantColorContext.Provider value={contextValue}>
          <Portal
            ref={portalRef}
            container={container}
            disablePortal={disablePortal}
          >
            <SlotRoot {...rootProps}>
              {!hideBackdrop ? <SlotBackdrop {...backdropProps} /> : null}
              <FocusTrap
                disableEnforceFocus={disableEnforceFocus}
                disableAutoFocus={disableAutoFocus}
                disableRestoreFocus={disableRestoreFocus}
                isEnabled={isTopModal}
                open={open}
              >
                <SlotContent {...contentProps}>{children}</SlotContent>
              </FocusTrap>
            </SlotRoot>
          </Portal>
        </ModalDialogVariantColorContext.Provider>
      </ModalDialogSizeContext.Provider>
    </CloseModalContext.Provider>
  );
}) as OverridableComponent<DrawerTypeMap>;
export default Drawer;
