"use client";
import * as React from "react";
import {
  unstable_ownerDocument as ownerDocument,
  unstable_useEnhancedEffect as useEnhancedEffect,
  unstable_useForkRef as useForkRef,
  unstable_useSlotProps as useSlotProps,
} from "@mui/utils";
import {
  createPopper,
  type Instance,
  type Modifier,
  type Placement,
  type State,
  type VirtualElement,
  type Options,
  type OptionsGeneric,
} from "@popperjs/core";
import { Portal, type PortalProps } from "./Portal.js";

function flipPlacement(
  placement?: PopperPlacementType,
  direction?: "ltr" | "rtl",
) {
  if (direction === "ltr") {
    return placement;
  }

  switch (placement) {
    case "bottom-end":
      return "bottom-start";
    case "bottom-start":
      return "bottom-end";
    case "top-end":
      return "top-start";
    case "top-start":
      return "top-end";
    default:
      return placement;
  }
}

function resolveAnchorEl(
  anchorEl:
    | VirtualElement
    | (() => VirtualElement)
    | HTMLElement
    | (() => HTMLElement)
    | null
    | undefined,
): HTMLElement | VirtualElement | null | undefined {
  return typeof anchorEl === "function" ? anchorEl() : anchorEl;
}

function isHTMLElement(
  element: HTMLElement | VirtualElement,
): element is HTMLElement {
  return (element as HTMLElement).nodeType !== undefined;
}

const defaultPopperOptions = {};

const PopperTooltip = React.forwardRef<HTMLDivElement, PopperTooltipProps>(
  function PopperTooltip(
    props: PopperTooltipProps,
    forwardedRef: React.ForwardedRef<HTMLDivElement>,
  ) {
    const {
      anchorEl,
      children,
      direction,
      disablePortal,
      modifiers,
      open,
      placement: initialPlacement,
      popperOptions,
      popperRef: popperRefProp,
      slotProps = {},
      slots = {},
      TransitionProps,

      ownerState: _ownerState,
      ...other
    } = props;

    const tooltipRef = React.useRef<HTMLElement>(null);
    const ownRef = useForkRef(tooltipRef, forwardedRef);

    const popperRef = React.useRef<Instance | null>(null);
    const handlePopperRef = useForkRef(popperRef, popperRefProp);
    const handlePopperRefRef = React.useRef(handlePopperRef);
    useEnhancedEffect(() => {
      handlePopperRefRef.current = handlePopperRef;
    }, [handlePopperRef]);
    React.useImperativeHandle(popperRefProp, () => popperRef.current!, []);

    const rtlPlacement = flipPlacement(initialPlacement, direction);
    /**
     * placement initialized from prop but can change during lifetime if modifiers.flip.
     * modifiers.flip is essentially a flip for controlled/uncontrolled behavior
     */
    const [placement, setPlacement] = React.useState<Placement | undefined>(
      rtlPlacement,
    );
    const [resolvedAnchorElement, setResolvedAnchorElement] = React.useState<
      HTMLElement | VirtualElement | null | undefined
    >(resolveAnchorEl(anchorEl));

    React.useEffect(() => {
      if (popperRef.current) {
        popperRef.current.forceUpdate();
      }
    });

    React.useEffect(() => {
      if (anchorEl) {
        setResolvedAnchorElement(resolveAnchorEl(anchorEl));
      }
    }, [anchorEl]);

    useEnhancedEffect(() => {
      if (!resolvedAnchorElement || !open) {
        return undefined;
      }

      const handlePopperUpdate = (data: State) => {
        setPlacement(data.placement);
      };

      let popperModifiers: Partial<Modifier<any, any>>[] = [
        {
          name: "preventOverflow",
          options: {
            altBoundary: disablePortal,
          },
        },
        {
          name: "flip",
          options: {
            altBoundary: disablePortal,
          },
        },
        {
          name: "onUpdate",
          enabled: true,
          phase: "afterWrite",
          fn: ({ state }) => {
            handlePopperUpdate(state);
          },
        },
      ];

      if (modifiers != null) {
        popperModifiers = popperModifiers.concat(modifiers);
      }
      if (popperOptions && popperOptions.modifiers != null) {
        popperModifiers = popperModifiers.concat(popperOptions.modifiers);
      }

      const popper = createPopper(resolvedAnchorElement, tooltipRef.current!, {
        placement: rtlPlacement,
        ...popperOptions,
        modifiers: popperModifiers,
      });

      handlePopperRefRef.current!(popper);

      return () => {
        popper.destroy();
        handlePopperRefRef.current!(null);
      };
    }, [
      resolvedAnchorElement,
      disablePortal,
      modifiers,
      open,
      popperOptions,
      rtlPlacement,
    ]);

    const childProps: PopperChildrenProps = { placement: placement! };

    if (TransitionProps !== null) {
      childProps.TransitionProps = TransitionProps;
    }

    const Root = slots.root ?? "div";

    const rootProps = useSlotProps({
      elementType: Root,
      externalSlotProps: slotProps.root,
      externalForwardedProps: other,
      additionalProps: {
        role: "tooltip",
        ref: ownRef,
      },
      ownerState: props,
    });

    return (
      <Root {...rootProps}>
        {typeof children === "function" ? children(childProps) : children}
      </Root>
    );
  },
);

