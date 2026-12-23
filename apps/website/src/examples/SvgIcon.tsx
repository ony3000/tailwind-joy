import { SvgIcon } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  color,
  titleAccess,
  t,
}: Settings<"SvgIcon">) {
  return (
    <SvgIcon
      size={size}
      color={color}
      titleAccess={titleAccess ? t("Bookmark", "책갈피") : undefined}
    >
      <path d="M5 3h14v18l-7-4-7 4z" />
    </SvgIcon>
  );
}
