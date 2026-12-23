"use client";
import { forwardRef } from "react";
import type { OverridableComponent } from "@mui/types";
import type { BoxProps, BoxTypeMap } from "./BoxProps.js";

const Box = forwardRef(function Box(
  { component: Root = "div", ...props }: BoxProps,
  ref,
) {
  return <Root ref={ref} {...props} />;
}) as OverridableComponent<BoxTypeMap>;

export default Box;
