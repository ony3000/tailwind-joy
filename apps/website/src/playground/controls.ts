const size = ["md", "sm", "lg"] as const;
const color = ["primary", "neutral", "success", "danger", "warning"] as const;
const variant = ["solid", "soft", "outlined", "plain"] as const;

const neutral = ["neutral", "primary", "success", "danger", "warning"] as const;
const outlined = ["outlined", "soft", "plain", "solid"] as const;
const soft = ["soft", "solid", "outlined", "plain"] as const;
const orientation = ["horizontal", "vertical"] as const;
const spacing = [1, 0, 2, 3] as const;

// null is the serializable "use component default" choice for an Astro island.
type Choice = string | number | null;
export type Controls = Record<string, boolean | readonly Choice[]>;

// The first option is the initial value. A boolean creates a toggle.
export const controls = {
  Button: { variant, color, size, loading: false, disabled: false },
  Checkbox: {
    size,
    color: [null, ...color],
    defaultChecked: true,
    indeterminate: false,
    disabled: false,
  },
  Select: { size, variant: outlined, multiple: false, disabled: false },
  ButtonGroup: {
    orientation,
    spacing: [0, 1, 2],
    variant: outlined,
    disabled: false,
  },
  ToggleButtonGroup: {
    multiple: false,
    variant: outlined,
    color: neutral,
    disabled: false,
  },
  FormControl: { size, required: true, error: false, disabled: false },
  Input: {
    size,
    variant: outlined,
    decorators: true,
    error: false,
    disabled: false,
  },
  Textarea: { minRows: [2, 1, 3], maxRows: [5, 3, 8], size, variant: outlined },
  Radio: { orientation, size, disableIcon: false, disabled: false },
  Switch: { size, color, variant, disabled: false },
  Slider: {
    range: false,
    step: [5, 1, 10],
    size,
    marks: true,
    disabled: false,
  },
  Autocomplete: {
    size,
    variant: outlined,
    color: neutral,
    autoHighlight: true,
    openOnFocus: false,
  },
  Box: {
    component: ["section", "div", "article"],
    rounded: true,
    shadow: true,
  },
  Container: {
    maxWidth: ["xs", "sm", "md", "lg", "xl", "2xl"],
    disableGutters: false,
    fixed: false,
  },
  Stack: {
    direction: ["row", "column", "row-reverse"],
    spacing: [...spacing, "responsive"],
    divider: true,
    useFlexGap: true,
  },
  Grid: { span: [4, 3, 6, 12], spacing, wrap: ["wrap", "wrap-reverse"] },
  AspectRatio: {
    ratio: ["16 / 9", "4 / 3", "1 / 1", "2 / 1"],
    objectFit: ["cover", "contain", "fill"],
  },
  Typography: {
    level: ["h3", "h1", "title-lg", "body-md", "body-xs"],
    component: ["p", "h2", "span"],
    color: neutral,
  },
  SvgIcon: { size, color, titleAccess: true },
  Avatar: { size, variant: soft, color, image: true, overlap: true },
  Badge: {
    badgeContent: [8, 0, 42, 120],
    max: [99, 9],
    showZero: false,
    color,
    size,
  },
  Chip: { size, color, disabled: false },
  Divider: { orientation, label: true },
  Table: {
    size,
    hoverRow: true,
    stickyHeader: true,
    stripe: ["odd", "even", "none"],
  },
  List: { size, variant: outlined, color: neutral, sticky: false },
  Sheet: { variant: soft, color, invertedColors: true },
  Card: { size, variant: outlined, color: neutral, cover: true },
  Accordion: { multiple: false, size, variant: soft, disableDivider: false },
  Link: { underline: ["hover", "always", "none"], color, disabled: false },
  Breadcrumbs: { separator: ["/", "›", "·"], size },
  Tabs: { orientation, size, selectionFollowsFocus: false, keepMounted: false },
  Stepper: { orientation, size },
  Menu: {
    size,
    variant: outlined,
    placement: ["bottom-start", "bottom-end", "top-start"],
    disabled: false,
  },
  Modal: { size, variant: outlined, longContent: true, hideBackdrop: false },
  Drawer: {
    anchor: ["right", "left", "top", "bottom"],
    size,
    variant: soft,
    color: neutral,
  },
  Alert: {
    color: ["success", "warning", "danger", "primary", "neutral"],
    variant: soft,
    decorator: true,
  },
  Tooltip: {
    placement: ["top", "bottom", "left", "right"],
    arrow: true,
    color: neutral,
    variant,
  },
  Snackbar: {
    vertical: ["bottom", "top"],
    horizontal: ["center", "left", "right"],
    autoHideDuration: [4000, 2000, 8000],
    color,
  },
  CircularProgress: {
    determinate: true,
    value: [65, 0, 25, 50, 75, 100],
    size,
    color,
    variant: soft,
  },
  LinearProgress: {
    value: [40, 0, 20, 60, 80, 100],
    size,
    color,
    showValue: true,
    determinate: true,
  },
  Skeleton: {
    loading: true,
    animation: ["pulse", "wave", "none"],
    variant: ["rectangular", "text", "inline"],
  },
} as const satisfies Record<string, Controls>;

type Options = typeof controls;
type Value<T> = T extends readonly (infer V)[]
  ? V extends null
    ? undefined
    : V
  : boolean;
export type Settings<K extends keyof Options> = {
  [P in keyof Options[K]]: Value<Options[K][P]>;
} & { t: (en: string, ko: string) => string };

export type Values = Record<string, Choice | boolean>;
export function initialValues(options: Controls): Values {
  return Object.fromEntries(
    Object.entries(options).map(([name, value]) => [
      name,
      typeof value === "boolean" ? value : value[0],
    ]),
  );
}
