"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_useId as useId,
  unstable_capitalize as capitalize,
} from "@mui/utils";
import ListSubheaderContext from "./ListSubheaderContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ListSubheaderProps,
  ListSubheaderOwnerState,
  ListSubheaderTypeMap,
} from "./ListSubheaderProps.js";

const useUtilityClasses = (ownerState: ListSubheaderOwnerState) => {
  const { variant, color, sticky } = ownerState;
  const slots = {
    root: [
      "root",
      sticky && "sticky",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
  };

  return slotClasses("ListSubheader", slots);
};

const ListSubheader = React.forwardRef(function ListSubheader(inProps, ref) {
  const props = inProps as ListSubheaderProps;

  const {
    component,
    className,
    children,
    id: idOverride,
    sticky = false,
    variant,
    color,
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const id = useId(idOverride);
  const setSubheaderId = React.useContext(ListSubheaderContext);

  React.useEffect(() => {
    if (setSubheaderId) {
      setSubheaderId(id || "");
    }
  }, [setSubheaderId, id]);

  const ownerState = {
    instanceColor: inProps.color,
    ...props,
    id,
    sticky,
    variant,
    color: variant ? (color ?? "neutral") : color,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      variant && "tj-surface",
      color && "tj-tinted",
    ),
    elementType: "div",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      id,
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<ListSubheaderTypeMap>;
export default ListSubheader;
