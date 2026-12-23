"use client";
import * as React from "react";
import clsx from "clsx";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import NestedListContext from "./NestedListContext.js";
import ComponentListContext from "./ComponentListContext.js";
import GroupListContext from "./GroupListContext.js";
import ListProvider from "./ListProvider.js";
import RadioGroupContext from "./RadioGroupContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type { ListProps, ListOwnerState, ListTypeMap } from "./ListProps.js";

const useUtilityClasses = (ownerState: ListOwnerState) => {
  const { variant, color, size, nesting, orientation, instanceSize } =
    ownerState;
  const slots = {
    root: [
      "root",
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      !instanceSize && !nesting && size && `size${capitalize(size)}`,
      instanceSize && `size${capitalize(instanceSize)}`,
      nesting && "nesting",
    ],
  };

  return slotClasses("List", slots);
};

const List = React.forwardRef(function List(inProps, ref) {
  const nesting = React.useContext(NestedListContext);
  const group = React.useContext(GroupListContext);
  const radioGroupContext = React.useContext(RadioGroupContext);
  const props = inProps as ListProps;

  const {
    component,
    className,
    children,
    size: sizeProp,
    orientation = "vertical",
    wrap = false,
    marker,
    variant = "plain",
    color = "neutral",
    role: roleProp,
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const size = sizeProp || (inProps.size ?? "md");

  let role;
  if (group) {
    role = "group";
  }
  if (radioGroupContext) {
    role = "presentation";
  }
  if (roleProp) {
    role = roleProp;
  }

  const ownerState = {
    ...props,
    instanceSize: inProps.size,
    size,
    nesting,
    orientation,
    wrap,
    variant,
    color,
    role,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-surface",
      wrap && "tj-wrap",
      marker && "tj-marker",
    ),
    elementType: "ul",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      role,
      style: { "--_List-markerType": marker },
      "aria-labelledby": typeof nesting === "string" ? nesting : undefined,
    },
  });

  return (
    <SlotRoot {...rootProps}>
      <ComponentListContext.Provider
        value={`${typeof component === "string" ? component : ""}:${role || ""}`}
      >
        <ListProvider row={orientation === "horizontal"} wrap={wrap}>
          {children}
        </ListProvider>
      </ComponentListContext.Provider>
    </SlotRoot>
  );
}) as OverridableComponent<ListTypeMap>;
export default List;
