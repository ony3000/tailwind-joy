import { LinearProgress } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  value,
  size,
  color,
  showValue,
  determinate,
  t,
}: Settings<"LinearProgress">) {
  return (
    <div className="flex w-72 max-w-full items-center gap-3">
      <LinearProgress
        className="flex-1"
        aria-label={t("Upload", "업로드")}
        size={size}
        color={color}
        value={value}
        determinate={determinate}
      />
      {showValue && determinate && <output>{value}%</output>}
    </div>
  );
}
