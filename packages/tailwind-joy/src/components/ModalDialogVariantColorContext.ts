import * as React from "react";
import type { ModalDialogProps } from "./ModalDialogProps.js";

const ModalDialogVariantColorContext = React.createContext<
  | undefined
  | (Pick<ModalDialogProps, "variant" | "color"> & {
      labelledBy?: string;
      describedBy?: string;
      titleId?: string;
      descriptionId?: string;
    })
>(undefined);

export default ModalDialogVariantColorContext;
