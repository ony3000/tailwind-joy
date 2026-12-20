import { expect } from "@playwright/test";
import { parity } from "./compare";

parity("Selects", ["Select", "Option"], async ({ both, page, compare }) => {
  const button = page.getByRole("combobox").first();
  await both((p) => p.getByRole("combobox").first().click());
  await compare("open");
  const listbox = page.getByRole("listbox");
  await expect(listbox).toBeVisible();
  const rect = await listbox.boundingBox();
  const anchor = await button.locator("..").boundingBox();
  expect(rect?.width).toBe(anchor?.width);
  expect(rect?.y).toBe(anchor!.y + anchor!.height + 4);
  await both((p) => p.getByRole("option", { name: "Barcelona" }).click());
  await compare("reselect");
  expect(await page.evaluate(() => window.events)).toEqual([
    ["open", true],
    ["open", false],
    ["close"],
  ]);
  await both((p) => p.getByRole("combobox").first().click());
  await both((p) => p.keyboard.press("ArrowDown"));
  await compare("skip-disabled");
  await both((p) => p.keyboard.press("Enter"));
  await expect(button).toHaveText("Busan");
  await expect(page.locator("input[name=city]")).toHaveValue("Busan");
  await compare("submit");
  await both((p) => p.getByRole("combobox", { name: "Many" }).click());
  await both((p) => p.getByRole("option", { name: "Athens" }).click());
  await compare("multiple");
  await expect(page.getByRole("option", { selected: true })).toHaveCount(2);
  await both((p) => p.keyboard.press("Escape"));
  await compare("escape");
  await expect(listbox).toBeHidden();
});