const Popper = React.forwardRef<HTMLDivElement, PopperProps>(function Popper(
  props: PopperProps,
  forwardedRef: React.ForwardedRef<HTMLDivElement>,
) {
  const {
    anchorEl,
    children,
    container: containerProp,
    direction = "ltr",
    disablePortal = false,
    keepMounted = false,
    modifiers,
    open,
    placement = "bottom",
    popperOptions = defaultPopperOptions,
    popperRef,
    style,
    transition = false,
    slotProps = {},
    slots = {},
    ...other
  } = props;

  const [exited, setExited] = React.useState(true);

  const handleEnter = () => {
    setExited(false);
  };

  const handleExited = () => {
    setExited(true);
  };

  if (!keepMounted && !open && (!transition || exited)) {
    return null;
  }

  // If the container prop is provided, use that
  // If the anchorEl prop is provided, use its parent body element as the container
  // If neither are provided let the Modal take care of choosing the container
  let container;
  if (containerProp) {
    container = containerProp;
  } else if (anchorEl) {
    const resolvedAnchorEl = resolveAnchorEl(anchorEl);
    container =
      resolvedAnchorEl && isHTMLElement(resolvedAnchorEl)
        ? ownerDocument(resolvedAnchorEl).body
        : ownerDocument(null).body;
  }
  const display =
    !open && keepMounted && (!transition || exited) ? "none" : undefined;
  const transitionProps: PopperTransitionProps | undefined = transition
    ? {
        in: open,
        onEnter: handleEnter,
        onExited: handleExited,
      }
    : undefined;

  return (
    <Portal disablePortal={disablePortal} container={container}>
      <PopperTooltip
        anchorEl={anchorEl}
        direction={direction}
        disablePortal={disablePortal}
        modifiers={modifiers}
        ref={forwardedRef}
        open={transition ? !exited : open}
        placement={placement}
        popperOptions={popperOptions}
        popperRef={popperRef}
        slotProps={slotProps}
        slots={slots}
        {...other}
        style={{
          // Prevents scroll issue, waiting for Popper.js to add this style once initiated.
          position: "fixed",
          // Fix Popper.js display issue
          top: 0,
          left: 0,
          display,
          ...style,
        }}
        TransitionProps={transitionProps}
      >
        {children}
      </PopperTooltip>
    </Portal>
  );
});

export { Popper };

export type PopperPlacementType = Options["placement"];

export interface PopperRootSlotPropsOverrides {}

export interface PopperTransitionProps {
  in: boolean;
  onEnter: () => void;
  onExited: () => void;
}

export interface PopperChildrenProps {
  placement: PopperPlacementType;
  TransitionProps?: PopperTransitionProps;
}

export interface PopperOwnProps {
  /**
   * An HTML element, [virtualElement](https://popper.js.org/docs/v2/virtual-elements/),
   * or a function that returns either.
   * It's used to set the position of the popper.
   * The return value will passed as the reference object of the Popper instance.
   */
  anchorEl?:
    | null
    | VirtualElement
    | HTMLElement
    | (() => HTMLElement)
    | (() => VirtualElement);
  /**
   * Popper render function or node.
   */
  children?:
    | React.ReactNode
    | ((props: PopperChildrenProps) => React.ReactNode);
  /**
   * An HTML element or function that returns one.
   * The `container` will have the portal children appended to it.
   *
   * You can also provide a callback, which is called in a React layout effect.
   * This lets you set the container from a ref, and also makes server-side rendering possible.
   *
   * By default, it uses the body of the top-level document object,
   * so it's simply `document.body` most of the time.
   */
  container?: PortalProps["container"];
  /**
   * Direction of the text.
   * @default 'ltr'
   */
  direction?: "ltr" | "rtl";
  /**
   * The `children` will be under the DOM hierarchy of the parent component.
   * @default false
   */
  disablePortal?: PortalProps["disablePortal"];
  /**
   * Always keep the children in the DOM.
   * This prop can be useful in SEO situation or
   * when you want to maximize the responsiveness of the Popper.
   * @default false
   */
  keepMounted?: boolean;
  /**
   * Popper.js is based on a "plugin-like" architecture,
   * most of its features are fully encapsulated "modifiers".
   *
   * A modifier is a function that is called each time Popper.js needs to
   * compute the position of the popper.
   * For this reason, modifiers should be very performant to avoid bottlenecks.
   * To learn how to create a modifier, [read the modifiers documentation](https://popper.js.org/docs/v2/modifiers/).
   */
  modifiers?: Options["modifiers"];
  /**
   * If `true`, the component is shown.
   */
  open: boolean;
  /**
   * Popper placement.
   * @default 'bottom'
   */
  placement?: PopperPlacementType;
  /**
   * Options provided to the [`Popper.js`](https://popper.js.org/docs/v2/constructors/#options) instance.
   * @default {}
   */
  popperOptions?: Partial<OptionsGeneric<any>>;
  /**
   * A ref that points to the used popper instance.
   */
  popperRef?: React.Ref<Instance>;
  /**
   * The props used for each slot inside the Popper.
   * @default {}
   */
  slotProps?: {
    root?:
      | React.ComponentPropsWithRef<"div">
      | ((state: PopperOwnerState) => React.ComponentPropsWithRef<"div">);
  };
  /**
   * The components used for each slot inside the Popper.
   * Either a string to use a HTML element or a component.
   * @default {}
   */
  slots?: PopperSlots;
  /**
   * Help supporting a react-transition-group/Transition component.
   * @default false
   */
  transition?: boolean;
}

export interface PopperSlots {
  /**
   * The component that renders the root.
   * @default 'div'
   */
  root?: React.ElementType;
}

export type PopperOwnerState = PopperOwnProps;

export type PopperProps = PopperOwnProps &
  Omit<React.ComponentPropsWithRef<"div">, "children">;
type PopperTooltipProps = Omit<
  PopperProps,
  "container" | "keepMounted" | "transition"
> & { TransitionProps?: PopperTransitionProps; ownerState?: unknown };
