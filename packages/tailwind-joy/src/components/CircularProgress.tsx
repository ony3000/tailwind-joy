"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  CircularProgressProps,
  CircularProgressOwnerState,
  CircularProgressTypeMap,
} from "./CircularProgressProps.js";

const useUtilityClasses = (ownerState: CircularProgressOwnerState) => {
  const { determinate, color, variant, size } = ownerState;

  const slots = {
    root: [
      "root",
      determinate && "determinate",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
      size && `size${capitalize(size)}`,
    ],
    svg: ["svg"],
    track: ["track"],
    progress: ["progress"],
  };

  return slotClasses("CircularProgress", slots);
};

const CircularProgress = React.forwardRef(
  function CircularProgress(inProps, ref) {
    const props = inProps as CircularProgressProps;

    const {
      children,
      className,
      color = "primary",
      size = "md",
      variant = "soft",
      thickness,
      determinate = false,
      value = determinate ? 0 : 25, // `25` is the 1/4 of the circle.
      component,
      slots = {},
      slotProps = {},
      ...other
    } = props;

    const ownerState = {
      ...props,
      color,
      size,
      variant,
      thickness,
      value,
      determinate,
      instanceSize: inProps.size,
    };

    const classes = useUtilityClasses(ownerState);
    const externalForwardedProps = { ...other, component, slots, slotProps };

    const [SlotRoot, rootProps] = useSlot("root", {
      ref,
      className: clsx(
        classes.root,
        className,
        Boolean(children) && "tj-withChildren",
        inProps.size && "tj-explicitSize",
      ),
      elementType: "span",
      externalForwardedProps,
      ownerState,
      additionalProps: {
        role: "progressbar",
        style: {
          // Setting this CSS variable via inline-style
          // prevents the generation of new CSS every time
          // `value` prop updates
          "--CircularProgress-percent": value,
          ...(thickness && {
            "--_track-thickness": `${thickness}px`,
            "--_progress-thickness": `${thickness}px`,
          }),
        },
        ...(value &&
          determinate && {
            "aria-valuenow":
              typeof value === "number"
                ? Math.round(value)
                : Math.round(Number(value || 0)),
          }),
      },
    });

    const [SlotSvg, svgProps] = useSlot("svg", {
      className: classes.svg,
      elementType: "svg",
      externalForwardedProps,
      ownerState,
    });

    const [SlotTrack, trackProps] = useSlot("track", {
      className: classes.track,
      elementType: "circle",
      externalForwardedProps,
      ownerState,
    });

    const [SlotProgress, progressProps] = useSlot("progress", {
      className: classes.progress,
      elementType: "circle",
      externalForwardedProps,
      ownerState,
    });

    return (
      <SlotRoot {...rootProps}>
        <SlotSvg {...svgProps}>
          <SlotTrack {...trackProps} />
          <SlotProgress {...progressProps} />
        </SlotSvg>
        {children}
      </SlotRoot>
    );
  },
) as OverridableComponent<CircularProgressTypeMap>;
export default CircularProgress;
