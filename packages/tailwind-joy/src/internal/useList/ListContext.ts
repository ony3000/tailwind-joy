import * as React from "react";
import type { ListAction } from "./listActions.types.js";
import type { ListItemState } from "./useList.types.js";

export interface ListContextValue<ItemValue> {
  dispatch: (action: ListAction<ItemValue>) => void;
  getItemState: (item: ItemValue) => ListItemState;
}

export const ListContext = React.createContext<ListContextValue<any> | null>(
  null,
);
