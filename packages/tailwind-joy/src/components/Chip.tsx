"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useId as useId,
} from "@mui/utils";
import ChipContext from "./ChipContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses, palette } from "../internal/classes.js";
import type { ChipProps, ChipOwnerState, ChipTypeMap } from "./ChipProps.js";
import { useButton } from "../internal/useButton.js";
import { VariantColorProvider } from "../internal/variantColor.js";

const useUtilityClasses = (ownerState: ChipOwnerState) => {
  const { disabled, size, color, clickable, variant, focusVisible } =
    ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
      variant && `variant${capitalize(variant)}`,
      clickable && "clickable",
    ],
    action: ["action", disabled && "disabled", focusVisible && "focusVisible"],
    label: ["label", size && `label${capitalize(size)}`],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
  };

  return slotClasses("Chip", slots);
};

const Chip = React.forwardRef(function Chip(inProps, ref) {
  const props = inProps as ChipProps;
  const {
    children,
    className,
    color = "neutral",
    onClick,
    disabled = false,
    size = "md",
    variant = "soft",
    startDecorator,
    endDecorator,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const clickable = !!onClick || !!slotProps.action;
  const ownerState: ChipOwnerState = {
    ...props,
    disabled,
    size,
    color,
    variant,
    clickable,
    focusVisible: false,
  };

  const resolvedActionProps =
    typeof slotProps.action === "function"
      ? slotProps.action(ownerState)
      : slotProps.action;
  const actionRef = React.useRef<HTMLElement>(null);
  const { focusVisible, getRootProps } = useButton({
    ...resolvedActionProps,
    disabled,
    rootRef: actionRef,
  });

  ownerState.focusVisible = focusVisible;

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className, !clickable && "tj-surface"),
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotLabel, labelProps] = useSlot("label", {
    className: classes.label,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const id = useId(labelProps.id);

  const [SlotAction, actionProps] = useSlot("action", {
    className: [
      classes.action,
      palette(ownerState),
      "tj-surface tj-interactive tj-focus",
    ],
    elementType: "button",
    externalForwardedProps,
    ownerState,
    getSlotProps: getRootProps,
    additionalProps: {
      "aria-labelledby": id,

      onClick,
    },
  });

  const [SlotStartDecorator, startDecoratorProps] = useSlot("startDecorator", {
    className: classes.startDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotEndDecorator, endDecoratorProps] = useSlot("endDecorator", {
    className: classes.endDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const chipContextValue = React.useMemo(() => ({ disabled }), [disabled]);

  return (
    <ChipContext.Provider value={chipContextValue}>
      <VariantColorProvider variant={variant} color={color}>
        <SlotRoot {...rootProps}>
          {clickable && <SlotAction {...actionProps} />}

          {/* label is always the first element for integrating with other controls, for example Checkbox, Radio. Use CSS order to rearrange position */}
          <SlotLabel {...labelProps} id={id}>
            {children}
          </SlotLabel>
          {startDecorator && (
            <SlotStartDecorator {...startDecoratorProps}>
              {startDecorator}
            </SlotStartDecorator>
          )}

          {endDecorator && (
            <SlotEndDecorator {...endDecoratorProps}>
              {endDecorator}
            </SlotEndDecorator>
          )}
        </SlotRoot>
      </VariantColorProvider>
    </ChipContext.Provider>
  );
}) as OverridableComponent<ChipTypeMap>;
export default Chip;
