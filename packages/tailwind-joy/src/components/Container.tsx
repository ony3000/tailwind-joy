"use client";
import { forwardRef } from "react";
import clsx from "clsx";
import { useBreakpoints } from "../internal/responsive.js";
import type { OverridableComponent } from "@mui/types";
import type { ContainerProps, ContainerTypeMap } from "./ContainerProps.js";

const Container = forwardRef(function Container(
  {
    component: Root = "div",
    className,
    disableGutters,
    fixed,
    maxWidth = "lg",
    ...props
  }: ContainerProps,
  ref,
) {
  const breakpoints = useBreakpoints();
  const limit = maxWidth === false ? -1 : breakpoints.indexOf(maxWidth);
  return (
    <Root
      ref={ref}
      className={clsx(
        "tj-Container-root",
        !disableGutters && "tj-gutters",
        fixed && "tj-fixed",
        limit >= 0 && "tj-max-" + limit,
        className,
      )}
      {...props}
    />
  );
}) as OverridableComponent<ContainerTypeMap>;

export default Container;
