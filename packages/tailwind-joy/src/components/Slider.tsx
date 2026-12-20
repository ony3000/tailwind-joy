"use client";
import * as React from "react";
import clsx from "clsx";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  SliderProps,
  SliderTypeMap,
  SliderOwnerState,
} from "./SliderProps.js";
import { useSlider, valueToPercent } from "../internal/useSlider.js";

function Identity(x: number) {
  return x;
}
const useUtilityClasses = (ownerState: SliderOwnerState) => {
  const {
    disabled,
    dragging,
    marked,
    orientation,
    track,
    variant,
    color,
    size,
  } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      dragging && "dragging",
      marked && "marked",
      orientation === "vertical" && "vertical",
      track === "inverted" && "trackInverted",
      track === false && "trackFalse",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    rail: ["rail"],
    track: ["track"],
    thumb: ["thumb", disabled && "disabled"],
    input: ["input"],
    mark: ["mark"],
    markActive: ["markActive"],
    markLabel: ["markLabel"],
    markLabelActive: ["markLabelActive"],
    valueLabel: ["valueLabel"],
    valueLabelOpen: ["valueLabelOpen"],
    active: ["active"],
    focusVisible: ["focusVisible"],
  };

  return slotClasses("Slider", slots);
};

const Slider = React.forwardRef(function Slider(inProps, ref) {
  const props = inProps as SliderProps;

  const {
    "aria-label": ariaLabel,
    "aria-valuetext": ariaValuetext,
    className,
    classes: classesProp,
    disableSwap = false,
    disabled = false,
    defaultValue,
    getAriaLabel,
    getAriaValueText,
    marks: marksProp = false,
    max = 100,
    min = 0,
    name,
    onChange,
    onChangeCommitted,
    onMouseDown,
    orientation = "horizontal",
    shiftStep = 10,
    scale = Identity,
    step = 1,
    tabIndex,
    track = "normal",
    value: valueProp,
    valueLabelDisplay = "off",
    valueLabelFormat = Identity,
    isRtl = false,
    color = "primary",
    size = "md",
    variant = "solid",
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    marks: marksProp,
    classes: classesProp,
    disabled,
    defaultValue,
    disableSwap,
    isRtl,
    max,
    min,
    orientation,
    shiftStep,
    scale,
    step,
    track,
    valueLabelDisplay,
    valueLabelFormat,
    color,
    size,
    variant,
  } as SliderOwnerState;

  const {
    axisProps,
    getRootProps,
    getHiddenInputProps,
    getThumbProps,
    open,
    active,
    axis,
    focusedThumbIndex,
    range,
    dragging,
    marks,
    values,
    trackOffset,
    trackLeap,
    getThumbStyle,
  } = useSlider({ ...ownerState, rootRef: ref });

  ownerState.marked = marks.length > 0 && marks.some((mark) => mark.label);
  ownerState.dragging = dragging;

  const trackStyle = {
    ...axisProps[axis].offset(trackOffset),
    ...axisProps[axis].leap(trackLeap),
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className),
    elementType: "span",
    externalForwardedProps,
    getSlotProps: getRootProps,
    ownerState,
  });

  const [SlotRail, railProps] = useSlot("rail", {
    className: classes.rail,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotTrack, trackProps] = useSlot("track", {
    additionalProps: {
      style: trackStyle,
    },
    className: classes.track,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotMark, markProps] = useSlot("mark", {
    className: classes.mark,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotMarkLabel, markLabelProps] = useSlot("markLabel", {
    className: classes.markLabel,
    elementType: "span",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      "aria-hidden": true,
    },
  });

  const [SlotThumb, thumbProps] = useSlot("thumb", {
    className: classes.thumb,
    elementType: "span",
    externalForwardedProps,
    getSlotProps: getThumbProps,
    ownerState,
  });

  const [SlotInput, inputProps] = useSlot("input", {
    className: classes.input,
    elementType: "input",
    externalForwardedProps,
    getSlotProps: getHiddenInputProps,
    ownerState,
  });

  const [SlotValueLabel, valueLabelProps] = useSlot("valueLabel", {
    className: classes.valueLabel,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      <SlotRail {...railProps} />
      <SlotTrack {...trackProps} />
      {marks
        .filter((mark) => mark.value >= min && mark.value <= max)
        .map((mark, index) => {
          const percent = valueToPercent(mark.value, min, max);
          const style = axisProps[axis].offset(percent);

          let markActive;
          if (track === false) {
            markActive = values.includes(mark.value);
          } else {
            markActive =
              (track === "normal" &&
                (range
                  ? mark.value >= values[0] &&
                    mark.value <= values[values.length - 1]
                  : mark.value <= values[0])) ||
              (track === "inverted" &&
                (range
                  ? mark.value <= values[0] ||
                    mark.value >= values[values.length - 1]
                  : mark.value >= values[0]));
          }

          return (
            <React.Fragment key={mark.value}>
              <SlotMark
                data-index={index}
                {...markProps}
                {...(typeof SlotMark !== "string" && {
                  ownerState: { ...markProps.ownerState, percent },
                })}
                style={{ ...style, ...markProps.style }}
                className={clsx(markProps.className, {
                  [classes.markActive]: markActive,
                  "tj-min": percent === 0,
                  "tj-max": percent === 100,
                })}
              />
              {mark.label != null ? (
                <SlotMarkLabel
                  data-index={index}
                  {...markLabelProps}
                  style={{ ...style, ...markLabelProps.style }}
                  className={clsx(classes.markLabel, markLabelProps.className, {
                    [classes.markLabelActive]: markActive,
                  })}
                >
                  {mark.label}
                </SlotMarkLabel>
              ) : null}
            </React.Fragment>
          );
        })}
      {values.map((value, index) => {
        const percent = valueToPercent(value, min, max);
        const style = axisProps[axis].offset(percent);
        return (
          <SlotThumb
            key={index}
            data-index={index}
            {...thumbProps}
            className={clsx(thumbProps.className, {
              [classes.active]: active === index,
              [classes.focusVisible]: focusedThumbIndex === index,
            })}
            style={{
              ...style,
              ...getThumbStyle(index),
              ...thumbProps.style,
            }}
          >
            <SlotInput
              data-index={index}
              aria-label={getAriaLabel ? getAriaLabel(index) : ariaLabel}
              aria-valuenow={scale(value)}
              aria-valuetext={
                getAriaValueText
                  ? getAriaValueText(scale(value), index)
                  : ariaValuetext
              }
              value={values[index]}
              {...inputProps}
            />
            {valueLabelDisplay !== "off" ? (
              <SlotValueLabel
                {...valueLabelProps}
                className={clsx(valueLabelProps.className, {
                  [classes.valueLabelOpen]:
                    open === index ||
                    active === index ||
                    valueLabelDisplay === "on",
                })}
              >
                {typeof valueLabelFormat === "function"
                  ? valueLabelFormat(scale(value), index)
                  : valueLabelFormat}
              </SlotValueLabel>
            ) : null}
          </SlotThumb>
        );
      })}
    </SlotRoot>
  );
}) as OverridableComponent<SliderTypeMap>;
export default Slider;
