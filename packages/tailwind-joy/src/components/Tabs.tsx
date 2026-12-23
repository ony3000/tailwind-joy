"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import SizeTabsContext from "./SizeTabsContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type { TabsProps, TabsOwnerState, TabsTypeMap } from "./TabsProps.js";
import { useTabs, TabsProvider } from "../internal/useTabs/index.js";

const useUtilityClasses = (ownerState: TabsOwnerState) => {
  const { orientation, variant, color, size } = ownerState;

  const slots = {
    root: [
      "root",
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("Tabs", slots);
};

const Tabs = React.forwardRef(function Tabs(inProps, ref) {
  const props = inProps as TabsProps;

  const {
    children,
    value: valueProp,
    defaultValue: defaultValueProp,
    orientation = "horizontal",
    direction = "ltr",
    component,
    onChange,
    selectionFollowsFocus,
    variant = "plain",
    color = "neutral",
    size = "md",
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const defaultValue =
    defaultValueProp || (valueProp === undefined ? 0 : undefined);
  const { contextValue } = useTabs({ ...props, orientation, defaultValue });

  const ownerState = {
    ...props,
    orientation,
    direction,
    variant,
    color,
    size,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "div",
    externalForwardedProps,
    additionalProps: {
      ref,
    },
    ownerState,
    className: [classes.root, "tj-surface"],
  });

  return (
    <SlotRoot {...rootProps}>
      <TabsProvider value={contextValue}>
        <SizeTabsContext.Provider value={size}>
          {children}
        </SizeTabsContext.Provider>
      </TabsProvider>
    </SlotRoot>
  );
}) as OverridableComponent<TabsTypeMap>;
export default Tabs;
