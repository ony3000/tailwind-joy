import { useState } from "react";
import {
  RadioGroup,
  Radio,
  Chip,
  ChipDelete,
  Slider,
  Divider,
  Button,
  IconButton,
  ToggleButtonGroup,
  ButtonGroup,
  CircularProgress,
  SvgIcon,
} from "tailwind-joy";
import { record } from "../render";

const arrow = (
  <SvgIcon>
    <path d="M2 5L20 12L2 19Z" />
  </SvgIcon>
);

export function Buttons() {
  return (
    <div className="column">
      <div className="row">
        <Button onClick={() => record("save")} startDecorator={arrow}>
          Save
        </Button>
        <Button size="sm" variant="outlined" color="success" endDecorator="+">
          Add
        </Button>
        <Button size="lg" variant="soft" color="danger">
          Remove
        </Button>
        <Button variant="plain" component="a" href="#info">
          Info
        </Button>
        <Button disabled>Cancel</Button>
      </div>
      <div className="row">
        <IconButton aria-label="Go" onClick={() => record("go")}>
          {arrow}
        </IconButton>
        <IconButton size="sm" variant="solid" color="success" aria-label="Next">
          {arrow}
        </IconButton>
        <IconButton size="lg" variant="outlined" disabled aria-label="Disabled">
          {arrow}
        </IconButton>
        <IconButton loading aria-label="Busy" />
      </div>
      <Button loading onClick={() => record("invalid")}>
        Loading
      </Button>
      <Button loading loadingPosition="start" variant="outlined">
        Wait
      </Button>
      <Button loading loadingPosition="end" size="lg" color="danger">
        Pending
      </Button>
      <Button fullWidth variant="soft" color="neutral">
        Full width
      </Button>
    </div>
  );
}

export function Progress() {
  return (
    <div>
      <Divider>Before</Divider>
      <div className="row">
        <CircularProgress size="sm" />
        <CircularProgress determinate value={41} color="success">
          41
        </CircularProgress>
        <Divider orientation="vertical" />
        <CircularProgress
          size="lg"
          thickness={4}
          variant="outlined"
          color="danger"
          determinate
          value={68}
        />
        <Divider orientation="vertical">or</Divider>
        <CircularProgress variant="solid" color="neutral" />
      </div>
      <Divider />
    </div>
  );
}

export function Groups() {
  const [one, setOne] = useState<string | null>("red");
  const [many, setMany] = useState<string[]>(["a"]);
  return (
    <div className="column">
      <ButtonGroup color="success" disabled>
        <Button>Start</Button>
        <Button disabled={false} onClick={() => record("custom")}>
          Change
        </Button>
        <IconButton aria-label="Finish">{arrow}</IconButton>
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        variant="soft"
        size="sm"
        spacing={{ xs: 0, sm: 1 }}
      >
        <Button>Top</Button>
        <Divider />
        <Button>Bottom</Button>
      </ButtonGroup>
      <ButtonGroup buttonFlex={1} style={{ width: 300 }}>
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ToggleButtonGroup
        value={one}
        onChange={(_, v) => {
          record("single", v);
          setOne(v);
        }}
      >
        <Button value="red">Red</Button>
        <Button value="blue">Blue</Button>
      </ToggleButtonGroup>
      <ToggleButtonGroup
        value={many}
        variant="plain"
        color="primary"
        onChange={(_, v) => {
          record("multi", v);
          setMany(v);
        }}
      >
        <Button value="a">Alpha</Button>
        <Button value="b">Beta</Button>
        <Button value="c">Gamma</Button>
      </ToggleButtonGroup>
    </div>
  );
}

export function Radios() {
  const [value, setValue] = useState("small");
  return (
    <div className="column">
      <RadioGroup
        name="size"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          record(e.target.value);
        }}
      >
        <Radio value="small" label="Small" />
        <Radio value="medium" label="Medium" disabled />
        <Radio value="large" label="Large" />
      </RadioGroup>
      <RadioGroup
        orientation="horizontal"
        defaultValue="1"
        name="level"
        size="lg"
      >
        <Radio value="1" label="First" variant="solid" color="success" />
        <Radio value="2" label="Second" variant="soft" />
      </RadioGroup>
      <Radio label="Standalone" disableIcon size="sm" />
    </div>
  );
}

export function Chips() {
  return (
    <div className="row">
      <Chip startDecorator={arrow}>Default</Chip>
      <Chip
        size="sm"
        variant="outlined"
        color="success"
        onClick={() => record("click")}
      >
        Action
      </Chip>
      <Chip
        size="lg"
        variant="solid"
        color="primary"
        endDecorator={
          <ChipDelete
            aria-label="Delete"
            onDelete={(e) => record("delete", e.type)}
          />
        }
      >
        Remove
      </Chip>
      <Chip
        color="danger"
        disabled
        endDecorator={<ChipDelete aria-label="Disabled" />}
      >
        Disabled
      </Chip>
    </div>
  );
}

export function Sliders() {
  return (
    <div className="column" style={{ width: 320, paddingTop: 18 }}>
      <Slider
        aria-label="Volume"
        defaultValue={25}
        valueLabelDisplay="auto"
        name="volume"
        onChange={(_, value, index) => record("change", value, index)}
        onChangeCommitted={(_, value) => record("commit", value)}
        marks={[
          { value: 0, label: "Off" },
          { value: 50, label: "Half" },
          { value: 100, label: "Full" },
        ]}
      />
      <Slider
        size="sm"
        defaultValue={[20, 60]}
        color="danger"
        variant="soft"
        valueLabelDisplay="on"
        getAriaLabel={(index) => (index ? "Max" : "Min")}
        track="inverted"
        style={{ marginTop: 30 }}
      />
      <Slider defaultValue={66} variant="outlined" size="lg" disabled />
      <div style={{ height: 130 }}>
        <Slider
          orientation="vertical"
          color="success"
          defaultValue={40}
          marks
          step={20}
        />
      </div>
    </div>
  );
}
