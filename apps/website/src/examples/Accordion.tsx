import { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionGroup,
  AccordionSummary,
} from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  multiple,
  size,
  variant,
  disableDivider,
  t,
}: Settings<"Accordion">) {
  const [open, setOpen] = useState<number[]>([0]);
  const topics = [
    [
      t("Pickup", "직접 수령"),
      t("Collect your order after 10 am.", "오전 10시부터 수령할 수 있습니다."),
    ],
    [
      t("Delivery", "배송"),
      t("Allow two business days.", "영업일 기준 이틀이 걸립니다."),
    ],
    [t("Returns", "반품"), t("Keep your receipt.", "영수증을 보관하세요.")],
  ];
  return (
    <AccordionGroup
      size={size}
      variant={variant}
      disableDivider={disableDivider}
      className="w-80"
    >
      {topics.map(([question, answer], index) => (
        <Accordion
          key={question}
          expanded={open.includes(index)}
          onChange={(_, expanded) => {
            if (!expanded) setOpen(open.filter((item) => item !== index));
            else setOpen(multiple ? [...open, index] : [index]);
          }}
        >
          <AccordionSummary>{question}</AccordionSummary>
          <AccordionDetails>{answer}</AccordionDetails>
        </Accordion>
      ))}
    </AccordionGroup>
  );
}
