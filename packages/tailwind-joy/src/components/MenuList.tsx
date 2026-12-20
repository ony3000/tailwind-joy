"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import ListProvider from "./ListProvider.js";
import GroupListContext from "./GroupListContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  MenuListProps,
  MenuListOwnerState,
  MenuListTypeMap,
} from "./MenuListProps.js";
import { useMenu, MenuProvider } from "../internal/useMenu/index.js";
import { ListActionTypes } from "../internal/useList/index.js";

const useUtilityClasses = (ownerState: MenuListOwnerState) => {
  const { variant, color, size } = ownerState;
  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("MenuList", slots);
};

const MenuList = React.forwardRef(function MenuList(inProps, ref) {
  const props = inProps as MenuListProps;

  const {
    actions,
    id: idProp,
    component,
    children,
    size = "md",
    variant = "outlined",
    color = "neutral",
    onItemsChange,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const {
    contextValue: menuContextValue,
    getListboxProps,
    dispatch,
  } = useMenu({
    listboxRef: ref,
    id: idProp,
    onItemsChange,
  });

  React.useImperativeHandle(
    actions,
    () => ({
      dispatch,
      resetHighlight: () =>
        dispatch({ type: ListActionTypes.resetHighlight, event: null }),
    }),
    [dispatch],
  );

  const ownerState = {
    ...props,
    variant,
    color,
    size,
    nesting: false,
    row: false,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "ul",
    getSlotProps: getListboxProps,
    externalForwardedProps,
    ownerState,
    className: [classes.root, "tj-List-root tj-listScope tj-surface"],
  });

  return (
    <SlotRoot {...rootProps}>
      <MenuProvider value={menuContextValue}>
        <GroupListContext.Provider value="menu">
          <ListProvider nested>{children}</ListProvider>
        </GroupListContext.Provider>
      </MenuProvider>
    </SlotRoot>
  );
}) as OverridableComponent<MenuListTypeMap>;
export default MenuList;
