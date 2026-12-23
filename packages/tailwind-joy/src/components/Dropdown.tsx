"use client";
import type { DropdownProps } from "./DropdownProps.js";
import { DropdownContext, useDropdown } from "../internal/useDropdown/index.js";

function Dropdown(props: DropdownProps) {
  const { children, open, defaultOpen, onOpenChange } = props;

  const { contextValue } = useDropdown({
    defaultOpen,
    onOpenChange,
    open,
  });

  return (
    <DropdownContext.Provider value={contextValue}>
      {children}
    </DropdownContext.Provider>
  );
}

export default Dropdown;
