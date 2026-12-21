import {
  Autocomplete,
  AutocompleteListbox,
  AutocompleteOption,
  type AutocompleteListboxProps,
} from "tailwind-joy";
import type { Settings } from "../playground/controls";

function CityList({
  ownerState: _ownerState,
  ...props
}: AutocompleteListboxProps & { ownerState?: unknown }) {
  return <AutocompleteListbox {...props} />;
}

export default function Example({
  size,
  variant,
  color,
  autoHighlight,
  openOnFocus,
  t,
}: Settings<"Autocomplete">) {
  const cities = [
    t("Seoul", "서울"),
    t("Busan", "부산"),
    t("Incheon", "인천"),
    t("Jeju", "제주"),
  ];
  return (
    <Autocomplete
      className="w-72 max-w-full"
      options={cities}
      placeholder={t("Find a city", "도시 검색")}
      noOptionsText={t("No cities found", "검색 결과 없음")}
      clearText={t("Clear", "지우기")}
      openText={t("Open", "열기")}
      closeText={t("Close", "닫기")}
      size={size}
      color={color}
      variant={variant}
      autoHighlight={autoHighlight}
      openOnFocus={openOnFocus}
      slotProps={{
        input: { "aria-label": t("City", "도시") },
        listbox: { component: CityList, variant, color, size },
        option: { component: AutocompleteOption, color },
      }}
    />
  );
}
