import { useState } from "react";
import { Input } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  variant,
  decorators,
  error,
  disabled,
  t,
}: Settings<"Input">) {
  const [value, setValue] = useState("joy");
  return (
    <Input
      className="w-72 max-w-full"
      size={size}
      variant={variant}
      error={error}
      disabled={disabled}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      startDecorator={decorators && "@"}
      endDecorator={decorators && <small>{value.length}/20</small>}
      slotProps={{
        input: { "aria-label": t("Username", "사용자 이름"), maxLength: 20 },
      }}
    />
  );
}
