"use client";
import * as React from "react";
import clsx from "clsx";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import RowListContext from "./RowListContext.js";
import ComponentListContext from "./ComponentListContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ListDividerProps,
  ListDividerOwnerState,
  ListDividerTypeMap,
} from "./ListDividerProps.js";

const useUtilityClasses = (ownerState: ListDividerOwnerState) => {
  const { orientation, inset } = ownerState;
  const slots = {
    root: [
      "root",
      orientation,
      // `insetContext` class is already produced by Divider
      inset && inset !== "context" && `inset${capitalize(inset)}`,
    ],
  };

  return slotClasses("ListDivider", slots);
};

const ListDivider = React.forwardRef(function ListDivider(inProps, ref) {
  const props = inProps as ListDividerProps;

  const row = React.useContext(RowListContext);
  const listComponent = React.useContext(ComponentListContext);

  const {
    component: componentProp,
    role: roleProp,
    className,
    children,
    inset = "context",
    orientation: orientationProp,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const [listElement] = listComponent?.split(":") || ["", ""];
  const component =
    componentProp ||
    (listElement && !listElement.match(/^(ul|ol|menu)$/) ? "div" : "li");
  const role = roleProp || (component === "li" ? "separator" : undefined);

  const orientation = orientationProp || (row ? "vertical" : "horizontal");
  const ownerState = {
    ...props,
    inset,
    row,
    orientation,
    component,
    role,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-Divider-root",
      row && "tj-row",
      Boolean(children) && "tj-withChildren",
      inset === "context" && "tj-insetContext",
    ),
    elementType: "li",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      role,
      ...(role === "separator" &&
        orientation === "vertical" && {
          // The implicit aria-orientation of separator is 'horizontal'
          // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/separator_role
          "aria-orientation": "vertical",
        }),
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<ListDividerTypeMap>;
export default ListDivider;
