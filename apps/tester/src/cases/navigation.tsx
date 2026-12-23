import { useState } from "react";
import {
  Tabs,
  Tab,
  TabList,
  TabPanel,
  Stepper,
  Step,
  StepIndicator,
  StepButton,
} from "tailwind-joy";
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
export function Steps() {
  const [current, setCurrent] = useState(1);
  return (
    <div className="column">
      <Stepper style={{ width: 440 }}>
        {["Details", "Review", "Submit"].map((v, i) => (
          <Step
            key={v}
            active={current === i}
            completed={i < current}
            disabled={i > current}
            indicator={
              <StepIndicator
                variant={current === i ? "solid" : "outlined"}
                color={i <= current ? "primary" : "neutral"}
              >
                {i + 1}
              </StepIndicator>
            }
          >
            <StepButton
              onClick={() => {
                setCurrent(i);
                record("step", i);
              }}
            >
              {v}
            </StepButton>
          </Step>
        ))}
      </Stepper>
      <Stepper orientation="vertical" size="lg">
        <Step>Queue</Step>
        <Step
          orientation="vertical"
          indicator={<StepIndicator>2</StepIndicator>}
        >
          <StepButton>
            Active<span>In progress</span>
          </StepButton>
        </Step>
        <Step>Finished</Step>
      </Stepper>
      <Stepper size="sm" style={{ width: 420 }}>
        <Step
          orientation="vertical"
          indicator={<StepIndicator color="success">A</StepIndicator>}
        >
          Select
        </Step>
        <Step
          orientation="vertical"
          indicator={<StepIndicator>B</StepIndicator>}
        >
          Edit
        </Step>
        <Step
          orientation="vertical"
          indicator={<StepIndicator>C</StepIndicator>}
        >
          Save
        </Step>
      </Stepper>
    </div>
  );
}
