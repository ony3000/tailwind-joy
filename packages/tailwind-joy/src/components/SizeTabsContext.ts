import * as React from "react";
import type { TabsProps } from "./TabsProps.js";

const SizeTabsContext =
  React.createContext<Exclude<TabsProps["size"], undefined>>("md");

export default SizeTabsContext;
