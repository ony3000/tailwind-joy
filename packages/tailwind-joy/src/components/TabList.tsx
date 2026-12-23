"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import ListProvider from "./ListProvider.js";
import SizeTabsContext from "./SizeTabsContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses, modifier } from "../internal/classes.js";
import type {
  TabListProps,
  TabListOwnerState,
  TabListTypeMap,
} from "./TabListProps.js";
import {
  useTabsList,
  TabsListProvider,
} from "../internal/useTabsList/index.js";

const useUtilityClasses = (ownerState: TabListOwnerState) => {
  const { orientation, size, variant, color } = ownerState;

  const slots = {
    root: [
      "root",
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("TabList", slots);
};

const TabList = React.forwardRef(function TabList(inProps, ref) {
  const props = inProps as TabListProps;

  const tabsSize = React.useContext(SizeTabsContext);
  const { isRtl, orientation, getRootProps, contextValue } = useTabsList({
    rootRef: ref,
  });

  const {
    component = "div",
    children,
    variant = "plain",
    color = "neutral",
    size: sizeProp,
    disableUnderline = false,
    underlinePlacement = orientation === "horizontal" ? "bottom" : "right",
    tabFlex,
    sticky,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const size = sizeProp ?? tabsSize;

  const ownerState = {
    ...props,
    isRtl,
    orientation,
    variant,
    color,
    size,
    sticky,
    tabFlex,
    nesting: false,
    disableUnderline,
    underlinePlacement,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "div",
    getSlotProps: getRootProps,
    externalForwardedProps,
    ownerState,
    className: [
      classes.root,
      "tj-List-root tj-surface tj-listScope",
      disableUnderline
        ? "tj-noUnderline"
        : modifier("underline", underlinePlacement),
      modifier("sticky", sticky),
    ],
    additionalProps: {
      style: { "--tj-tabFlex": tabFlex || undefined } as React.CSSProperties,
    },
  });

  return (
    <SlotRoot {...rootProps}>
      <TabsListProvider value={contextValue}>
        <ListProvider row={orientation === "horizontal"} nested>
          {children}
        </ListProvider>
      </TabsListProvider>
    </SlotRoot>
  );
}) as OverridableComponent<TabListTypeMap>;
export default TabList;
