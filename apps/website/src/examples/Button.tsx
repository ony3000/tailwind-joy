import { useState } from "react";
import { Button, IconButton, Stack } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  variant,
  color,
  size,
  loading,
  disabled,
  t,
}: Settings<"Button">) {
  const [count, setCount] = useState(0);
  return (
    <Stack direction="row" spacing={1}>
      <Button
        variant={variant}
        color={color}
        size={size}
        loading={loading}
        disabled={disabled}
        onClick={() => setCount(count + 1)}
      >
        {t("Add", "추가하기")} ({count})
      </Button>
      <IconButton
        variant={variant}
        color={color}
        size={size}
        disabled={disabled || loading}
        aria-label={t("Reset count", "추가 횟수 초기화")}
        onClick={() => setCount(0)}
      >
        <span aria-hidden="true">↺</span>
      </IconButton>
    </Stack>
  );
}
