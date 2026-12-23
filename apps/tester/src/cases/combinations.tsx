import { useRef, useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Checkbox,
  Chip,
  FormControl,
  Grid,
  IconButton,
  Input,
  Link,
  Radio,
  Sheet,
  Stack,
  SvgIcon,
  Switch,
  Textarea,
  Typography,
  Select,
  Option,
  CircularProgress,
  LinearProgress,
  ButtonGroup,
  ToggleButtonGroup,
  Skeleton,
  Slider,
  AspectRatio,
} from "tailwind-joy";
import { record } from "../render";

const colors = ["primary", "neutral", "danger", "success", "warning"] as const;
const variants = ["solid", "soft", "outlined", "plain"] as const;
const sizes = ["sm", "md", "lg"] as const;
const icon = (
  <SvgIcon>
    <circle cx="12" cy="12" r="7" />
  </SvgIcon>
);
const matrix = colors.flatMap((color, i) =>
  variants.map((variant, j) => ({
    color,
    variant,
    size: sizes[(i + j) % sizes.length],
  })),
);

export function Palette() {
  const [disabled, setDisabled] = useState(false);
  return (
    <div className="column" style={{ gap: 4 }}>
      <Button onClick={() => setDisabled(!disabled)}>Toggle</Button>
      {matrix.map((props, index) => (
        <div className="row" key={index}>
          <Button
            {...props}
            disabled={disabled}
            onClick={() => record("press", index)}
          >
            {props.color}
          </Button>
          <IconButton
            {...props}
            disabled={disabled}
            aria-label={"icon-" + index}
          >
            {icon}
          </IconButton>
          <Checkbox
            {...props}
            defaultChecked={index % 2 === 0}
            disabled={disabled}
            label="Check"
          />
          <Radio
            {...props}
            defaultChecked={index % 2 === 1}
            disabled={disabled}
            label="Pick"
          />
          <Switch
            {...props}
            disabled={disabled}
            defaultChecked={index % 3 === 0}
          />
          <Chip
            {...props}
            disabled={disabled}
            onClick={() => record("chip", index)}
            startDecorator={icon}
          >
            Chip
          </Chip>
          <Badge {...props} badgeContent={index + 1}>
            <Avatar {...props}>T</Avatar>
          </Badge>
          <Alert {...props}>Info</Alert>
        </div>
      ))}
    </div>
  );
}

