import { useState } from "react";
import { Sheet, Typography, Button } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  variant,
  color,
  invertedColors,
  t,
}: Settings<"Sheet">) {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <Sheet
      variant={variant}
      color={color}
      invertedColors={invertedColors}
      className="rounded-xl p-5"
    >
      <Typography level="title-lg">
        {t("Monthly notes", "월간 소식")}
      </Typography>
      <Typography level="body-sm" className="mb-4 text-inherit">
        {t("One email each month.", "한 달에 한 번 이메일을 보냅니다.")}
      </Typography>
      <Button size="sm" onClick={() => setSubscribed(!subscribed)}>
        {subscribed
          ? t("Unsubscribe", "구독 취소")
          : t("Subscribe", "구독하기")}
      </Button>
    </Sheet>
  );
}
