import { Typography } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  level,
  component,
  color,
  t,
}: Settings<"Typography">) {
  return (
    <div className="text-center">
      <Typography level={level} component={component} color={color}>
        {t("A new chapter", "새로운 장")}
      </Typography>
      <div className="mt-3 font-mono text-sm">&lt;{component}&gt;</div>
    </div>
  );
}
