import { useState } from "react";
import { Button, Checkbox, Stack } from "tailwind-joy";

export default function Agreement() {
  const [agreed, setAgreed] = useState(false);
  return (
    <Stack spacing={2} direction={{ xs: "column", md: "row" }}>
      <Checkbox
        label="I agree to the terms"
        checked={agreed}
        onChange={(event) => setAgreed(event.target.checked)}
      />
      <Button
        className="rounded-xl"
        disabled={!agreed}
        onClick={() => setAgreed(false)}
      >
        Reset agreement
      </Button>
    </Stack>
  );
}
