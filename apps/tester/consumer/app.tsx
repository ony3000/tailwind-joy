import { useEffect } from "react";
import { Button, FormControl, type CheckboxProps } from "tailwind-joy";
import {
  Checkbox,
  FormHelperText,
  Input,
  Stack,
  FormLabel,
  TabList,
  Tab,
  TabPanel,
  Tabs,
  type CheckboxProps as LegacyCheckboxProps,
} from "tailwind-joy/components";

const config: CheckboxProps = {
  defaultChecked: true,
  label: "Terms",
  slotProps: {
    label: ({ checked }) => ({
      className: checked ? "font-bold" : "font-normal",
    }),
    checkbox: { "data-testid": "square" },
  },
};
const legacy: LegacyCheckboxProps = config;

// @ts-expect-error A fresh app has no custom breakpoint declarations.
<Stack direction={{ "3xl": "row" }} />;

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);
  return (
    <>
      <Stack
        id="default-stack"
        direction={{ xs: "column", md: "row", "2xl": "row-reverse" }}
        spacing={{ xs: 1, lg: 3 }}
      />
      <Button className="rounded-none px-[37px]">Save</Button>
      <Checkbox {...legacy} />
      <FormControl disabled>
        <Checkbox label="Disabled" />
      </FormControl>
      <Button component="a" href="#next">
        Continue
      </Button>
      <FormControl required error>
        <FormLabel>Contact</FormLabel>
        <Input
          error
          defaultValue="Sample"
          slotProps={{ input: { className: "font-bold" } }}
        />
        <FormHelperText>Missing contact information</FormHelperText>
      </FormControl>
      <Tabs defaultValue={0}>
        <TabList>
          <Tab>Overview</Tab>
          <Tab>Details</Tab>
        </TabList>
        <TabPanel value={0}>First</TabPanel>
        <TabPanel value={1}>Second</TabPanel>
      </Tabs>
    </>
  );
}
