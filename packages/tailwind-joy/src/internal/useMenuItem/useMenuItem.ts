"use client";
import * as React from "react";
import {
  unstable_useId as useId,
  unstable_useForkRef as useForkRef,
} from "@mui/utils";
import { useButton } from "../useButton.js";
import type {
  MenuItemMetadata,
  UseMenuItemParameters,
  UseMenuItemReturnValue,
  UseMenuItemRootSlotProps,
} from "./useMenuItem.types.js";
import { useListItem } from "../useList/index.js";
import { DropdownActionTypes } from "../useDropdown/index.js";
import {
  DropdownContext,
  type DropdownContextValue,
} from "../useDropdown/DropdownContext.js";
import { combineHooksSlotProps } from "../utils/combineHooksSlotProps.js";
import { useCompoundItem } from "../useCompound/index.js";
import type { MuiCancellableEvent } from "../events.js";
import type { EventHandlers } from "../events.js";
import { unstable_extractEventHandlers as extractEventHandlers } from "@mui/utils";

function idGenerator(existingKeys: Set<string>) {
  return `menu-item-${existingKeys.size}`;
}

const FALLBACK_MENU_CONTEXT: DropdownContextValue = {
  dispatch: () => {},
  popupId: "",
  registerPopup: () => {},
  registerTrigger: () => {},
  state: { open: true, changeReason: null },
  triggerElement: null,
};

export function useMenuItem(
  params: UseMenuItemParameters,
): UseMenuItemReturnValue {
  const {
    disabled = false,
    id: idParam,
    rootRef: externalRef,
    label,
    disableFocusOnHover = false,
  } = params;

  const id = useId(idParam);
  const itemRef = React.useRef<HTMLElement>(null);

  const itemMetadata: MenuItemMetadata = React.useMemo(
    () => ({ disabled, id: id ?? "", label, ref: itemRef }),
    [disabled, id, label],
  );

  const { dispatch } =
    React.useContext(DropdownContext) ?? FALLBACK_MENU_CONTEXT;

  const { getRootProps: getListRootProps, highlighted } = useListItem({
    item: id,
    handlePointerOverEvents: !disableFocusOnHover,
  });

  const { index, totalItemCount } = useCompoundItem(
    id ?? idGenerator,
    itemMetadata,
  );

  const {
    getRootProps: getButtonProps,
    focusVisible,
    rootRef: buttonRefHandler,
  } = useButton({
    disabled,
    focusableWhenDisabled: true,
  });

  const handleRef = useForkRef(buttonRefHandler, externalRef, itemRef);

  React.useDebugValue({ id, highlighted, disabled, label });

  const createHandleClick =
    (otherHandlers: EventHandlers) =>
    (event: React.MouseEvent & MuiCancellableEvent) => {
      otherHandlers.onClick?.(event);
      if (event.defaultMuiPrevented) {
        return;
      }

      dispatch({
        type: DropdownActionTypes.close,
        event,
      });
    };

  const getOwnHandlers = <ExternalProps extends EventHandlers>(
    otherHandlers: ExternalProps = {} as ExternalProps,
  ) => ({
    ...otherHandlers,
    onClick: createHandleClick(otherHandlers),
  });

  function getRootProps<ExternalProps extends Record<string, unknown> = {}>(
    externalProps: ExternalProps = {} as ExternalProps,
  ): UseMenuItemRootSlotProps<ExternalProps> {
    const externalEventHandlers = extractEventHandlers(externalProps);
    const getCombinedRootProps = combineHooksSlotProps(
      getOwnHandlers,
      combineHooksSlotProps(getButtonProps, getListRootProps),
    );
    return {
      ...externalProps,
      ...externalEventHandlers,
      ...getCombinedRootProps(externalEventHandlers),
      id,
      ref: handleRef,
      role: "menuitem",
    };
  }

  // If `id` is undefined (during SSR in React < 18), we fall back to rendering a simplified menu item
  // which does not have access to infortmation about its position or highlighted state.
  if (id === undefined) {
    return {
      getRootProps,
      disabled: false,
      focusVisible,
      highlighted: false,
      index: -1,
      totalItemCount: 0,
      rootRef: handleRef,
    };
  }

  return {
    getRootProps,
    disabled,
    focusVisible,
    highlighted,
    index,
    totalItemCount,
    rootRef: handleRef,
  };
}
