import { Link } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  underline,
  color,
  disabled,
  t,
}: Settings<"Link">) {
  return (
    <Link
      href="https://github.com/ony3000/tailwind-joy"
      target="_blank"
      rel="noreferrer"
      underline={underline}
      color={color}
      disabled={disabled}
      endDecorator={<span aria-hidden="true">↗</span>}
    >
      {t("View the repository", "저장소 보기")}
    </Link>
  );
}
