"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import CloseModalContext from "./CloseModalContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ModalProps,
  ModalOwnerState,
  ModalTypeMap,
} from "./ModalProps.js";
import { Portal } from "../internal/Portal.js";
import { FocusTrap } from "../internal/FocusTrap.js";
import { useModal } from "../internal/useModal/useModal.js";

const useUtilityClasses = (ownerState: ModalOwnerState) => {
  const { open } = ownerState;

  const slots = {
    root: ["root", !open && "hidden"],
    backdrop: ["backdrop"],
  };

  return slotClasses("Modal", slots);
};

const Modal = React.forwardRef(function Modal(inProps, ref) {
  const props = inProps as ModalProps;

  const {
    children,
    container,
    disableAutoFocus = false,
    disableEnforceFocus = false,
    disableEscapeKeyDown = false,
    disablePortal = false,
    disableRestoreFocus = false,
    disableScrollLock = false,
    hideBackdrop = false,
    keepMounted = false,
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
    disableAutoFocus,
    disableEnforceFocus,
    disableEscapeKeyDown,
    disablePortal,
    disableRestoreFocus,
    disableScrollLock,
    hideBackdrop,
    keepMounted,
  };

  const { getRootProps, getBackdropProps, rootRef, portalRef, isTopModal } =
    useModal({
      ...ownerState,
      rootRef: ref,
    });

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref: rootRef,
    className: classes.root,
    elementType: "div",
    externalForwardedProps,
    getSlotProps: getRootProps,
    ownerState,
  });

  const [SlotBackdrop, backdropProps] = useSlot("backdrop", {
    className: classes.backdrop,
    elementType: "div",
    externalForwardedProps,
    getSlotProps: getBackdropProps,
    ownerState,
  });

  if (!keepMounted && !open) {
    return null;
  }

  return (
    <CloseModalContext.Provider value={onClose}>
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
            {React.Children.only(children) &&
              React.cloneElement(children, {
                ...(children.props.tabIndex === undefined && {
                  tabIndex: -1,
                }),
              })}
          </FocusTrap>
        </SlotRoot>
      </Portal>
    </CloseModalContext.Provider>
  );
}) as OverridableComponent<ModalTypeMap>;
export default Modal;
