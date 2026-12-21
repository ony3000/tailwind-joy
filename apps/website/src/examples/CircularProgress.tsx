import { CircularProgress } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  determinate,
  value,
  size,
  color,
  variant,
  t,
}: Settings<"CircularProgress">) {
  return (
    <CircularProgress
      aria-label={t("Download", "다운로드")}
      determinate={determinate}
      value={value}
      size={size}
      color={color}
      variant={variant}
    >
      {determinate && <small>{value}%</small>}
    </CircularProgress>
  );
}
