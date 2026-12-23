import { useState } from "react";
import {
  Button,
  Modal,
  ModalDialog,
  ModalOverflow,
  ModalClose,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  variant,
  longContent,
  hideBackdrop,
  t,
}: Settings<"Modal">) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        {t("Open reading list", "독서 목록 열기")}
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        hideBackdrop={hideBackdrop}
      >
        <ModalOverflow>
          <ModalDialog
            size={size}
            variant={variant}
            className="w-80 max-w-[90vw]"
          >
            <ModalClose aria-label={t("Close", "닫기")} />
            <DialogTitle>{t("Reading list", "독서 목록")}</DialogTitle>
            <DialogContent>
              <ol className="space-y-2">
                {Array.from({ length: longContent ? 45 : 4 }, (_, i) => (
                  <li key={i}>
                    {t("Chapter", "챕터")} {i + 1}
                  </li>
                ))}
              </ol>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpen(false)}>
                {t("Done", "완료")}
              </Button>
            </DialogActions>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </>
  );
}
