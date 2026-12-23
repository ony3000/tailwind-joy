"use client";
import type * as React from "react";
import { unstable_useSlotProps as useSlotProps } from "@mui/utils";
import type { ClassValue } from "clsx";

type CommonProps = {
  component?: React.ElementType;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<any>;
};
type Handlers = Record<string, React.EventHandler<any>>;

export default function useSlot<
  Key extends string,
  State extends object,
  Slot extends CommonProps,
  Extra,
  Internal,
  Local extends object = {},
>(
  name: Key,
  options: {
    elementType: React.ElementType;
    className?: ClassValue;
    ref?: React.Ref<any>;
    ownerState: State;
    externalForwardedProps: {
      onClick?: React.MouseEventHandler<any>;
      component?: React.ElementType;
      slots?: Partial<Record<Key, React.ElementType>>;
      slotProps?: Partial<Record<Key, Slot | ((state: State) => Slot)>>;
    };
    additionalProps?: Extra & CommonProps;
    getSlotProps?: (events: Handlers) => Internal & CommonProps;
    getSlotOwnerState?: (
      props: Slot &
        Extra &
        Internal & {
          size?: string;
          color?: string;
          variant?: string;
          disablePortal?: boolean;
        },
    ) => Local;
    internalForwardedProps?: object;
  },
) {
  const { ownerState, externalForwardedProps, getSlotProps, ref, className } =
    options;
  const { component, slots, slotProps, ...other } = externalForwardedProps;
  const slot: Slot | ((state: State) => Slot) | undefined = slotProps?.[name];
  const resolved = (typeof slot === "function" ? slot(ownerState) : slot) as
    | Slot
    | undefined;
  const root = name === "root";
  const leaf = resolved?.component || (root && component);
  const custom = slots?.[name];
  const Element = custom || leaf || options.elementType;

  // Use the same event, ref, style and class merging for host and custom slots.
  // Only explicitly replaced slots should receive the component's owner state.
  // Replacing a slot bypasses its default element. Preserve caller classes,
  // but leave the replacement in control of its own appearance.
  const caller = ownerState as {
    className?: string;
    focusVisible?: boolean;
    focusVisibleClassName?: string;
  };
  const customClasses = root && [
    !("className" in other) && caller.className,
    caller.focusVisible && caller.focusVisibleClassName,
  ];
  const merged = useSlotProps({
    elementType: "div",
    externalForwardedProps: root ? other : undefined,
    externalSlotProps: resolved,
    ownerState,
    getSlotProps,
    className: custom ? customClasses : className,
    additionalProps: {
      ...(!custom && (!root || !component) && options.internalForwardedProps),
      ...options.additionalProps,
      ref,
    },
  });
  const props: Record<string, any> = { ...merged };
  const local = options.getSlotOwnerState?.(merged as Slot & Extra & Internal);
  if (local) {
    for (const key of Object.keys(local)) delete props[key];
  }
  if (custom && typeof custom !== "string") {
    props.ownerState = { ...ownerState, ...local };
    if (leaf) props.as = leaf;
  }
  delete props.component;
  delete props.sx;
  return [Element, props, local] as [
    React.ElementType,
    Record<string, any> & { className: string },
    Local,
  ];
}
