import * as React from "react";
import type { ChipProps } from "./ChipProps.js";

const ChipColorContext = React.createContext<
  Pick<ChipProps, "disabled" | "variant" | "color">
>({
  disabled: undefined,
  variant: undefined,
  color: undefined,
});

export default ChipColorContext;
