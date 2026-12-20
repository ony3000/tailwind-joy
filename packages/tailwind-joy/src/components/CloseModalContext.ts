import * as React from "react";
import type { ModalProps } from "./ModalProps.js";

const CloseModalContext = React.createContext<
  undefined | ModalProps["onClose"]
>(undefined);

export default CloseModalContext;
