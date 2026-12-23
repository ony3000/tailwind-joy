"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_isMuiElement as isMuiElement,
} from "@mui/utils";
import { textColorStyle } from "../internal/textColor.js";
import ModalDialogVariantColorContext from "./ModalDialogVariantColorContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  TypographyProps,
  TypographyTypeMap,
  TypographyOwnerState,
} from "./TypographyProps.js";
import type { TypographySystem } from "../internal/types.js";

export const TypographyNestedContext = React.createContext(false);
export const TypographyInheritContext = React.createContext(false);
const useUtilityClasses = (ownerState: TypographyOwnerState) => {
  const { gutterBottom, noWrap, level, color, variant } = ownerState;

  const slots = {
    root: [
      "root",
      level,
      gutterBottom && "gutterBottom",
      noWrap && "noWrap",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
  };

  return slotClasses("Typography", slots);
};
const defaultVariantMapping: Partial<
  Record<keyof TypographySystem | "inherit", string>
> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  "title-lg": "p",
  "title-md": "p",
  "title-sm": "p",
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  "body-xs": "span",
  inherit: "p",
};

const Typography = React.forwardRef(function Typography(inProps, ref) {
  const { color: colorProp, textColor, ...props } = inProps as TypographyProps;

  const dialog = React.useContext(ModalDialogVariantColorContext);
  const nesting = React.useContext(TypographyNestedContext);
  const inheriting = React.useContext(TypographyInheritContext);

  const {
    component: componentProp,
    gutterBottom = false,
    noWrap = false,
    level: levelProp = "body-md",
    levelMapping = defaultVariantMapping,
    children,
    endDecorator,
    startDecorator,
    variant,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const color = colorProp ?? (variant ? "neutral" : undefined);

  const level = nesting || inheriting ? inProps.level || "inherit" : levelProp;

  const hasSkeleton = isMuiElement(children, ["Skeleton"]);
  const component =
    componentProp ||
    ((nesting
      ? "span"
      : levelMapping[level] ||
        defaultVariantMapping[level] ||
        "span") as React.ElementType);

  const ownerState = {
    ...props,
    level,
    component,
    color,
    gutterBottom,
    noWrap,
    nesting,
    variant,
    unstable_hasSkeleton: hasSkeleton,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      props.id && props.id === dialog?.titleId && "tj-modalTitle",
      props.id && props.id === dialog?.descriptionId && "tj-modalDescription",
      textColor && "tj-textColor",
      variant && "tj-surface",
      color && "tj-tinted",
      nesting && "tj-nested",
      hasSkeleton && "tj-placeholder",
      Boolean(startDecorator || endDecorator) && "tj-decorated",
    ],
    additionalProps: { style: textColorStyle(textColor) },
    elementType: "span",
    externalForwardedProps,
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

  return (
    <TypographyNestedContext.Provider value>
      <SlotRoot {...rootProps}>
        {startDecorator && (
          <SlotStartDecorator {...startDecoratorProps}>
            {startDecorator}
          </SlotStartDecorator>
        )}

        {hasSkeleton
          ? React.cloneElement(children as React.ReactElement<any>, {
              variant:
                (children as React.ReactElement<any>).props.variant || "inline",
            })
          : children}
        {endDecorator && (
          <SlotEndDecorator {...endDecoratorProps}>
            {endDecorator}
          </SlotEndDecorator>
        )}
      </SlotRoot>
    </TypographyNestedContext.Provider>
  );
}) as OverridableComponent<TypographyTypeMap>;
Object.assign(Typography, { muiName: "Typography" });
export default Typography;
