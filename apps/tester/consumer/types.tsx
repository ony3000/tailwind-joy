import {
  Checkbox,
  Typography,
  Stack,
  Select,
  Option,
  Autocomplete,
} from "tailwind-joy";
import { createRef } from "react";

<Checkbox
  ref={createRef<HTMLSpanElement>()}
  slotProps={{ input: { ref: createRef<HTMLInputElement>() } }}
/>;
<Typography component="a" href="/" ref={createRef<HTMLAnchorElement>()} />;
<Select<number> onChange={(_, n) => n?.toFixed()}>
  <Option value={1}>One</Option>
</Select>;
<Select<string, true>
  multiple
  onChange={(_, v) => v.map((item) => item.toUpperCase())}
/>;
<Autocomplete
  options={[{ label: "A", num: 1 }]}
  onChange={(_, v) => v?.num.toFixed()}
/>;
<Stack spacing={{ xs: 1, lg: 3 }} direction={["row", null, "column"]} />;

// @ts-expect-error sx is outside the public API
<Checkbox sx={{ margin: 2 }} />;
// @ts-expect-error slots use the same styling contract as the root
<Checkbox slotProps={{ label: { sx: { fontWeight: "bold" } } }} />;
// @ts-expect-error spacing shorthands come from utility classes
<Stack p={2} />;
// @ts-expect-error dependency icons must remain private
import { MdCheck } from "tailwind-joy";
