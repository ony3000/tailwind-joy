import { Badge, Chip } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  badgeContent,
  max,
  showZero,
  color,
  size,
  t,
}: Settings<"Badge">) {
  return (
    <Badge
      badgeContent={badgeContent}
      max={max}
      showZero={showZero}
      color={color}
      size={size}
    >
      <Chip size="lg" variant="outlined">
        {t("Inbox", "받은 편지함")}
      </Chip>
    </Badge>
  );
}
