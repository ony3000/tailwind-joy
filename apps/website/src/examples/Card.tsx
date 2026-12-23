import { useState } from "react";
import {
  Card,
  CardActions,
  CardContent,
  CardCover,
  CardOverflow,
  Button,
  Typography,
} from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  variant,
  size,
  color,
  cover,
  t,
}: Settings<"Card">) {
  const [saved, setSaved] = useState(false);
  return (
    <Card variant={variant} color={color} size={size} className="w-72">
      {cover && (
        <CardOverflow className="relative h-28 overflow-hidden">
          <CardCover>
            <svg
              viewBox="0 0 320 112"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect width="320" height="112" fill="#182f68" />
              <circle cx="220" cy="43" r="24" fill="#ffd89d" />
              <path d="M0 22Q93 116 320 48V112H0Z" fill="#6778c9" />
              <path d="M0 112Q177 14 320 100V112Z" fill="#263f88" />
            </svg>
          </CardCover>
        </CardOverflow>
      )}
      <CardContent>
        <Typography level="title-lg">
          {t("Moonlit hills", "달빛 언덕")}
        </Typography>
        <Typography level="body-sm">
          {t("A short evening walk", "저녁 산책 코스")}
        </Typography>
      </CardContent>
      <CardActions>
        <Button aria-pressed={saved} onClick={() => setSaved(!saved)}>
          {saved ? t("Saved", "저장됨") : t("Save walk", "코스 저장")}
        </Button>
      </CardActions>
    </Card>
  );
}
