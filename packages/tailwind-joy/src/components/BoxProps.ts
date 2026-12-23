import type { OverrideProps } from "@mui/types";

export type BoxSlot = "root";
export interface BoxTypeMap<P = {}, D extends React.ElementType = "div"> {
  props: P & { children?: React.ReactNode; className?: string };
  defaultComponent: D;
}
export type BoxProps<
  D extends React.ElementType = "div",
  P = { component?: React.ElementType },
> = OverrideProps<BoxTypeMap<P, D>, D>;
export interface BoxOwnerState extends BoxProps {}
