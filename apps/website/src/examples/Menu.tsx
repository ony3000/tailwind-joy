import { useState } from "react";
import { Dropdown, Menu, MenuButton, MenuItem, MenuList } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  variant,
  placement,
  disabled,
  t,
}: Settings<"Menu">) {
  const [active, setActive] = useState(0);
  const views = [t("List", "목록"), t("Grid", "격자"), t("Map", "지도")];
  const items = views.map((label, index) => (
    <MenuItem
      key={label}
      selected={active === index}
      disabled={disabled && index === 1}
      onClick={() => setActive(index)}
    >
      {label}
    </MenuItem>
  ));
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Dropdown>
        <MenuButton size={size}>
          {t("View", "보기")} · {views[active]}
        </MenuButton>
        <Menu size={size} variant={variant} placement={placement}>
          {items}
        </Menu>
      </Dropdown>
      <MenuList
        aria-label={t("Views", "보기 방식")}
        variant={variant}
        size={size}
        className="w-32"
      >
        {items}
      </MenuList>
    </div>
  );
}
