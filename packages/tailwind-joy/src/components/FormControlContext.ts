import * as React from "react";
import type { FormControlProps } from "./FormControlProps.js";

/**
 * @internal
 */
export type FormControlContextValue =
  | undefined
  | (Pick<
      FormControlProps,
      "error" | "disabled" | "required" | "color" | "size"
    > & {
      labelId: string;
      htmlFor: string | undefined;
      "aria-describedby": string | undefined;
      setHelperText: (node: null | HTMLElement) => void;
    });

const FormControlContext =
  React.createContext<FormControlContextValue>(undefined);

export default FormControlContext;
