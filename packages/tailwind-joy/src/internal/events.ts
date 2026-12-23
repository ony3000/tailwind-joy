export type MuiCancellableEvent = {
  defaultMuiPrevented?: boolean;
};

export type MuiCancellableEventHandler<Event> = (
  event: Event & MuiCancellableEvent,
) => void;

export type EventHandlers = Record<string, React.EventHandler<any>>;
type ItemComparer<Item> = (a: Item, b: Item) => boolean;

export function areArraysEqual<Item>(
  array1: ReadonlyArray<Item>,
  array2: ReadonlyArray<Item>,
  itemComparer: ItemComparer<Item> = (a, b) => a === b,
) {
  return (
    array1.length === array2.length &&
    array1.every((value, index) => itemComparer(value, array2[index]))
  );
}
