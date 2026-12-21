import { FormControl, FormHelperText, FormLabel, Input } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  required,
  error,
  disabled,
  t,
}: Settings<"FormControl">) {
  return (
    <FormControl
      size={size}
      required={required}
      error={error}
      disabled={disabled}
    >
      <FormLabel>{t("Work email", "업무용 이메일")}</FormLabel>
      <Input
        type="email"
        name="email"
        placeholder="ana@example.com"
        required={required}
        error={error}
      />
      <FormHelperText>
        {error
          ? t("Enter a valid email.", "올바른 이메일을 입력하세요.")
          : t("Used for receipts.", "영수증을 보낼 때 사용합니다.")}
      </FormHelperText>
    </FormControl>
  );
}
