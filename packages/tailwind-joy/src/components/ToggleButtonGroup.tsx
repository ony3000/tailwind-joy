"use client";
import * as React from "react";
import clsx from "clsx";
import {
  unstable_capitalize as capitalize,
  unstable_isMuiElement as isMuiElement,
} from "@mui/utils";
import type { OverrideProps, DefaultComponentProps } from "@mui/types";
import {
  useBreakpoints,
  responsive,
  spacing as space,
} from "../internal/responsive.js";
import useSlot from "../internal/useSlot.js";
import ButtonGroupContext from "./ButtonGroupContext.js";
import ToggleButtonGroupContext from "./ToggleButtonGroupContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ToggleButtonGroupProps,
  ToggleButtonGroupTypeMap,
  SupportedValue,
  ToggleButtonGroupOwnerState,
} from "./ToggleButtonGroupProps.js";
import type { DividerProps } from "./DividerProps.js";

interface InternalChangeEventHandler<Value> {
  (event: React.MouseEvent, value: Value | Array<Value> | null): void;
}
const useUtilityClasses = (ownerState: ToggleButtonGroupOwnerState<any>) => {
  const { size, variant, color, orientation } = ownerState;
  const slots = {
    root: [
      "root",
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("ToggleButtonGroup", slots);
};

const ToggleButtonGroup = React.forwardRef(function ToggleButtonGroup<
  TValue extends SupportedValue,
>(
  inProps: ToggleButtonGroupProps<TValue>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const props = inProps;

  const {
    buttonFlex,
    className,
    component = "div",
    disabled = false,
    size = "md",
    color = "neutral",
    variant = "outlined",
    children,
    onChange,
    orientation = "horizontal",
    slots = {},
    slotProps = {},
    spacing = 0,
    value,
    ...other
  } = props;

  const breakpoints = useBreakpoints();
  const ownerState = {
    ...props,
    buttonFlex,
    color,
    component,
    orientation,
    spacing,
    size,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-group",
      Boolean(buttonFlex) && "tj-flexButtons",
    ),
    elementType: "div",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      role: "group",
      style: {
        ...responsive(breakpoints, "groupGap", spacing, 0, space),
        ...responsive(breakpoints, "connected", spacing, 0, (v) =>
          /^0(?!\.)/.test(String(v)) ? 1 : 0,
        ),
        "--tj-buttonFlex": buttonFlex,
      },
    },
  });

  const buttonGroupContext = React.useMemo(
    () => ({ variant, color, size, disabled }),
    [variant, color, size, disabled],
  );

  const handleChange = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>, buttonValue: any) => {
      if (!onChange || buttonValue === undefined) {
        return;
      }
      if (Array.isArray(value)) {
        const set = new Set(value);
        if (set.has(buttonValue)) {
          set.delete(buttonValue);
        } else {
          set.add(buttonValue);
        }
        (onChange as InternalChangeEventHandler<TValue>)(
          event,
          Array.from(set),
        );
      } else {
        (onChange as InternalChangeEventHandler<TValue>)(
          event,
          value === buttonValue ? null : buttonValue,
        );
      }
    },
    [value, onChange],
  );

  const toggleButtonGroupContext = React.useMemo(
    () => ({
      onClick: (
        event: React.MouseEvent<HTMLButtonElement>,
        childValue: React.ButtonHTMLAttributes<HTMLButtonElement>["value"],
      ) => {
        if (!event.defaultPrevented) {
          handleChange(event, childValue);
        }
      },
      value,
    }),
    [handleChange, value],
  );

  return (
    <SlotRoot {...rootProps}>
      <ToggleButtonGroupContext.Provider value={toggleButtonGroupContext}>
        <ButtonGroupContext.Provider value={buttonGroupContext}>
          {React.Children.map(children, (child, index) => {
            if (!React.isValidElement(child)) {
              return child;
            }
            const extraProps: Record<string, any> = {};
            if (isMuiElement(child, ["Divider"])) {
              const childProps = child.props as DividerProps;
              extraProps.inset = childProps?.inset ?? "context";

              const dividerOrientation =
                orientation === "vertical" ? "horizontal" : "vertical";
              extraProps.orientation =
                childProps?.orientation ?? dividerOrientation;
              extraProps.role = "presentation";
              extraProps.component = "span";
            }

            if (index === 0) {
              extraProps["data-first-child"] = "";
            }
            if (index === React.Children.count(children) - 1) {
              extraProps["data-last-child"] = "";
            }
            return React.cloneElement(child, extraProps);
          })}
        </ButtonGroupContext.Provider>
      </ToggleButtonGroupContext.Provider>
    </SlotRoot>
  );
}) as ToggleButtonGroupComponent;
interface ToggleButtonGroupComponent {
  <TValue extends SupportedValue, C extends React.ElementType>(
    props: {
      /**
       * The component used for the root node.
       * Either a string to use a HTML element or a component.
       */
      component: C;
    } & OverrideProps<ToggleButtonGroupTypeMap<TValue>, C>,
  ): React.JSX.Element | null;
  <TValue extends SupportedValue>(
    props: DefaultComponentProps<ToggleButtonGroupTypeMap<TValue>>,
  ): React.JSX.Element | null;
  propTypes?: any;
}
export default ToggleButtonGroup;
