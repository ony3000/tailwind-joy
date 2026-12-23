"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useForkRef as useForkRef,
} from "@mui/utils";
import RowListContext from "./RowListContext.js";
import ListItemButtonOrientationContext from "./ListItemButtonOrientationContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses, modifier } from "../internal/classes.js";
import type { TabProps, TabOwnerState, TabTypeMap } from "./TabProps.js";
import { useTab } from "../internal/useTab/index.js";

const useUtilityClasses = (ownerState: TabOwnerState) => {
  const { selected, disabled, focusVisible, variant, color, orientation } =
    ownerState;

  const slots = {
    root: [
      "root",
      orientation,
      disabled && "disabled",
      focusVisible && "focusVisible",
      selected && "selected",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
    ],
  };

  return slotClasses("Tab", slots);
};

const Tab = React.forwardRef(function Tab(inProps, ref) {
  const props = inProps as TabProps;

  const row = React.useContext(RowListContext);

  const {
    action,
    children,
    value: valueProp,
    disabled = false,
    onChange,
    onClick,
    onFocus,
    component = "button",
    orientation = "horizontal",
    variant = "plain",
    color = "neutral",
    disableIndicator = false,
    indicatorPlacement = row ? "bottom" : "right",
    indicatorInset = false,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const tabRef = React.useRef<
    HTMLButtonElement | HTMLAnchorElement | HTMLElement
  >(null);
  const handleRef = useForkRef(tabRef, ref) as React.RefCallback<Element>;

  const { active, focusVisible, setFocusVisible, selected, getRootProps } =
    useTab({
      ...props,
      rootRef: handleRef,
    });

  React.useImperativeHandle(
    action,
    () => ({
      focusVisible: () => {
        setFocusVisible(true);
        tabRef.current!.focus();
      },
    }),
    [setFocusVisible],
  );

  const ownerState = {
    ...props,
    disableIndicator,
    indicatorPlacement,
    indicatorInset,
    orientation,
    row,
    active,
    focusVisible,
    disabled,
    selected,
    variant,
    color,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "button",
    getSlotProps: getRootProps,
    externalForwardedProps,
    ownerState,
    className: [
      classes.root,
      "tj-ListItemButton-root tj-surface tj-interactive tj-focus",
      row && "tj-row",
      !disableIndicator && modifier("indicator", indicatorPlacement),
      indicatorInset && "tj-inset",
      disableIndicator && "tj-noIndicator",
    ],
  });

  return (
    <ListItemButtonOrientationContext.Provider value={orientation}>
      <SlotRoot {...rootProps}>{children}</SlotRoot>
    </ListItemButtonOrientationContext.Provider>
  );
}) as OverridableComponent<TabTypeMap>;
export default Tab;
