import { Option, Select } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  variant,
  multiple,
  disabled,
  t,
}: Settings<"Select">) {
  return (
    <Select
      aria-label={t("Delivery days", "배송 요일")}
      placeholder={t("Choose a day", "요일 선택")}
      size={size}
      variant={variant}
      multiple={multiple}
      disabled={disabled}
      className="w-60 max-w-full [--Select-placeholderOpacity:0.8]"
    >
      <Option value="mon">{t("Monday", "월요일")}</Option>
      <Option value="tue" disabled>
        {t("Tuesday", "화요일")}
      </Option>
      <Option value="wed">{t("Wednesday", "수요일")}</Option>
      <Option value="thu">{t("Thursday", "목요일")}</Option>
    </Select>
  );
}
