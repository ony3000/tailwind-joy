"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ListItemContentProps,
  ListItemContentTypeMap,
} from "./ListItemContentProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("ListItemContent", slots);
};

const ListItemContent = React.forwardRef(
  function ListItemContent(inProps, ref) {
    const props = inProps as ListItemContentProps;

    const {
      component,
      className,
      children,
      slots = {},
      slotProps = {},
      ...other
    } = props;

    const ownerState = {
      ...props,
    };

    const classes = useUtilityClasses();
    const externalForwardedProps = { ...other, component, slots, slotProps };

    const [SlotRoot, rootProps] = useSlot("root", {
      ref,
      className: clsx(classes.root, className),
      elementType: "div",
      externalForwardedProps,
      ownerState,
    });

    return <SlotRoot {...rootProps}>{children}</SlotRoot>;
  },
) as OverridableComponent<ListItemContentTypeMap>;
export default ListItemContent;
