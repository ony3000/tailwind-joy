import * as React from "react";
import type { RadioProps } from "./RadioProps.js";

const RadioGroupContext = React.createContext<
  | undefined
  | (Pick<RadioProps, "size" | "disableIcon" | "overlay"> & {
      orientation?: "horizontal" | "vertical";
      name?: string;
      value?: unknown;
      onChange?: React.ChangeEventHandler<HTMLInputElement>;
    })
>(undefined);

export default RadioGroupContext;
