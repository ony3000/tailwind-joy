import { Skeleton, Typography } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  loading,
  animation,
  variant,
  t,
}: Settings<"Skeleton">) {
  return (
    <div className="w-60 max-w-full" aria-busy={loading}>
      <Typography level="title-lg">
        <Skeleton
          loading={loading}
          variant={variant}
          animation={animation === "none" ? false : animation}
        >
          {t("Daily briefing", "오늘의 소식")}
        </Skeleton>
      </Typography>
      <Typography level="body-sm">
        <Skeleton
          loading={loading}
          variant={variant}
          animation={animation === "none" ? false : animation}
        >
          {t("Three new stories to read", "새 글 세 편을 만나 보세요")}
        </Skeleton>
      </Typography>
    </div>
  );
}
