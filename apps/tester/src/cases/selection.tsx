import { useState } from "react";
import {
  Select,
  Option,
  FormControl,
  FormLabel,
  Dropdown,
  MenuButton,
  Menu,
  MenuItem,
  MenuList,
  ListDivider,
  Autocomplete,
  AutocompleteListbox,
  AutocompleteOption,
} from "tailwind-joy";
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

export function Menus() {
  return (
    <div className="row">
      <Dropdown onOpenChange={(_, open) => record("dropdown", open)}>
        <MenuButton startDecorator="+">Actions</MenuButton>
        <Menu placement="bottom-start" size="sm">
          <MenuItem onClick={() => record("edit")}>Edit</MenuItem>
          <MenuItem disabled>Copy</MenuItem>
          <ListDivider />
          <MenuItem color="danger" onClick={() => record("delete")}>
            Delete
          </MenuItem>
        </Menu>
      </Dropdown>
      <MenuList aria-label="Inline" variant="soft" style={{ maxWidth: 200 }}>
        <MenuItem selected>List</MenuItem>
        <MenuItem onClick={() => record("grid")}>Grid</MenuItem>
      </MenuList>
    </div>
  );
}

export function Completions() {
  return (
    <div className="column" style={{ width: 300 }}>
      <Autocomplete
        options={cities}
        placeholder="Find a city"
        style={{ width: "100%" }}
        aria-label="Find"
        getOptionDisabled={(city) => city === "Bristol"}
        onChange={(_, value, reason) => record(reason, value)}
        onClose={(_, reason) => record("close", reason)}
      />
      <Autocomplete
        options={cities}
        multiple
        limitTags={1}
        defaultValue={["Athens", "Dublin"]}
        aria-label="Travel"
        size="sm"
        style={{ width: "100%" }}
        onChange={(_, v, r) => record(r, v)}
      />
      <Autocomplete
        options={cities}
        disabled
        defaultValue="Busan"
        size="lg"
        variant="soft"
        startDecorator="@"
      />
      <AutocompleteListbox aria-label="Static" style={{ width: "100%" }}>
        <AutocompleteOption role="option" aria-selected>
          One
        </AutocompleteOption>
        <AutocompleteOption role="option" aria-disabled>
          Two
        </AutocompleteOption>
      </AutocompleteListbox>
    </div>
  );
}
