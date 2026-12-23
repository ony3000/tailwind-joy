import { useState } from "react";
import { Switch } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  color,
  variant,
  disabled,
  t,
}: Settings<"Switch">) {
  const [on, setOn] = useState(true);
  return (
    <Switch
      checked={on}
      onChange={(event) => setOn(event.target.checked)}
      size={size}
      color={color}
      variant={variant}
      disabled={disabled}
      endDecorator={
        on ? t("Sound on", "소리 켜짐") : t("Sound off", "소리 꺼짐")
      }
      slotProps={{ input: { "aria-label": t("Sound", "소리") } }}
    />
  );
}
