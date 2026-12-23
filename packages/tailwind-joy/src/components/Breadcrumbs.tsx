"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_isMuiElement as isMuiElement,
} from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  BreadcrumbsProps,
  BreadcrumbsOwnerState,
  BreadcrumbsTypeMap,
} from "./BreadcrumbsProps.js";
import { TypographyInheritContext } from "./Typography.js";

const useUtilityClasses = (ownerState: BreadcrumbsOwnerState) => {
  const { size } = ownerState;

  const slots = {
    root: ["root", size && `size${capitalize(size)}`],
    li: ["li"],
    ol: ["ol"],
    separator: ["separator"],
  };

  return slotClasses("Breadcrumbs", slots);
};

const Breadcrumbs = React.forwardRef(function Breadcrumbs(inProps, ref) {
  const props = inProps as BreadcrumbsProps;

  const {
    children,
    className,
    size = "md",
    separator = "/",
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    separator,
    size,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className),
    elementType: "nav",
    externalForwardedProps,
    ownerState,
  });

  const [SlotOl, olProps] = useSlot("ol", {
    className: classes.ol,
    elementType: "ol",
    externalForwardedProps,
    ownerState,
  });

  const [SlotLi, liProps] = useSlot("li", {
    className: classes.li,
    elementType: "li",
    externalForwardedProps,
    ownerState,
  });

  const [SlotSeparator, separatorProps] = useSlot("separator", {
    additionalProps: {
      "aria-hidden": true,
    },
    className: classes.separator,
    elementType: "li",
    externalForwardedProps,
    ownerState,
  });

  const allItems = (
    React.Children.toArray(children).filter((child) => {
      return React.isValidElement(child);
    }) as Array<React.ReactElement<any>>
  ).map((child, index) => (
    <SlotLi key={`child-${index}`} {...liProps}>
      {isMuiElement(child, ["Typography"])
        ? React.cloneElement(child, {
            component: child.props.component ?? "span",
          })
        : child}
    </SlotLi>
  ));

  return (
    <TypographyInheritContext.Provider value>
      <SlotRoot {...rootProps}>
        <SlotOl {...olProps}>
          {allItems.reduce(
            (
              acc: React.ReactNode[],
              current: React.ReactNode,
              index: number,
            ) => {
              if (index < allItems.length - 1) {
                acc = acc.concat(
                  current,
                  <SlotSeparator key={`separator-${index}`} {...separatorProps}>
                    {separator}
                  </SlotSeparator>,
                );
              } else {
                acc.push(current);
              }
              return acc;
            },
            [],
          )}
        </SlotOl>
      </SlotRoot>
    </TypographyInheritContext.Provider>
  );
}) as OverridableComponent<BreadcrumbsTypeMap>;
export default Breadcrumbs;
