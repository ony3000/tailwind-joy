import { useState } from "react";
import { Alert, Button, IconButton } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  color,
  variant,
  decorator,
  t,
}: Settings<"Alert">) {
  const [visible, setVisible] = useState(true);
  if (!visible)
    return (
      <Button onClick={() => setVisible(true)}>
        {t("Show alert", "다시 표시")}
      </Button>
    );
  return (
    <Alert
      color={color}
      variant={variant}
      startDecorator={decorator && <span aria-hidden="true">ⓘ</span>}
      endDecorator={
        <IconButton
          aria-label={t("Dismiss", "닫기")}
          size="sm"
          variant="plain"
          onClick={() => setVisible(false)}
        >
          ×
        </IconButton>
      }
    >
      {t("Sync complete", "동기화 완료")}
    </Alert>
  );
}