export function FieldVariants() {
  return (
    <div className="column" style={{ gap: 4 }}>
      {matrix.map((props, i) => (
        <div key={i} className="row">
          <Input
            {...props}
            defaultValue={props.variant}
            disabled={i % 5 === 1}
            style={{ width: 180 }}
            startDecorator={icon}
            endDecorator={
              <IconButton aria-label="more" size="sm">
                {icon}
              </IconButton>
            }
          />
          <Textarea
            {...props}
            disabled={i % 5 === 2}
            minRows={1}
            style={{ width: 160 }}
            placeholder={props.color}
          />
          <Select
            {...props}
            disabled={i % 5 === 3}
            style={{ width: 140 }}
            placeholder="Choose"
          >
            <Option value="ok">Ok</Option>
          </Select>
          <CircularProgress {...props} determinate value={60} />
          <div style={{ width: 120 }}>
            <LinearProgress {...props} determinate value={50} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Inversions() {
  return (
    <div className="column">
      {colors.map((color) => (
        <div className="row" key={color}>
          {(["solid", "soft"] as const).map((variant) => (
            <Sheet
              key={variant}
              className="column"
              invertedColors
              variant={variant}
              color={color}
              style={{ padding: 8, gap: 6 }}
            >
              <div className="row">
                <Typography level="title-sm">{color}</Typography>
                <Link href="#test">More</Link>
                <Checkbox label="Check" defaultChecked />
              </div>
              <div className="row">
                <Button size="sm">Action</Button>
                <Button size="sm" variant="outlined">
                  Back
                </Button>
                <Chip size="sm" color="danger">
                  Cancel
                </Chip>
              </div>
            </Sheet>
          ))}
        </div>
      ))}
    </div>
  );
}

export function NestedLayout() {
  return (
    <div className="column">
      <Grid container columns={8} spacing={2} style={{ width: "100%" }}>
        <Grid container size={6} data-testid="nested">
          <Grid size={4}>Nested</Grid>
          <Grid size={4}>Second</Grid>
        </Grid>
        <Grid size={2}>Right</Grid>
        <Grid
          container
          size={8}
          columnSpacing={{ xs: 1, md: 3 }}
          columns={{ xs: 6, sm: 12 }}
        >
          <Grid size={{ xs: 3, md: "auto" }}>Inside</Grid>
          <Grid offset="auto" size={{ xs: "grow", sm: 2 }}>
            After
          </Grid>
        </Grid>
        <>
          <Grid size={2}>Fragment</Grid>
          <Grid size={4} offset={1}>
            Four
          </Grid>
        </>
        <Grid size={{ xs: 4, sm: false, md: 6 }}>Optional</Grid>
      </Grid>
      <Stack
        spacing={[1, 2, null, 3]}
        direction={["row-reverse", "column-reverse", null, "row"]}
      >
        <span>One</span>
        <span>Two</span>
      </Stack>
      <Skeleton
        variant="rectangular"
        width={{ xs: 120, md: 158 }}
        height={[12, 22, 32]}
      />
      <AspectRatio ratio="16/9" style={{ width: 180 }} minHeight={100}>
        <span>16:9</span>
      </AspectRatio>
    </div>
  );
}

export function SlotRefs() {
  const root = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLLabelElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const action = useRef<{ focusVisible: () => void }>(null);
  return (
    <div className="column">
      <FormControl required>
        <Checkbox
          label="Accept"
          ref={root}
          slotProps={{
            label: { ref: label, className: "label-test" },
            input: (state) => ({
              ref: input,
              "data-checked": String(state.checked),
              onChange: (e) => record("input", e.target.checked),
            }),
            root: { className: "root-test" },
          }}
          onChange={(e) => record("change", e.target.checked)}
        />
      </FormControl>
      <Button
        action={action}
        slotProps={{ startDecorator: { component: "em", "data-testid": "em" } }}
        startDecorator="*"
        onClick={() => {
          record(
            root.current?.tagName,
            label.current?.textContent,
            input.current?.checked,
          );
          input.current?.focus();
        }}
      >
        Inspect
      </Button>
      <Button onClick={() => action.current?.focusVisible()}>Focus</Button>
      <Input
        defaultValue="Value"
        slotProps={{
          input: {
            autoComplete: "off",
            placeholder: "placeholder",
            "data-testid": "native",
          },
        }}
      />
      <ButtonGroup variant="plain" size="sm" spacing={1}>
        <Button>Previous</Button>
        <IconButton aria-label="next">{icon}</IconButton>
      </ButtonGroup>
      <ToggleButtonGroup value="a" onChange={(_, value) => record(value)}>
        <span>
          <Button value="a">One</Button>
        </span>
        <span>
          <Button value="b" onClick={(e) => e.preventDefault()}>
            Two
          </Button>
        </span>
      </ToggleButtonGroup>
      <Slider
        style={{ width: 240 }}
        defaultValue={20}
        aria-label="Range"
        valueLabelDisplay="on"
        valueLabelFormat={(v) => v + "%"}
      />
    </div>
  );
}

export function TextColors() {
  return (
    <div className="column">
      <Typography
        textColor="neutral.500"
        level="h3"
        gutterBottom
        startDecorator={icon}
      >
        Heading
      </Typography>
      <Typography textColor="text.secondary" level="title-md">
        Secondary{" "}
        <Link href="#a" textColor="danger.400" underline="always">
          Action
        </Link>
      </Typography>
      <Typography variant="soft" textColor="#478123" level="title-sm">
        Hex color
      </Typography>
      <Typography
        textColor="rgba(20, 30, 180, 0.8)"
        endDecorator={
          <SvgIcon color="inherit" fontSize="inherit">
            <circle cx="12" cy="12" r="10" />
          </SvgIcon>
        }
      >
        CSS color
      </Typography>
      <Link
        href="#read"
        color="success"
        textColor="primary.500"
        startDecorator={icon}
      >
        Read
      </Link>
      <div className="row">
        <SvgIcon titleAccess="Example" htmlColor="#d12356" fontSize="lg">
          <circle cx="12" cy="12" r="7" />
        </SvgIcon>
        <SvgIcon color="primary" size="lg" fontSize="xs">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor">
            <rect x="1" y="2" width="10" height="12" />
          </svg>
        </SvgIcon>
        <SvgIcon fontSize="inherit">{icon.props.children}</SvgIcon>
      </div>
    </div>
  );
}
