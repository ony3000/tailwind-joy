import { Textarea } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  minRows,
  maxRows,
  size,
  variant,
  t,
}: Settings<"Textarea">) {
  return (
    <Textarea
      className="w-80 max-w-full"
      placeholder={t("Write a short note…", "간단한 메모를 남겨 보세요…")}
      minRows={minRows}
      maxRows={maxRows}
      size={size}
      variant={variant}
      slotProps={{ textarea: { "aria-label": t("Note", "메모") } }}
    />
  );
}
