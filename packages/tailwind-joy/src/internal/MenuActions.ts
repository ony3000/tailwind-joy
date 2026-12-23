import type { ListAction } from "./useList/index.js";
export interface MenuActions {
  /**
   * Dispatches an action that can cause a change to the menu's internal state.
   */
  dispatch: (action: ListAction<string>) => void;
  /**
   * Resets the highlighted item.
   */
  resetHighlight: () => void;
}
