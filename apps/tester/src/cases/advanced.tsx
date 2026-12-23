import { useState, type ComponentPropsWithRef } from "react";
import {
  Button,
  IconButton,
  Input,
  List,
  ListItemButton,
  Checkbox,
  FormControl,
  FormLabel,
  Link,
  Typography,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Modal,
  ModalDialog,
  ModalClose,
  Autocomplete,
  Select,
  Option,
  Chip,
  Divider,
  Sheet,
  Slider,
  Switch,
} from "tailwind-joy";
import { record } from "../render";

function CustomRoot({
  as: Tag = "button",
  ...rest
}: ComponentPropsWithRef<"button"> & { as?: "button" }) {
  return <Tag {...rest} data-testid="custom-root" />;
}

export function ButtonSemantics() {
  return (
    <div className="column">
      <Button
        focusVisibleClassName="turned-on"
        component="span"
        onClick={(e) => record("span", e.type)}
        onKeyDown={(e) => record("key", e.key)}
      >
        Keyboard
      </Button>
      <IconButton
        focusVisibleClassName="turned-on"
        aria-label="Press"
        component="a"
        href="#press"
      >
        A
      </IconButton>
      <List>
        <ListItemButton
          focusVisibleClassName="turned-on"
          selected
          onClick={() => record("item")}
        >
          Test item
        </ListItemButton>
      </List>
      <Button
        component={CustomRoot}
        onClick={() => record("button")}
        startDecorator="!"
      >
        Custom
      </Button>
      <Button
        slotProps={{
          root: ({ size }) => ({
            "data-testid": "button-" + size,
            onClick: () => record("slot"),
          }),
        }}
        onClick={() => record("root")}
      >
        Slot
      </Button>
      <Button disabled component="a" href="#disabled">
        Disabled link
      </Button>
      <Link href="#disabled" disabled>
        Disabled
      </Link>
      <FormControl required>
        <FormLabel>Name</FormLabel>
        <Input
          slotProps={{ input: { component: "input" } }}
          name="name"
          autoComplete="username"
          placeholder="name"
        />
      </FormControl>
    </div>
  );
}

export function AnimationFrames() {
  return (
    <div className="column" style={{ width: 300 }}>
      <div className="row">
        <CircularProgress color="danger" size="lg" />
        <CircularProgress variant="soft" color="success" thickness={2} />
        <Button loading loadingPosition="start">
          Sending
        </Button>
      </div>
      <LinearProgress color="danger" variant="outlined" />
      <LinearProgress size="lg" color="success" />
      <Skeleton
        variant="rectangular"
        animation="wave"
        width={240}
        height={50}
      />
      <Typography>
        <Skeleton>Loading text</Skeleton>
      </Typography>
      <Skeleton variant="circular" width={48} height={48} />
    </div>
  );
}

export function LabelledDialog() {
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Browse</Button>
      <Modal
        open={open}
        onClose={(_, reason) => {
          record("close", reason);
          setOpen(false);
        }}
      >
        <ModalDialog
          size="lg"
          minWidth="22rem"
          aria-labelledby="manual-heading"
          aria-describedby="manual-description"
          layout={full ? "fullscreen" : "center"}
          color="neutral"
        >
          <ModalClose aria-label="Close dialog" />
          <Typography level="h2" id="manual-heading">
            Files
          </Typography>
          <Typography id="manual-description">Choose a folder</Typography>
          <Button onClick={() => setFull(!full)}>Resize</Button>
        </ModalDialog>
      </Modal>
    </>
  );
}

const names = ["Aaron", "Adrian", "Caroline", "Dawn", "Elena"];
export function GroupedSearch() {
  const [loading, toggle] = useState(true);
  return (
    <div className="column" style={{ width: 320 }}>
      <Autocomplete
        style={{ width: 300 }}
        options={names}
        groupBy={(name) => name[0]}
        placeholder="Name"
        openOnFocus
        autoHighlight
        selectOnFocus
        autoComplete
        onChange={(_, name, r) => record("choose", name, r)}
        slotProps={{
          listbox: {
            disablePortal: true,
            variant: "soft",
            color: "primary",
            size: "lg",
          },
        }}
      />
      <Autocomplete
        style={{ width: 300 }}
        options={[]}
        loading={loading}
        placeholder="Waiting"
        loadingText="Please wait"
        noOptionsText="Nothing here"
      />
      <Button onClick={() => toggle(false)}>Finish</Button>
      <Autocomplete
        freeSolo
        options={names}
        placeholder="Create"
        variant="plain"
        size="sm"
        color="success"
        style={{ width: 300 }}
        onChange={(_, value, reason) => record("free", value, reason)}
      />
    </div>
  );
}

