"use client";
import * as React from "react";
import type {
  SupportedValue,
  ToggleButtonGroupProps,
} from "./ToggleButtonGroupProps.js";

interface ToggleButtonGroupContextType {
  onClick?: (
    event: React.MouseEvent<HTMLButtonElement>,
    childValue: React.ButtonHTMLAttributes<HTMLButtonElement>["value"],
  ) => void;
  value?: ToggleButtonGroupProps<SupportedValue>["value"];
}

const ToggleButtonGroupContext = React.createContext<
  ToggleButtonGroupContextType | undefined
>(undefined);

export default ToggleButtonGroupContext;
