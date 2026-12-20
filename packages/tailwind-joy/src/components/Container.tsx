"use client";
import { forwardRef } from "react";
import clsx from "clsx";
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
  return (
    <Root
      ref={ref}
      className={clsx(
        "tj-Container-root",
        !disableGutters && "tj-gutters",
        fixed && "tj-fixed",
        maxWidth && "tj-max-" + maxWidth,
        className,
      )}
      {...props}
    />
  );
}) as OverridableComponent<ContainerTypeMap>;

export default Container;
