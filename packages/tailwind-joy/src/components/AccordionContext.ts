"use client";
import * as React from "react";

const AccordionContext = React.createContext<
  Partial<{
    disabled: boolean;
    expanded: boolean;
    toggle: (event: React.SyntheticEvent) => void;
    accordionId: string;
  }>
>({});

export default AccordionContext;
