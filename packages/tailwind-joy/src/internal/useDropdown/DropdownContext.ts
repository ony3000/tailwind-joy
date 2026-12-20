import * as React from "react";
import type { DropdownAction, DropdownState } from "./useDropdown.types.js";

export interface DropdownContextValue {
  dispatch: React.Dispatch<DropdownAction>;
  popupId: string;
  registerPopup: (popupId: string) => void;
  registerTrigger: (element: HTMLElement | null) => void;
  state: DropdownState;
  triggerElement: HTMLElement | null;
}

const DropdownContext = React.createContext<DropdownContextValue | null>(null);

export { DropdownContext };
