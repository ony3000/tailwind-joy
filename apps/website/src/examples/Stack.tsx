import { Stack, Divider, Chip } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  direction,
  spacing,
  divider,
  useFlexGap,
  t,
}: Settings<"Stack">) {
  return (
    <Stack
      direction={direction}
      spacing={spacing === "responsive" ? { xs: 1, md: 2, "2xl": 3 } : spacing}
      useFlexGap={useFlexGap}
      divider={
        divider ? (
          <Divider
            orientation={direction === "column" ? "horizontal" : "vertical"}
          />
        ) : undefined
      }
    >
      <Chip color="primary">{t("Plan", "계획")}</Chip>
      <Chip color="warning">{t("Build", "구현")}</Chip>
      <Chip color="success">{t("Ship", "배포")}</Chip>
    </Stack>
  );
}
