import { useState } from "react";
import {
  Button,
  Drawer,
  ModalClose,
  DialogTitle,
  DialogContent,
  Checkbox,
} from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  anchor,
  size,
  variant,
  color,
  t,
}: Settings<"Drawer">) {
  const [open, setOpen] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        {t("Open filters", "필터 열기")}
      </Button>
      <Drawer
        anchor={anchor}
        size={size}
        variant={variant}
        color={color}
        open={open}
        onClose={() => setOpen(false)}
      >
        <ModalClose aria-label={t("Close", "닫기")} />
        <DialogTitle>{t("Filters", "필터")}</DialogTitle>
        <DialogContent>
          <Checkbox
            label={t("New arrivals only", "신상품만 보기")}
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
          />
        </DialogContent>
      </Drawer>
    </>
  );
}
