import * as React from "react";
import type { ButtonGroupProps } from "./ButtonGroupProps.js";

interface IButtonGroupContext {
  color?: ButtonGroupProps["color"];
  variant?: ButtonGroupProps["variant"];
  size?: ButtonGroupProps["size"];
  disabled?: boolean;
}

const ButtonGroupContext = React.createContext<IButtonGroupContext>({});

export default ButtonGroupContext;
