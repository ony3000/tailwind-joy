import { Container } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  maxWidth,
  disableGutters,
  fixed,
  t,
}: Settings<"Container">) {
  return (
    <Container
      maxWidth={maxWidth}
      disableGutters={disableGutters}
      fixed={fixed}
      className="bg-blue-100"
    >
      <div className="bg-blue-700 py-4 text-center text-white">
        {t("Content", "콘텐츠")}
      </div>
    </Container>
  );
}
