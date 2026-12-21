import { useState } from "react";
import { Stepper, Step, StepButton, StepIndicator } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({ orientation, size, t }: Settings<"Stepper">) {
  const [active, setActive] = useState(1);
  const steps = [t("Plan", "계획"), t("Build", "구현"), t("Ship", "배포")];
  return (
    <Stepper orientation={orientation} size={size} className="max-w-md">
      {steps.map((label, index) => (
        <Step
          key={label}
          active={index === active}
          completed={index < active}
          indicator={
            <StepIndicator
              variant={index === active ? "solid" : "soft"}
              color={index < active ? "success" : "primary"}
            >
              {index < active ? "✓" : index + 1}
            </StepIndicator>
          }
        >
          <StepButton
            aria-current={index === active ? "step" : undefined}
            onClick={() => setActive(index)}
          >
            {label}
          </StepButton>
        </Step>
      ))}
    </Stepper>
  );
}
