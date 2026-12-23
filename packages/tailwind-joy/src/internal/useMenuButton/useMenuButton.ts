"use client";
import * as React from "react";
import { unstable_useForkRef as useForkRef } from "@mui/utils";
import type {
  UseMenuButtonParameters,
  UseMenuButtonReturnValue,
} from "./useMenuButton.types.js";
import { DropdownContext } from "../useDropdown/DropdownContext.js";
import { DropdownActionTypes } from "../useDropdown/useDropdown.types.js";
import { useButton } from "../useButton.js";
import type { EventHandlers } from "../events.js";
import type { MuiCancellableEvent } from "../events.js";
import { combineHooksSlotProps } from "../utils/combineHooksSlotProps.js";
import { unstable_extractEventHandlers as extractEventHandlers } from "@mui/utils";

export function useMenuButton(
  parameters: UseMenuButtonParameters = {},
): UseMenuButtonReturnValue {
  const {
    disabled = false,
    focusableWhenDisabled,
    rootRef: externalRef,
  } = parameters;

  const menuContext = React.useContext(DropdownContext);
  if (menuContext === null) {
    throw new Error("useMenuButton: no menu context available.");
  }

  const { state, dispatch, registerTrigger, popupId } = menuContext;

  const {
    getRootProps: getButtonRootProps,
    rootRef: buttonRootRef,
    active,
  } = useButton({
    disabled,
    focusableWhenDisabled,
    rootRef: externalRef,
  });

  const handleRef = useForkRef(buttonRootRef, registerTrigger);

  const createHandleClick =
    (otherHandlers: EventHandlers) =>
    (event: React.MouseEvent & MuiCancellableEvent) => {
      otherHandlers.onClick?.(event);
      if (event.defaultMuiPrevented) {
        return;
      }

      dispatch({
        type: DropdownActionTypes.toggle,
        event,
      });
    };

  const createHandleKeyDown =
    (otherHandlers: EventHandlers) =>
    (event: React.KeyboardEvent & MuiCancellableEvent) => {
      otherHandlers.onKeyDown?.(event);
      if (event.defaultMuiPrevented) {
        return;
      }

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        dispatch({
          type: DropdownActionTypes.open,
          event,
        });
      }
    };

  const getOwnRootProps = (otherHandlers: EventHandlers = {}) => ({
    onClick: createHandleClick(otherHandlers),
    onKeyDown: createHandleKeyDown(otherHandlers),
  });

  const getRootProps = <ExternalProps extends Record<string, unknown> = {}>(
    externalProps: ExternalProps = {} as ExternalProps,
  ) => {
    const externalEventHandlers = extractEventHandlers(externalProps);
    const getCombinedProps = combineHooksSlotProps(
      getOwnRootProps,
      getButtonRootProps,
    );

    return {
      "aria-haspopup": "menu" as const,
      "aria-expanded": state.open,
      "aria-controls": popupId,
      ...externalProps,
      ...externalEventHandlers,
      ...getCombinedProps(externalEventHandlers),
      tabIndex: 0, // this is needed to make the button focused after click in Safari
      ref: handleRef,
    };
  };

  return {
    active,
    getRootProps,
    open: state.open,
    rootRef: handleRef,
  };
}
