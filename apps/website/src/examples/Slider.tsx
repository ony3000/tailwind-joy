import { Slider } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  range,
  step,
  size,
  marks,
  disabled,
  t,
}: Settings<"Slider">) {
  return (
    <div className="w-72 max-w-[90%] px-3">
      <Slider
        key={String(range)}
        defaultValue={range ? [20, 80] : 40}
        step={step}
        size={size}
        marks={marks}
        disabled={disabled}
        valueLabelDisplay="on"
        getAriaLabel={(index) =>
          index ? t("Maximum", "최댓값") : t("Minimum", "최솟값")
        }
      />
    </div>
  );
}