export function ObjectSelection() {
  const [value, setValue] = useState<(typeof people)[number] | null>(null);
  return (
    <form
      className="column"
      onSubmit={(event) => {
        event.preventDefault();
        record("data", Object.fromEntries(new FormData(event.currentTarget)));
      }}
    >
      <FormControl required size="sm" color="success">
        <FormLabel>Friend</FormLabel>
        <Select
          name="friend"
          value={value}
          onChange={(_, v) => {
            record("choose", v);
            setValue(v);
          }}
          placeholder="Friend"
          style={{ width: 300 }}
          startDecorator="@"
          indicator={null}
          renderValue={(choice) =>
            choice && <Chip size="sm">{choice.value.name}</Chip>
          }
          getSerializedValue={(choice) => choice?.value.id.toString() ?? ""}
        >
          {people.map((person) => (
            <Option key={person.id} value={person} label={person.name}>
              {person.name}
            </Option>
          ))}
        </Select>
      </FormControl>
      <Button type="submit">Send</Button>
    </form>
  );
}
const people = names.map((name, id) => ({ name, id }));

export function Overlay() {
  const [checked, toggle] = useState(false);
  return (
    <div className="column">
      <Sheet
        variant="outlined"
        style={{ position: "relative", width: 200, padding: 18 }}
      >
        <Checkbox
          label="Select"
          overlay
          checked={checked}
          onChange={(e) => {
            record("checkbox", e.target.checked);
            toggle(e.target.checked);
          }}
        />
        <Typography>Whole area</Typography>
      </Sheet>
      <Sheet
        variant="soft"
        color="warning"
        style={{ position: "relative", padding: 18 }}
      >
        <Typography>
          <Link
            overlay
            href="#open"
            startDecorator="+"
            onClick={() => record("link")}
          >
            Read
          </Link>
        </Typography>
        <Divider />
        <Typography>More details</Typography>
      </Sheet>
    </div>
  );
}

export function RangeControls() {
  const [range, setRange] = useState<ReadonlyArray<number>>([25, 75]);
  const marks = [0, 25, 50, 75, 100].map((value) => ({
    value,
    label: value + "%",
  }));
  return (
    <div className="column" style={{ margin: 36, width: 360, gap: 60 }}>
      <Slider
        getAriaLabel={(i) => (i ? "Upper" : "Lower")}
        value={range}
        name="volume"
        step={null}
        getAriaValueText={(num) => num + " units"}
        scale={(n) => n * 2}
        marks={marks}
        disableSwap
        valueLabelDisplay="auto"
        valueLabelFormat={(num, i) => (i ? "End " + num : "Start " + num)}
        variant="soft"
        color="warning"
        size="lg"
        track="inverted"
        onChange={(event, next, index) => {
          record("range", (event.target as HTMLInputElement).name, next, index);
          if (typeof next !== "number") setRange(next);
        }}
        onChangeCommitted={(_, v) => record("commit", v)}
      />
      <Slider
        aria-label="Reverse"
        defaultValue={50}
        size="sm"
        track={false}
        step={5}
        isRtl
        marks={marks}
        valueLabelDisplay="on"
        variant="outlined"
      />
      <div style={{ height: 155 }}>
        <Slider
          aria-label="Height"
          orientation="vertical"
          defaultValue={25}
          marks={marks}
          valueLabelDisplay="auto"
        />
      </div>
    </div>
  );
}

function CustomLabel({
  ownerState,
  ...props
}: ComponentPropsWithRef<"label"> & {
  ownerState: { size?: string; checked?: boolean };
}) {
  return (
    <label
      {...props}
      data-testid={ownerState.size + (ownerState.checked ? "-on" : "-off")}
    />
  );
}

export function ReplacementSlots() {
  return (
    <div className="column">
      <Checkbox
        size="lg"
        label="Enabled"
        slots={{ label: CustomLabel }}
        slotProps={{ label: { className: "special-label" } }}
        onChange={(e) => record("enabled", e.target.checked)}
      />
      <Switch
        defaultChecked
        slotProps={{
          thumb: (state) => ({ "data-testid": state.checked ? "yes" : "no" }),
        }}
      />
      <Button slots={{ endDecorator: "b" }} endDecorator="+">
        Action
      </Button>
      <Input slots={{ startDecorator: "em" }} startDecorator="@" />
      <Input
        slotProps={{ input: { component: "input", title: "Name" } }}
        placeholder="Value"
      />
    </div>
  );
}
