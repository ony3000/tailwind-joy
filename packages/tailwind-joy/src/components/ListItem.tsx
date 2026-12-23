"use client";
import * as React from "react";
import clsx from "clsx";
import {
  unstable_capitalize as capitalize,
  unstable_isMuiElement as isMuiElement,
} from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import NestedListContext from "./NestedListContext.js";
import RowListContext from "./RowListContext.js";
import WrapListContext from "./WrapListContext.js";
import ComponentListContext from "./ComponentListContext.js";
import ListSubheaderContext from "./ListSubheaderContext.js";
import GroupListContext from "./GroupListContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ListItemProps,
  ListItemOwnerState,
  ListItemTypeMap,
} from "./ListItemProps.js";

const useUtilityClasses = (ownerState: ListItemOwnerState) => {
  const { sticky, nested, nesting, variant, color } = ownerState;
  const slots = {
    root: [
      "root",
      nested && "nested",
      nesting && "nesting",
      sticky && "sticky",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
    startAction: ["startAction"],
    endAction: ["endAction"],
  };

  return slotClasses("ListItem", slots);
};

const ListItem = React.forwardRef(function ListItem(inProps, ref) {
  const props = inProps as ListItemProps;

  const group = React.useContext(GroupListContext);
  const listComponent = React.useContext(ComponentListContext);
  const row = React.useContext(RowListContext);
  const wrap = React.useContext(WrapListContext);
  const nesting = React.useContext(NestedListContext);

  const {
    component: componentProp,
    className,
    children,
    nested = false,
    sticky = false,
    variant = "plain",
    color = "neutral",
    startAction,
    endAction,
    role: roleProp,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const [subheaderId, setSubheaderId] = React.useState("");

  const [listElement, listRole] = listComponent?.split(":") || ["", ""];
  const component =
    componentProp ||
    (listElement && !listElement.match(/^(ul|ol|menu)$/) ? "div" : undefined);

  let role = group === "menu" ? "none" : undefined;

  if (listComponent) {
    // ListItem can be used inside Menu to create nested menus, so it should have role="none"
    // https://www.w3.org/WAI/ARIA/apg/patterns/menubar/examples/menubar-navigation/
    role = { menu: "none", menubar: "none", group: "presentation" }[listRole];
  }
  if (roleProp) {
    role = roleProp;
  }

  const ownerState = {
    ...props,
    sticky,
    startAction,
    endAction,
    row,
    wrap,
    variant,
    color,
    nesting,
    nested,
    component,
    role,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    additionalProps: {
      role,
    },
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-surface",
      row && "tj-row",
      wrap && "tj-wrap",
      Boolean(startAction) && "tj-withStart",
      Boolean(endAction) && "tj-withEnd",
    ),
    elementType: "li",
    externalForwardedProps,
    ownerState,
  });

  const [SlotStartAction, startActionProps] = useSlot("startAction", {
    className: classes.startAction,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotEndAction, endActionProps] = useSlot("endAction", {
    className: classes.endAction,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return (
    <ListSubheaderContext.Provider value={setSubheaderId}>
      <NestedListContext.Provider value={nested ? subheaderId || true : false}>
        <SlotRoot {...rootProps}>
          {startAction && (
            <SlotStartAction {...startActionProps}>
              {startAction}
            </SlotStartAction>
          )}

          {React.Children.map(children, (child, index) =>
            React.isValidElement(child)
              ? React.cloneElement(child, {
                  // to let ListItem knows when to apply margin(Inline|Block)Start
                  ...(index === 0 && { "data-first-child": "" }),
                  ...(isMuiElement(child, ["ListItem"]) && {
                    // The ListItem of ListItem should not be 'li'
                    component:
                      (child.props as ListItemProps)?.component || "div",
                  }),
                })
              : child,
          )}

          {endAction && (
            <SlotEndAction {...endActionProps}>{endAction}</SlotEndAction>
          )}
        </SlotRoot>
      </NestedListContext.Provider>
    </ListSubheaderContext.Provider>
  );
}) as OverridableComponent<ListItemTypeMap>;
Object.assign(ListItem, { muiName: "ListItem" });
export default ListItem;
