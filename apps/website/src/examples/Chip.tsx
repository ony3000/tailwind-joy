import { useState } from "react";
import { Chip, ChipDelete, Button } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  color,
  disabled,
  t,
}: Settings<"Chip">) {
  const [selected, setSelected] = useState(false);
  const [removed, setRemoved] = useState(false);
  if (removed)
    return (
      <Button onClick={() => setRemoved(false)}>
        {t("Restore chip", "칩 복원")}
      </Button>
    );
  return (
    <Chip
      variant={selected ? "solid" : "soft"}
      color={color}
      size={size}
      disabled={disabled}
      onClick={() => setSelected(!selected)}
      slotProps={{ action: { "aria-pressed": selected } }}
      endDecorator={
        <ChipDelete
          aria-label={t("Remove design", "디자인 삭제")}
          onDelete={() => setRemoved(true)}
        />
      }
    >
      {t("Design", "디자인")}
    </Chip>
  );
}
