import { Tabs, Tab, TabList, TabPanel } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  orientation,
  size,
  selectionFollowsFocus,
  keepMounted,
  t,
}: Settings<"Tabs">) {
  const items = [
    [t("Today", "오늘"), t("Review the draft", "초안 검토")],
    [t("Next", "다음"), t("Share feedback", "의견 공유")],
    [t("Done", "완료"), t("Plan the week", "주간 계획")],
  ];
  return (
    <Tabs
      orientation={orientation}
      size={size}
      selectionFollowsFocus={selectionFollowsFocus}
      className="rounded-xl"
    >
      <TabList aria-label={t("Tasks", "할 일")}>
        {items.map(([label], index) => (
          <Tab key={label} value={index}>
            {label}
          </Tab>
        ))}
      </TabList>
      {items.map(([label, task], index) => (
        <TabPanel key={label} value={index} keepMounted={keepMounted}>
          {task}
        </TabPanel>
      ))}
    </Tabs>
  );
}
