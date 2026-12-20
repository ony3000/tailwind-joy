"use client";
import * as React from "react";
import {
  unstable_useForkRef as useForkRef,
  unstable_useId as useId,
} from "@mui/utils";
import type {
  SelectOption,
  UseOptionParameters,
  UseOptionReturnValue,
} from "./useOption.types.js";
import { unstable_extractEventHandlers as extractEventHandlers } from "@mui/utils";
import { useListItem } from "../useList/index.js";
import { useCompoundItem } from "../useCompound/index.js";
import { useButton } from "../useButton.js";
import { combineHooksSlotProps } from "../utils/combineHooksSlotProps.js";
import type { MuiCancellableEvent } from "../events.js";
import type { EventHandlers } from "../events.js";

export function useOption<Value>(
  params: UseOptionParameters<Value>,
): UseOptionReturnValue {
  const {
    value,
    label,
    disabled,
    rootRef: optionRefParam,
    id: idParam,
  } = params;

  const {
    getRootProps: getListItemProps,
    highlighted,
    selected,
  } = useListItem({
    item: value,
  });

  const { getRootProps: getButtonProps, rootRef: buttonRefHandler } = useButton(
    {
      disabled,
      focusableWhenDisabled: true,
    },
  );

  const id = useId(idParam);

  const optionRef = React.useRef<HTMLElement>(null);

  const selectOption: SelectOption<Value> = React.useMemo(
    () => ({
      disabled,
      label,
      value,
      ref: optionRef,
      id,
    }),
    [disabled, label, value, id],
  );

  const { index } = useCompoundItem<Value, SelectOption<Value>>(
    value,
    selectOption,
  );

  const handleRef = useForkRef(optionRefParam, optionRef, buttonRefHandler)!;

  const createHandleKeyDown =
    (otherHandlers: EventHandlers) =>
    (event: React.KeyboardEvent & MuiCancellableEvent) => {
      otherHandlers.onKeyDown?.(event);
      if (event.defaultMuiPrevented) {
        return;
      }

      if ([" ", "Enter"].includes(event.key)) {
        event.defaultMuiPrevented = true; // prevent listbox onKeyDown
      }
    };

  const getOwnHandlers = (otherHandlers: EventHandlers = {}) => ({
    onKeyDown: createHandleKeyDown(otherHandlers),
  });

  return {
    getRootProps: <ExternalProps extends Record<string, unknown> = {}>(
      externalProps: ExternalProps = {} as ExternalProps,
    ) => {
      const externalEventHandlers = extractEventHandlers(externalProps);
      const getCombinedRootProps = combineHooksSlotProps(
        getListItemProps,
        combineHooksSlotProps(getButtonProps, getOwnHandlers),
      );
      return {
        ...externalProps,
        ...externalEventHandlers,
        ...getCombinedRootProps(externalEventHandlers),
        id,
        ref: handleRef,
        role: "option",
        "aria-selected": selected,
      };
    },
    highlighted,
    index,
    selected,
    rootRef: handleRef,
  };
}
