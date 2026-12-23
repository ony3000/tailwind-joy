"use client";
import * as React from "react";
import { unstable_extractEventHandlers as extractEventHandlers } from "@mui/utils";
import type { EventHandlers } from "../events.js";
import type {
  UseListItemParameters,
  UseListItemReturnValue,
} from "./useListItem.types.js";
import { ListActionTypes } from "./listActions.types.js";
import { ListContext } from "./ListContext.js";

/**
 * Contains the logic for an item of a list-like component (for example Select, Menu, etc.).
 * It handles the item's mouse events and tab index.
 *
 * @template ItemValue The type of the item's value. This should be consistent with the type of useList's `items` parameter.
 * @ignore - internal hook.
 */
export function useListItem<ItemValue>(
  parameters: UseListItemParameters<ItemValue>,
): UseListItemReturnValue {
  const { handlePointerOverEvents = false, item } = parameters;

  const listContext = React.useContext(ListContext);
  if (!listContext) {
    throw new Error("useListItem must be used within a ListProvider");
  }

  const { dispatch, getItemState } = listContext;

  const { highlighted, selected, focusable } = getItemState(item);

  const createHandleClick = React.useCallback(
    (externalHandlers: EventHandlers) => (event: React.MouseEvent) => {
      externalHandlers.onClick?.(event);
      if (event.defaultPrevented) {
        return;
      }

      dispatch({
        type: ListActionTypes.itemClick,
        item: item!,
        event,
      });
    },
    [dispatch, item],
  );

  const createHandlePointerOver = React.useCallback(
    (externalHandlers: EventHandlers) => (event: React.PointerEvent) => {
      externalHandlers.onMouseOver?.(event);
      if (event.defaultPrevented) {
        return;
      }

      dispatch({
        type: ListActionTypes.itemHover,
        item: item!,
        event,
      });
    },
    [dispatch, item],
  );

  let tabIndex: number | undefined;
  if (focusable) {
    tabIndex = highlighted ? 0 : -1;
  }

  const getRootProps = <ExternalProps extends Record<string, any>>(
    externalProps: ExternalProps = {} as ExternalProps,
  ) => {
    const externalEventHandlers = extractEventHandlers(externalProps);
    return {
      ...externalProps,
      onClick: createHandleClick(externalEventHandlers),
      onPointerOver: handlePointerOverEvents
        ? createHandlePointerOver(externalEventHandlers)
        : undefined,
      tabIndex,
    };
  };

  return {
    getRootProps,
    highlighted,
    selected,
  };
}
