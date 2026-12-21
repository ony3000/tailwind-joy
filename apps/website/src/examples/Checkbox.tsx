import { Checkbox } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  color,
  defaultChecked,
  indeterminate,
  disabled,
  t,
}: Settings<"Checkbox">) {
  return (
    <Checkbox
      label={t("Send me updates", "소식 받기")}
      size={size}
      color={color}
      defaultChecked={defaultChecked}
      indeterminate={indeterminate}
      disabled={disabled}
    />
  );
}
