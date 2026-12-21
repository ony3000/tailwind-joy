import type { Lang } from "../catalog";
import { properties, overrides } from "./properties";
import type { Translation } from "./components";

export interface API {
  polymorphic: boolean;
  propsName: string;
  slots: { name: string; element: string }[];
  properties: {
    name: string;
    required: boolean;
    type: string;
    default: string;
  }[];
}

// Some declaration comments describe only a single state or the type-map
// element. These are the elements and defaults used by the actual components.
const roots: Record<string, string> = {
  Box: "div",
  Container: "div",
  DialogTitle: "h2",
  Divider: "hr / div",
  FormHelperText: "div",
  MenuItem: "li",
  Typography: "p / levelMapping",
};
const defaults: Record<string, string> = {
  "Autocomplete.type": "text",
  "Autocomplete.isOptionEqualToValue": "(a, b) => a === b",
  "Autocomplete.componentName": "Autocomplete",
  "Autocomplete.clearIcon": "Clear",
  "Autocomplete.popupIcon": "ArrowDropDown",
  "Autocomplete.defaultValue": "multiple ? [] : null",
  "Autocomplete.handleHomeEndKeys": "!freeSolo",
  "Autocomplete.selectOnFocus": "!freeSolo",
  "Autocomplete.clearOnBlur": "!freeSolo",
  "Badge.anchorOrigin": '{ vertical: "top", horizontal: "right" }',
  "Button.loadingIndicator": "CircularProgress",
  "IconButton.loadingIndicator": "CircularProgress",
  "MenuButton.loadingIndicator": "CircularProgress",
  "Input.type": "text",
  "Checkbox.value": "on",
  "Checkbox.color": "neutral → primary",
  "Checkbox.variant": "outlined → solid",
  "Checkbox.checkedIcon": "✓",
  "Checkbox.indeterminateIcon": "−",
  "Radio.color": "neutral → primary",
  "Switch.color": "neutral → primary",
  "Select.size": "md",
  "Select.indicator": "Unfold",
  "Select.defaultValue": "null / []",
  "Snackbar.resumeHideDuration": "autoHideDuration / 2",
  "Slider.defaultValue": "min",
  "Slider.scale": "(value) => value",
  "Slider.track": "normal",
  "Tab.indicatorPlacement": "bottom / right",
  "Tabs.defaultValue": "0",
  "TabList.size": "Tabs.size",
  "TabPanel.size": "Tabs.size",
  "TabList.underlinePlacement": "bottom / right",
  "Typography.levelMapping": "h1–h4 → h1–h4, body-xs → span, … → p",
};
const specificTypes: Record<string, string> = {
  "Autocomplete.multiple": "boolean",
  "Autocomplete.freeSolo": "boolean",
  "Autocomplete.disableClearable": "boolean",
  "ToggleButtonGroup.value": "string | null | string[]",
  "ToggleButtonGroup.onChange":
    "(event: React.MouseEvent<HTMLElement>, value: string | null | string[]) => void",
  "Menu.placement": ["auto", "top", "bottom", "right", "left"]
    .flatMap((edge) =>
      ["", "-start", "-end"].map((suffix) => JSON.stringify(edge + suffix)),
    )
    .join(" | "),
};
const selectTypes: Record<string, string> = {
  value: "T | null  /  T[]",
  defaultValue: "T | null  /  T[]",
  multiple: "boolean",
  onChange:
    "(event: React.MouseEvent | React.KeyboardEvent | React.FocusEvent | null, value: T | null) => void  /  (event, value: T[]) => void",
  getSerializedValue:
    "(selected: SelectOption<T> | null | SelectOption<T>[]) => string | number | readonly string[] | undefined",
  renderValue:
    "(selected: SelectOption<T> | null | SelectOption<T>[]) => React.ReactNode",
};
const refs: Record<string, Translation> = {
  Tooltip: {
    en: "The ref is forwarded to the child trigger. Use slotProps.root for the popup.",
    ko: "ref는 트리거인 자식 요소로 전달됩니다. 팝업에는 slotProps.root를 사용합니다.",
  },
  Select: {
    en: "The ref points to the outer div even though the default event types use button. Attach a button ref with slotProps.button.ref.",
    ko: "기본 이벤트 타입은 button 기준이지만 ref는 외부 div로 전달됩니다. 버튼에는 slotProps.button.ref를 사용합니다.",
  },
};

export function reference(name: string, api: API, lang: Lang) {
  const ko = lang === "ko";
  const root =
    roots[name] ?? api.slots.find((slot) => slot.name === "root")?.element;
  const slots = api.slots.map((slot) =>
    slot.name === "root" && root ? { ...slot, element: root } : slot,
  );
  const rows = api.properties.map((prop) => {
    const key = name + "." + prop.name;
    const description = overrides[key] ?? properties[prop.name];
    if (!description) throw new Error(`Missing translation for ${key}`);
    const type =
      specificTypes[key] ||
      (name === "Select" && selectTypes[prop.name]) ||
      prop.type.replace(/^\((\(.*\) => .*)\)$/, "$1");
    const fallback =
      type === "boolean" && !["checked", "expanded", "open"].includes(prop.name)
        ? "false"
        : "";
    return {
      ...prop,
      type,
      description: description[lang],
      default: defaults[key] ?? (prop.default || fallback),
    };
  });
  const add = (
    name: string,
    type: string,
    value: string,
    description: string,
  ) => rows.push({ name, type, required: false, default: value, description });
  if (api.polymorphic) {
    add(
      "component",
      "React.ElementType",
      root ?? "",
      ko
        ? "스타일을 유지하면서 루트의 HTML 태그나 컴포넌트를 바꿉니다."
        : "Change the root tag or component while retaining the built-in styling.",
    );
  }
  if (slots.length) {
    add(
      "slots",
      api.propsName + '["slots"]',
      "{}",
      ko
        ? "아래 슬롯을 원하는 요소로 교체합니다. 전달받은 속성과 ref를 연결하세요."
        : "Replace a slot listed below. Forward the received props and ref to your element.",
    );
    add(
      "slotProps",
      api.propsName + '["slotProps"]',
      "{}",
      ko
        ? "슬롯마다 속성 객체나 ownerState를 받는 함수를 전달합니다."
        : "Pass an object or a function of ownerState for each slot.",
    );
  }
  if (root) {
    add(
      "ref",
      "React.Ref<Element>",
      "",
      refs[name]?.[lang] ??
        (ko
          ? `기본 루트 요소(${root})를 가리킵니다. 루트를 교체하면 대상도 바뀝니다.`
          : `Points to the root (${root} by default). Replacing the root changes the target.`),
    );
  }
  rows.sort(
    (a, b) =>
      Number(b.required) - Number(a.required) || a.name.localeCompare(b.name),
  );
  return { rows, slots };
}
