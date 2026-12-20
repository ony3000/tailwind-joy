import * as React from "react";
import type { ModalDialogProps } from "./ModalDialogProps.js";

const ModalDialogSizeContext = React.createContext<
  undefined | ModalDialogProps["size"]
>(undefined);

export default ModalDialogSizeContext;
