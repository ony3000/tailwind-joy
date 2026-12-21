"use client";
import * as React from "react";
import clsx from "clsx";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import { useBreakpoints, responsive } from "../internal/responsive.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  SkeletonProps,
  SkeletonOwnerState,
  SkeletonTypeMap,
} from "./SkeletonProps.js";

const useUtilityClasses = (ownerState: SkeletonOwnerState) => {
  const { variant, level } = ownerState;

  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      level && `level${capitalize(level)}`,
    ],
  };

  return slotClasses("Skeleton", slots);
};

function dimension(value: number | string) {
  if (typeof value === "string") return value;
  return value > 0 && value <= 1 ? value * 100 + "%" : value + "px";
}
const Skeleton = React.forwardRef(function Skeleton(inProps, ref) {
  const props = inProps as SkeletonProps;

  const {
    className,
    component = "span",
    children,
    animation = "pulse",
    overlay = false,
    loading = true,
    variant = "overlay",
    level = variant === "text" ? "body-md" : "inherit",
    height,
    width,
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const externalForwardedProps = {
    ...other,
    component,
    slots,
    slotProps,
  };

  const breakpoints = useBreakpoints();
  const ownerState = {
    ...props,
    animation,
    component,
    level,
    loading,
    overlay,
    variant,
    width,
    height,
  };

  const classes = useUtilityClasses(ownerState);

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      animation && "tj-" + animation,
      width != null && "tj-width",
      height != null && "tj-height",
    ),
    additionalProps: {
      style: {
        ...(width != null &&
          responsive(breakpoints, "skeletonW", width, "auto", dimension)),
        ...(height != null &&
          responsive(breakpoints, "skeletonH", height, "auto", dimension)),
      },
    },
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  return loading ? (
    <SlotRoot {...rootProps}>{children}</SlotRoot>
  ) : (
    <React.Fragment>
      {React.Children.map(children, (child, index) =>
        index === 0 && React.isValidElement(child)
          ? React.cloneElement(child, { "data-first-child": "" } as Record<
              string,
              string
            >)
          : child,
      )}
    </React.Fragment>
  );
}) as OverridableComponent<SkeletonTypeMap>;
Object.assign(Skeleton, { muiName: "Skeleton" });
export default Skeleton;
