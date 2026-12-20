import { useState } from "react";
import {
  FormControl,
  FormHelperText,
  FormLabel,
  SvgIcon,
  Typography,
  Switch,
  Input,
  Textarea,
} from "tailwind-joy";
import { Checkbox } from "tailwind-joy/components";
import { record } from "../render";

export function Checkboxes() {
  const [checked, setChecked] = useState(true);
  return (
    <form
      className="column"
      onSubmit={(e) => {
        e.preventDefault();
        record("submit", ...new FormData(e.currentTarget).entries());
      }}
    >
      <Checkbox
        id="agree"
        label="Agreement"
        name="terms"
        value="yes"
        onChange={(e) => record("input", e.target.checked)}
        slotProps={{
          input: { onChange: (e) => record("slot", e.target.checked) },
          label: (state) => ({ "data-checked": String(state.checked) }),
        }}
      />
      <Checkbox
        size="sm"
        checked={checked}
        label="Controlled"
        name="option"
        onChange={(e) => {
          record("controlled", e.target.checked);
          setChecked(e.target.checked);
        }}
      />
      <Checkbox size="lg" indeterminate label="Mixed" />
      <Checkbox variant="soft" color="warning" label="Warning" />
      <Checkbox
        variant="plain"
        color="success"
        defaultChecked
        label="Success"
      />
      <Checkbox
        variant="outlined"
        color="danger"
        disabled
        label="Unavailable"
      />
      <Checkbox defaultChecked disabled label="Disabled checked" />
      <Checkbox disableIcon label="No icon" />
      <button
        type="submit"
        style={{
          font: "inherit",
          background: "none",
          padding: 0,
          border: 0,
          color: "inherit",
        }}
      >
        Submit
      </button>
    </form>
  );
}

export function Control() {
  return (
    <div className="column">
      <FormControl id="signup" required size="sm" error>
        <FormLabel>Signup</FormLabel>
        <Checkbox label="Accept" onChange={(e) => record(e.target.checked)} />
        <FormHelperText>Required field</FormHelperText>
      </FormControl>
      <FormControl id="disabled" disabled size="lg">
        <FormLabel>Disabled</FormLabel>
        <Checkbox label="Disabled option" defaultChecked />
        <FormHelperText>Read only</FormHelperText>
      </FormControl>
      <FormControl id="explicit" disabled>
        <Checkbox disabled={false} color="success" label="Override" />
      </FormControl>
      <FormLabel component="legend" required>
        Standalone
      </FormLabel>
      <FormHelperText component="span">Assistance</FormHelperText>
    </div>
  );
}

export function TypeScale() {
  const levels = [
    "h1",
    "h2",
    "h3",
    "h4",
    "title-lg",
    "title-md",
    "title-sm",
    "body-lg",
    "body-md",
    "body-sm",
    "body-xs",
  ] as const;
  return (
    <div style={{ width: 350 }}>
      {levels.map((level) => (
        <Typography key={level} level={level}>
          {level} text
        </Typography>
      ))}
      <Typography
        component="section"
        color="success"
        gutterBottom
        startDecorator="1"
        endDecorator="2"
      >
        Text{" "}
        <Typography variant="soft" color="danger">
          Nested
        </Typography>
      </Typography>
      <Typography
        noWrap
        variant="outlined"
        color="primary"
        onClick={() => record("type")}
      >
        This line is deliberately much too long to fit in a single line.
      </Typography>
      <SvgIcon
        titleAccess="Arrow"
        size="lg"
        color="warning"
        onClick={() => record("icon")}
      >
        <path d="M2 4L22 12L2 20Z" />
      </SvgIcon>
      <SvgIcon fontSize="sm">
        <svg viewBox="0 0 10 10" fill="none">
          <circle cx="5" cy="5" r="4" stroke="red" />
        </svg>
      </SvgIcon>
    </div>
  );
}

export function Switches() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="column">
      <Switch
        id="toggle"
        checked={checked}
        onChange={(e) => {
          record("controlled", e.target.checked);
          setChecked(e.target.checked);
        }}
        startDecorator="Off"
        endDecorator={(state) => (state.checked ? "Active" : "Idle")}
      />
      <Switch
        id="power"
        color="success"
        variant="outlined"
        size="sm"
        defaultChecked
        onChange={(e) => record("power", e.target.checked)}
      />
      <Switch variant="soft" size="lg" disabled color="danger" />
      <FormControl orientation="horizontal" id="news">
        <FormLabel>Subscribe</FormLabel>
        <Switch variant="plain" />
      </FormControl>
    </div>
  );
}

export function Fields() {
  const [value, setValue] = useState("");
  return (
    <div className="column">
      <FormControl required id="user">
        <FormLabel>Name</FormLabel>
        <Input
          placeholder="Name"
          value={value}
          onChange={(e) => {
            record(e.target.value);
            setValue(e.target.value);
          }}
          onFocus={() => record("focus")}
          onBlur={() => record("blur")}
          startDecorator="@"
          endDecorator="ABC"
        />
        <FormHelperText>Account name</FormHelperText>
      </FormControl>
      <Input size="sm" variant="soft" color="success" defaultValue="Small" />
      <Input
        size="lg"
        variant="plain"
        disabled
        placeholder="Unavailable"
        fullWidth
      />
      <Input variant="solid" color="warning" readOnly value="Read only" />
      <Textarea
        minRows={2}
        maxRows={3}
        placeholder="Comment"
        onChange={(e) => record("text", e.target.value)}
        startDecorator="Notes"
        endDecorator="Description"
      />
      <Textarea error size="sm" defaultValue="Invalid" />
      <Textarea size="lg" variant="soft" disabled defaultValue="Disabled" />
    </div>
  );
}

export function FormStates() {
  const [error, setError] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const common = { required: true, error, disabled };
  return (
    <div className="column">
      <button
        type="button"
        style={{
          font: "inherit",
          background: "none",
          border: 0,
          padding: 0,
          color: "inherit",
        }}
        onClick={() => setError(!error)}
      >
        Toggle error
      </button>
      <button
        type="button"
        style={{
          font: "inherit",
          background: "none",
          border: 0,
          padding: 0,
          color: "inherit",
        }}
        onClick={() => setDisabled(!disabled)}
      >
        Toggle disabled
      </button>
      <FormControl {...common} size="sm">
        <FormLabel>Contact</FormLabel>
        <Input data-testid="inherited" defaultValue="Sample" />
        <FormHelperText>Contact details</FormHelperText>
      </FormControl>
      <FormControl {...common} size="lg" orientation="horizontal">
        <FormLabel>Explicit</FormLabel>
        <Input
          data-testid="explicit"
          error={error}
          disabled={false}
          defaultValue="Phone"
        />
        <FormHelperText>Enter phone</FormHelperText>
      </FormControl>
      <FormControl {...common} color="success">
        <FormLabel>Message</FormLabel>
        <Textarea defaultValue="Hello" minRows={2} />
        <FormHelperText>Message details</FormHelperText>
      </FormControl>
      <FormControl {...common} orientation="horizontal">
        <Checkbox label="Yes" defaultChecked />
        <FormHelperText>Terms</FormHelperText>
      </FormControl>
    </div>
  );
}
