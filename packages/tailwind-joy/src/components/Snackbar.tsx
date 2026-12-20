"use client";
import * as React from "react";
import clsx from "clsx";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  SnackbarProps,
  SnackbarOwnerState,
  SnackbarTypeMap,
} from "./SnackbarProps.js";
import { ClickAwayListener } from "../internal/ClickAwayListener.js";
import { useSnackbar } from "../internal/useSnackbar/index.js";

const useUtilityClasses = (ownerState: SnackbarOwnerState) => {
  const { variant, color, size, anchorOrigin } = ownerState;

  const slots = {
    root: [
      "root",
      size && `size${capitalize(size)}`,
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
      `anchorOrigin${capitalize(anchorOrigin!.vertical)}${capitalize(anchorOrigin!.horizontal)}`,
    ],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
  };

  return slotClasses("Snackbar", slots);
};
const defaultAnchorOrigin = {
  vertical: "bottom",
  horizontal: "right",
} as const;
const Snackbar = React.forwardRef(function Snackbar(inProps, ref) {
  const props = inProps as SnackbarProps;

  const {
    anchorOrigin = defaultAnchorOrigin,
    animationDuration = 300,
    autoHideDuration = null,
    color = "neutral",
    children,
    className,
    component,
    disableWindowBlurListener = false,
    endDecorator,
    invertedColors = false,
    onBlur,
    onClose,
    onFocus,
    onMouseEnter,
    onMouseLeave,
    onUnmount,
    open,
    resumeHideDuration,
    size = "md",
    slots = {},
    slotProps,
    startDecorator,
    variant = "outlined",
    ...other
  } = props;

  // For animation
  const [exited, setExited] = React.useState(true);

  // `exiting` is a state for preventing click away event during exiting
  // because there is a case where the Snackbar is exiting and the user open a Snackbar again.
  // Without this state, the snack will open and close immediately since click away is called immediately after the click event.
  const [exiting, setExiting] = React.useState(false);

  // To call a function when the component is about to be unmounted.
  // Useful for preserving content in the Snackbar when undergoing exit animation.
  const unmountRef = React.useRef(onUnmount);
  unmountRef.current = onUnmount;

  React.useEffect(() => {
    if (open) {
      setExiting(false);
      setExited(false);
    } else {
      setExiting(true);
      const timer = setTimeout(() => {
        setExited(true);
        setExiting(false);
        unmountRef.current?.();
      }, animationDuration);
      return () => {
        clearTimeout(timer);
      };
    }
    return undefined;
  }, [open, animationDuration]);

  const ownerState = {
    ...props,
    anchorOrigin,
    autoHideDuration,
    color,
    animationDuration,
    disableWindowBlurListener,
    invertedColors,
    size,
    variant,
  };
  delete ownerState.onUnmount; // `on*` are considered as event handler which does not work with ClickAwayListener

  const classes = useUtilityClasses(ownerState);

  const { getRootProps, onClickAway } = useSnackbar(ownerState);

  const handleClickAway = (event: React.SyntheticEvent<any> | Event) => {
    if (!exiting) {
      onClickAway(event);
    }
  };

  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-surface",
      invertedColors && "tj-inverted",
      !open && "tj-exiting",
    ),
    additionalProps: {
      style: {
        "--tj-duration": animationDuration + "ms",
      } as React.CSSProperties,
    },
    elementType: "div",
    externalForwardedProps,
    getSlotProps: getRootProps,
    ownerState,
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

  const SlotClickAway = slots.clickAway || ClickAwayListener;

  // So we only render active snackbars.
  if (!open && exited) {
    return null;
  }

  return (
    <SlotClickAway
      onClickAway={handleClickAway}
      {...(typeof slotProps?.clickAway === "function"
        ? slotProps.clickAway(ownerState)
        : slotProps?.clickAway)}
    >
      <SlotRoot {...rootProps}>
        {startDecorator && (
          <SlotStartDecorator {...startDecoratorProps}>
            {startDecorator}
          </SlotStartDecorator>
        )}

        {children}
        {endDecorator && (
          <SlotEndDecorator {...endDecoratorProps}>
            {endDecorator}
          </SlotEndDecorator>
        )}
      </SlotRoot>
    </SlotClickAway>
  );
}) as OverridableComponent<SnackbarTypeMap>;
export default Snackbar;
