import { Radio, RadioGroup } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  orientation,
  size,
  disableIcon,
  disabled,
  t,
}: Settings<"Radio">) {
  return (
    <RadioGroup
      name="plan"
      aria-label={t("Plan", "요금제")}
      orientation={orientation}
      size={size}
      disableIcon={disableIcon}
      defaultValue="free"
      className="flex-wrap gap-3"
    >
      <Radio value="free" label={t("Free", "무료")} disabled={disabled} />
      <Radio value="plus" label={t("Plus", "플러스")} disabled />
      <Radio value="pro" label={t("Pro", "프로")} disabled={disabled} />
    </RadioGroup>
  );
}
