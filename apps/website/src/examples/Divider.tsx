import { Divider } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  orientation,
  label,
  t,
}: Settings<"Divider">) {
  return (
    <div
      className={
        orientation === "horizontal"
          ? "flex w-56 flex-col items-center gap-4"
          : "flex h-24 items-center gap-5"
      }
    >
      <span>{t("Email", "이메일")}</span>
      <Divider orientation={orientation}>
        {label ? t("or", "또는") : null}
      </Divider>
      <span>{t("Phone", "전화")}</span>
    </div>
  );
}
