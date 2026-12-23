"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  AspectRatioProps,
  AspectRatioOwnerState,
  AspectRatioTypeMap,
} from "./AspectRatioProps.js";

const useUtilityClasses = (ownerState: AspectRatioOwnerState) => {
  const { variant, color } = ownerState;
  const slots = {
    root: ["root"],
    content: [
      "content",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
    ],
  };

  return slotClasses("AspectRatio", slots);
};

const AspectRatio = React.forwardRef(function AspectRatio(inProps, ref) {
  const props = inProps as AspectRatioProps;

  const {
    children,
    ratio = "16 / 9",
    minHeight,
    maxHeight,
    objectFit = "cover",
    color = "neutral",
    variant = "soft",
    component,
    flex = false,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    flex,
    minHeight,
    maxHeight,
    objectFit,
    ratio,
    color,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [classes.root, flex && "tj-flex"],
    additionalProps: {
      style: {
        "--tj-ratio": ratio,
        "--tj-fit": objectFit,
        "--tj-minHeight":
          typeof minHeight === "number" ? `${minHeight}px` : minHeight,
        "--tj-maxHeight":
          typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
      },
    },
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotContent, contentProps] = useSlot("content", {
    className: [classes.content, "tj-surface"],
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      <SlotContent {...contentProps}>
        {React.Children.map(children, (child, index) =>
          index === 0 && React.isValidElement(child)
            ? React.cloneElement(child, { "data-first-child": "" } as Record<
                string,
                string
              >)
            : child,
        )}
      </SlotContent>
    </SlotRoot>
  );
}) as OverridableComponent<AspectRatioTypeMap>;
export default AspectRatio;
