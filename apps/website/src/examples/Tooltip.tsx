import { Button, Tooltip } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  placement,
  arrow,
  color,
  variant,
  t,
}: Settings<"Tooltip">) {
  return (
    <Tooltip
      title={t("Keep a local copy", "기기에 사본 저장")}
      placement={placement}
      arrow={arrow}
      color={color}
      variant={variant}
      describeChild
    >
      <Button variant="outlined">
        {t("Hover or focus", "포인터 또는 포커스")}
      </Button>
    </Tooltip>
  );
}
