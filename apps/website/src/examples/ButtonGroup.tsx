import { useState } from "react";
import { Button, ButtonGroup } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  orientation,
  spacing,
  variant,
  disabled,
  t,
}: Settings<"ButtonGroup">) {
  const [zoom, setZoom] = useState(100);
  return (
    <div className="flex flex-col items-center gap-3">
      <ButtonGroup
        orientation={orientation}
        spacing={spacing}
        variant={variant}
        disabled={disabled}
        aria-label={t("Zoom", "확대 비율")}
      >
        <Button
          aria-label={t("Zoom out", "축소")}
          disabled={zoom <= 10}
          onClick={() => setZoom(zoom - 10)}
        >
          −
        </Button>
        <Button onClick={() => setZoom(100)}>{t("Reset", "초기화")}</Button>
        <Button
          aria-label={t("Zoom in", "확대")}
          onClick={() => setZoom(zoom + 10)}
        >
          +
        </Button>
      </ButtonGroup>
      <output>{zoom}%</output>
    </div>
  );
}
