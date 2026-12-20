"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import ListProvider from "./ListProvider.js";
import GroupListContext from "./GroupListContext.js";
import { slotClasses } from "../internal/classes.js";
import type { MenuProps, MenuTypeMap, MenuOwnerState } from "./MenuProps.js";
import { useMenu, MenuProvider } from "../internal/useMenu/index.js";
import { ListActionTypes } from "../internal/useList/index.js";
import { Popper } from "../internal/Popper.js";
import { VariantColorProvider } from "../internal/variantColor.js";
import type { ListOwnerState } from "./ListProps.js";

const useUtilityClasses = (ownerState: MenuOwnerState) => {
  const { open, variant, color, size } = ownerState;
  const slots = {
    root: [
      "root",
      open && "expanded",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    listbox: ["listbox"],
  };

  return slotClasses("Menu", slots);
};

const Menu = React.forwardRef(function Menu(
  inProps,
  ref: React.ForwardedRef<HTMLUListElement>,
) {
  const props = inProps as MenuProps;

  const {
    actions,
    children,
    color = "neutral",
    component,
    disablePortal = false,
    keepMounted = false,
    id,
    invertedColors = false,
    onItemsChange,
    modifiers: modifiersProp,
    variant = "outlined",
    size = "md",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const { contextValue, getListboxProps, dispatch, open, triggerElement } =
    useMenu({
      onItemsChange,
      id,
      listboxRef: ref,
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
    disablePortal,
    invertedColors,
    color,
    variant,
    size,
    open,
    nesting: false,
    row: false,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const modifiers = React.useMemo(
    () => [
      {
        name: "offset",
        options: {
          offset: [0, 4],
        },
      },
      ...(modifiersProp || []),
    ],
    [modifiersProp],
  );

  const [Root, rootProps] = useSlot("root", {
    elementType: "ul",
    getSlotProps: getListboxProps,
    externalForwardedProps,

    ownerState: ownerState as MenuOwnerState & ListOwnerState,
    additionalProps: {
      anchorEl: triggerElement,
      open: open && triggerElement !== null,
      disablePortal,
      keepMounted,
      modifiers,
    },
    className: [
      classes.root,
      "tj-List-root tj-listScope tj-surface",
      invertedColors && "tj-inverted",
    ],
  });

  const MenuRoot: React.ElementType = slots.root || Popper;
  return (
    <MenuRoot
      {...rootProps}
      {...(!props.slots?.root && {
        slots: {
          root: Root,
        },
      })}
    >
      <MenuProvider value={contextValue}>
        {/* If `invertedColors` is true, let the children use their default variant */}
        <VariantColorProvider
          variant={invertedColors ? undefined : variant}
          color={color}
        >
          <GroupListContext.Provider value="menu">
            <ListProvider nested>{children}</ListProvider>
          </GroupListContext.Provider>
        </VariantColorProvider>
      </MenuProvider>
    </MenuRoot>
  );
}) as OverridableComponent<MenuTypeMap>;
export default Menu;
