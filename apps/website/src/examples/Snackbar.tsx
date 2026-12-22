import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Snackbar, Button } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  vertical,
  horizontal,
  autoHideDuration,
  color,
  t,
}: Settings<"Snackbar">) {
  const [open, setOpen] = useState(false);
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setContainer(document.body);
  }, []);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        {t("Show notification", "알림 표시")}
      </Button>
      {container &&
        createPortal(
          <Snackbar
            open={open}
            onClose={() => setOpen(false)}
            anchorOrigin={{ vertical, horizontal }}
            autoHideDuration={autoHideDuration}
            color={color}
            variant="soft"
            className="max-sm:min-w-0"
            endDecorator={
              <Button size="sm" variant="plain" onClick={() => setOpen(false)}>
                {t("Dismiss", "닫기")}
              </Button>
            }
          >
            {t("Draft saved", "초안이 저장되었습니다")}
          </Snackbar>,
          container,
        )}
    </>
  );
}
