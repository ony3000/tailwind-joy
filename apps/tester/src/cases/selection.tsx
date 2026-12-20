import { useState } from "react";
import { Select, Option, FormControl, FormLabel } from "tailwind-joy";
import { record } from "../render";

const cities = ["Athens", "Barcelona", "Bristol", "Busan", "Chicago", "Dublin"];
const options = cities.map((city, i) => (
  <Option key={city} value={city} disabled={i === 2}>
    {city}
  </Option>
));

export function Selects() {
  const [value, setValue] = useState<string | null>("Barcelona");
  return (
    <div className="column">
      <FormControl style={{ width: 240 }}>
        <FormLabel>City</FormLabel>
        <Select
          name="city"
          value={value}
          onChange={(_, next) => {
            record("change", next);
            setValue(next);
          }}
          onClose={() => record("close")}
          onListboxOpenChange={(open) => record("open", open)}
        >
          {options}
        </Select>
      </FormControl>
      <Select
        aria-label="Country"
        size="sm"
        placeholder="Pick a city"
        startDecorator="@"
        endDecorator="*"
      >
        {options}
      </Select>
      <Select size="lg" disabled defaultValue="Dublin" variant="soft">
        {options}
      </Select>
      <Select
        multiple
        defaultValue={["Busan"]}
        aria-label="Many"
        color="primary"
        variant="solid"
        style={{ width: 280 }}
        slotProps={{
          listbox: { size: "sm", variant: "soft", disablePortal: true },
        }}
        onChange={(_, v) => record("multiple", v)}
      >
        {options}
      </Select>
    </div>
  );
}
