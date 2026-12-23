"use client";
import * as React from "react";
import clsx from "clsx";
import { useBreakpoints } from "../internal/responsive.js";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useId as useId,
} from "@mui/utils";
import ModalDialogSizeContext from "./ModalDialogSizeContext.js";
import ModalDialogVariantColorContext from "./ModalDialogVariantColorContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ModalDialogProps,
  ModalDialogOwnerState,
  ModalDialogTypeMap,
} from "./ModalDialogProps.js";
import { cardChildren } from "./cardChildren.js";

const useUtilityClasses = (ownerState: ModalDialogOwnerState) => {
  const { variant, color, size, layout } = ownerState;

  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
      layout && `layout${capitalize(layout)}`,
    ],
  };

  return slotClasses("ModalDialog", slots);
};

const ModalDialog = React.forwardRef(function ModalDialog(inProps, ref) {
  const props = inProps as ModalDialogProps;

  const {
    className,
    children,
    invertedColors = false,
    orientation = "vertical",
    color = "neutral",
    component = "div",
    variant = "outlined",
    size = "md",
    layout = "center",
    maxWidth,
    minWidth,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const breakpoints: readonly (string | null)[] = useBreakpoints();
  function dialogWidth(value?: string | number) {
    if (typeof value === "number") return value + "px";
    if (value == null) return;
    const index = breakpoints.indexOf(value);
    return index < 0 ? value : `var(--tj-breakpoint-${index})`;
  }

  const ownerState = {
    ...props,
    color,
    component,
    maxWidth,
    minWidth,
    layout,
    size,
    variant,
    invertedColors,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const labelledBy = useId();
  const describedBy = useId();
  const titleId = props["aria-labelledby"];
  const descriptionId = props["aria-describedby"];
  const contextValue = React.useMemo(
    () => ({ variant, color, labelledBy, describedBy, titleId, descriptionId }),
    [color, variant, labelledBy, describedBy, titleId, descriptionId],
  );

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-Card-root tj-surface",
      "tj-" + orientation,
      invertedColors && "tj-inverted",
    ),
    elementType: "div",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      role: "dialog",
      style: {
        "--ModalDialog-minWidth": dialogWidth(minWidth),
        "--ModalDialog-maxWidth": dialogWidth(maxWidth),
      } as React.CSSProperties,
      "aria-modal": "true",
      "aria-labelledby": labelledBy,
      "aria-describedby": describedBy,
    },
  });

  return (
    <ModalDialogSizeContext.Provider value={size}>
      <ModalDialogVariantColorContext.Provider value={contextValue}>
        <SlotRoot {...rootProps}>
          {cardChildren(children, orientation)}
        </SlotRoot>
      </ModalDialogVariantColorContext.Provider>
    </ModalDialogSizeContext.Provider>
  );
}) as OverridableComponent<ModalDialogTypeMap>;
export default ModalDialog;
