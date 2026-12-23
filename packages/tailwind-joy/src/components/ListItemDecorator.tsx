"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import ListItemButtonOrientationContext from "./ListItemButtonOrientationContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ListItemDecoratorProps,
  ListItemDecoratorTypeMap,
} from "./ListItemDecoratorProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("ListItemDecorator", slots);
};

const ListItemDecorator = React.forwardRef(
  function ListItemDecorator(inProps, ref) {
    const props = inProps as ListItemDecoratorProps;

    const {
      component,
      className,
      children,
      slots = {},
      slotProps = {},
      ...other
    } = props;
    const parentOrientation = React.useContext(
      ListItemButtonOrientationContext,
    );

    const ownerState = {
      parentOrientation,
      ...props,
    };

    const classes = useUtilityClasses();
    const externalForwardedProps = { ...other, component, slots, slotProps };
    const [SlotRoot, rootProps] = useSlot("root", {
      ref,
      className: clsx(
        classes.root,
        className,
        parentOrientation === "vertical" && "tj-vertical",
      ),
      elementType: "span",
      externalForwardedProps,
      ownerState,
    });

    return <SlotRoot {...rootProps}>{children}</SlotRoot>;
  },
) as OverridableComponent<ListItemDecoratorTypeMap>;
export default ListItemDecorator;
