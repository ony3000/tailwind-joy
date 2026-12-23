import { useState } from "react";
import { Button, Checkbox, Stack } from "tailwind-joy";

export default function Agreement() {
  const [agreed, setAgreed] = useState(false);
  return (
    <Stack spacing={2} direction={{ xs: "column", md: "row" }}>
      <Checkbox
        label="약관에 동의합니다"
        checked={agreed}
        onChange={(event) => setAgreed(event.target.checked)}
      />
      <Button
        className="rounded-xl"
        disabled={!agreed}
        onClick={() => setAgreed(false)}
      >
        동의 초기화
      </Button>
    </Stack>
  );
}
