"use client";
import * as React from "react";
import { unstable_useForkRef as useForkRef } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import RowListContext from "./RowListContext.js";
import { slotClasses, palette } from "../internal/classes.js";
import type {
  OptionProps,
  OptionOwnerState,
  ExtendOption,
  OptionTypeMap,
} from "./OptionProps.js";
import {
  useOption,
  useOptionContextStabilizer,
} from "../internal/useOption/index.js";
import { ListContext } from "../internal/useList/index.js";
import { useVariantColor } from "../internal/variantColor.js";

const useUtilityClasses = (ownerState: OptionOwnerState) => {
  const { disabled, highlighted, selected } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      highlighted && "highlighted",
      selected && "selected",
    ],
  };

  return slotClasses("Option", slots);
};

const InnerOption = React.forwardRef(function InnerOption(
  inProps: OptionProps,
  ref: React.ForwardedRef<HTMLLIElement>,
) {
  const props = inProps;

  const {
    component = "li",
    children,
    disabled = false,
    value,
    label,
    variant: variantProp = "plain",
    color: colorProp = "neutral",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const row = React.useContext(RowListContext);
  const { variant = variantProp, color = colorProp } = useVariantColor(
    inProps.variant,
    inProps.color,
  );
  const optionRef = React.useRef<HTMLLIElement>(null);
  const combinedRef = useForkRef(optionRef, ref);

  const computedLabel =
    label ??
    (typeof children === "string" ? children : optionRef.current?.innerText);

  const { getRootProps, selected, highlighted, index } = useOption({
    disabled,
    label: computedLabel,
    value,
    rootRef: combinedRef,
  });

  const ownerState: OptionOwnerState = {
    ...props,
    disabled,
    selected,
    highlighted,
    index,
    component,
    variant,
    color,
    row,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    getSlotProps: getRootProps,
    elementType: "li",
    externalForwardedProps,
    className: [
      classes.root,
      palette(ownerState),
      "tj-ListItemButton-root tj-surface tj-interactive tj-focus",
      row && "tj-row",
    ],
    ownerState,
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
});
const Option = React.memo(InnerOption);
const StableOption = React.forwardRef(function StableOption(
  props: OptionProps,
  ref: React.ForwardedRef<HTMLLIElement>,
) {
  // This wrapper component is used as a performance optimization.
  // `useOptionContextStabilizer` ensures that the context value
  // is stable across renders, so that the actual Option re-renders
  // only when it needs to.
  const { contextValue } = useOptionContextStabilizer(props.value);

  return (
    <ListContext.Provider value={contextValue}>
      <Option {...props} ref={ref} />
    </ListContext.Provider>
  );
}) as ExtendOption<OptionTypeMap>;
export default StableOption;
