import { useState } from "react";
import { Button, ToggleButtonGroup } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  multiple,
  variant,
  color,
  disabled,
  t,
}: Settings<"ToggleButtonGroup">) {
  const [value, setValue] = useState<string | string[] | null>(
    multiple ? ["bold"] : "bold",
  );
  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleButtonGroup
        value={value}
        onChange={(_, next) => setValue(next)}
        variant={variant}
        color={color}
        disabled={disabled}
        aria-label={t("Text style", "글자 스타일")}
      >
        <Button value="bold">{t("Bold", "굵게")}</Button>
        <Button value="italic">{t("Italic", "기울임")}</Button>
        <Button value="underline">{t("Underline", "밑줄")}</Button>
      </ToggleButtonGroup>
      <output className="font-mono text-sm">{JSON.stringify(value)}</output>
    </div>
  );
}
