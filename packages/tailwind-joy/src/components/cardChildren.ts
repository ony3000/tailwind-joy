import * as React from "react";
import { unstable_isMuiElement as isMuiElement } from "@mui/utils";
import type { DividerProps } from "./DividerProps.js";

export function cardChildren(
  children: React.ReactNode,
  orientation: "vertical" | "horizontal",
) {
  const last = React.Children.count(children) - 1;
  return React.Children.map(children, (child, index) => {
    if (!React.isValidElement(child)) return child;
    const divider =
      isMuiElement(child, ["Divider"]) && (child.props as DividerProps);
    return React.cloneElement(child, {
      ...(divider && {
        inset: divider.inset ?? "context",
        orientation:
          divider.orientation ??
          (orientation === "vertical" ? "horizontal" : "vertical"),
      }),
      ...(index === 0 && { "data-first-child": "" }),
      ...(index === last && { "data-last-child": "" }),
    });
  });
}
