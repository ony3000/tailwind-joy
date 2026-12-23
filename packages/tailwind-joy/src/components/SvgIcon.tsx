"use client";
import clsx from "clsx";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  SvgIconProps,
  SvgIconTypeMap,
  SvgIconOwnerState,
} from "./SvgIconProps.js";

const useUtilityClasses = (ownerState: SvgIconOwnerState) => {
  const { color, size, fontSize } = ownerState;

  const slots = {
    root: [
      "root",
      color && color !== "inherit" && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
      fontSize && `fontSize${capitalize(fontSize)}`,
    ],
  };

  return slotClasses("SvgIcon", slots);
};

const SvgIcon = React.forwardRef(function SvgIcon(inProps, ref) {
  const props = inProps as SvgIconProps;

  const {
    children,
    className,
    color,
    component = "svg",
    fontSize,
    htmlColor,
    inheritViewBox = false,
    titleAccess,
    viewBox = "0 0 24 24",
    size = "md",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const hasSvgAsChild =
    React.isValidElement(children) && children.type === "svg";

  const ownerState = {
    ...props,
    color,
    component,
    size,
    instanceSize: inProps.size,
    fontSize,
    instanceFontSize: inProps.fontSize,
    inheritViewBox,
    viewBox,
    hasSvgAsChild,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      inProps.size && "tj-explicitSize",
      hasSvgAsChild && "tj-childSvg",
      !htmlColor &&
        (color === "inherit"
          ? "tj-inherit"
          : color
            ? "tj-tinted"
            : "tj-defaultColor"),
    ),
    elementType: "svg",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      color: htmlColor,
      focusable: false,
      ...(titleAccess && { role: "img" }),
      ...(!titleAccess && { "aria-hidden": true }),
      ...(!inheritViewBox && { viewBox }),
      ...(hasSvgAsChild &&
        (children.props as Omit<React.SVGProps<SVGSVGElement>, "ref">)),
    },
  });

  return (
    <SlotRoot {...rootProps}>
      {hasSvgAsChild
        ? (children.props as React.SVGProps<SVGSVGElement>).children
        : children}
      {titleAccess ? <title>{titleAccess}</title> : null}
    </SlotRoot>
  );
}) as OverridableComponent<SvgIconTypeMap>;
export default SvgIcon;
