import { Box } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  component,
  rounded,
  shadow,
  t,
}: Settings<"Box">) {
  return (
    <Box
      component={component}
      className={`bg-blue-100 p-5 text-blue-950 ${rounded ? "rounded-2xl" : "rounded-none"} ${shadow ? "shadow-lg" : "shadow-none"}`}
    >
      <code>&lt;{component}&gt;</code> {t("Workspace", "작업 공간")}
    </Box>
  );
}
