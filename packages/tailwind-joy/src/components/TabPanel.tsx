"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import SizeTabsContext from "./SizeTabsContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  TabPanelProps,
  TabPanelOwnerState,
  TabPanelTypeMap,
} from "./TabPanelProps.js";
import { useTabPanel } from "../internal/useTabPanel/index.js";
import { useTabsContext } from "../internal/useTabs/TabsContext.js";

const useUtilityClasses = (ownerState: TabPanelOwnerState) => {
  const { hidden, size, variant, color, orientation } = ownerState;

  const slots = {
    root: [
      "root",
      hidden && "hidden",
      size && `size${capitalize(size)}`,
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("TabPanel", slots);
};

const TabPanel = React.forwardRef(function TabPanel(inProps, ref) {
  const props = inProps as TabPanelProps;

  const { orientation } = useTabsContext() || { orientation: "horizontal" };
  const tabsSize = React.useContext(SizeTabsContext);

  const {
    children,
    value = 0,
    component,
    color = "neutral",
    variant = "plain",
    size: sizeProp,
    slots = {},
    slotProps = {},
    keepMounted = false,
    ...other
  } = props;

  const { hidden, getRootProps } = useTabPanel({ ...props, value });

  const size = sizeProp ?? tabsSize;

  const ownerState = {
    ...props,
    orientation,
    hidden,
    size,
    color,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "div",
    getSlotProps: getRootProps,
    externalForwardedProps,
    additionalProps: {
      role: "tabpanel",
      ref,
    },
    ownerState,
    className: [classes.root, "tj-surface"],
  });

  if (keepMounted) {
    return <SlotRoot {...rootProps}>{children}</SlotRoot>;
  }

  return <SlotRoot {...rootProps}>{!hidden && children}</SlotRoot>;
}) as OverridableComponent<TabPanelTypeMap>;
export default TabPanel;
