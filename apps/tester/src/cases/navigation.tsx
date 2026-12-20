import { useState } from "react";
import { Tabs, Tab, TabList, TabPanel } from "tailwind-joy";
import { record } from "../render";

export function TabSets() {
  const [value, setValue] = useState<string | number | null>("first");
  return (
    <div className="column">
      <Tabs
        value={value}
        onChange={(_, v) => {
          record("tab", v);
          setValue(v);
        }}
        style={{ width: 402 }}
      >
        <TabList aria-label="Views" tabFlex={1}>
          <Tab value="first">Overview</Tab>
          <Tab value="skip" disabled>
            History
          </Tab>
          <Tab value="last" indicatorInset>
            Stats
          </Tab>
        </TabList>
        <TabPanel value="first">Summary</TabPanel>
        <TabPanel value="last" keepMounted>
          Visitors
        </TabPanel>
      </Tabs>
      <Tabs
        size="sm"
        orientation="vertical"
        selectionFollowsFocus
        defaultValue={0}
        style={{ width: 350 }}
        variant="outlined"
      >
        <TabList aria-label="Files" sticky="top">
          <Tab>Draft</Tab>
          <Tab color="primary" variant="soft">
            Published
          </Tab>
        </TabList>
        <TabPanel value={0}>Work in progress</TabPanel>
        <TabPanel value={1}>Final</TabPanel>
      </Tabs>
      <Tabs size="lg" variant="soft" color="warning">
        <TabList disableUnderline>
          <Tab disableIndicator>Send</Tab>
          <Tab indicatorPlacement="top">Schedule</Tab>
        </TabList>
      </Tabs>
    </div>
  );
}
