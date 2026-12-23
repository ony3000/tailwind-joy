import { expect } from "@playwright/test";
import { parity } from "./compare";

parity("Buttons", ["Button", "IconButton"], async ({ both, page, compare }) => {
  await both((p) => p.keyboard.press("Tab"));
  await compare("focus");
  await both((p) => p.keyboard.press("Enter"));
  await both((p) => p.getByRole("button", { name: "Go" }).hover());
  await compare("hover");
  await both((p) => p.mouse.down());
  await compare("down");
  await both((p) => p.mouse.up());
  await both((p) =>
    p.getByText("Loading").evaluate((el) => (el as HTMLButtonElement).click()),
  );
  await compare("click");
  expect(await page.evaluate(() => window.events)).toEqual([["save"], ["go"]]);
});
parity("Progress", ["CircularProgress", "Divider"], async ({ page }) => {
  await expect(page.getByRole("progressbar")).toHaveCount(4);
  await expect(page.getByRole("progressbar").nth(1)).toHaveAttribute(
    "aria-valuenow",
    "41",
  );
  await expect(page.getByRole("separator")).toHaveCount(4);
  await expect(page.getByText("or", { exact: true })).toHaveAttribute(
    "aria-orientation",
    "vertical",
  );
});
parity(
  "Groups",
  ["ButtonGroup", "ToggleButtonGroup"],
  async ({ both, page, compare }) => {
    await expect(page.getByText("Start")).toBeDisabled();
    for (const text of ["Change", "Blue", "Blue", "Beta", "Alpha"]) {
      await both((p) => p.getByText(text, { exact: true }).click());
      await compare(text);
    }
    await expect(page.getByText("Beta")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await page.evaluate(() => window.events)).toEqual([
      ["custom"],
      ["single", "blue"],
      ["single", null],
      ["multi", ["a", "b"]],
      ["multi", ["b"]],
    ]);
  },
);

parity("Radios", ["RadioGroup", "Radio"], async ({ page, both, compare }) => {
  await both((p) => p.keyboard.press("Tab"));
  await compare("focus");
  await both((p) => p.keyboard.press("ArrowDown"));
  await expect(page.getByLabel("Large")).toBeChecked();
  await compare("arrow");
  await both((p) => p.getByLabel("Second").click());
  await compare("click");
});
parity("Chips", ["Chip", "ChipDelete"], async ({ page, both, compare }) => {
  await both((p) => p.getByRole("button", { name: "Action" }).click());
  await compare("action");
  await both((p) => p.getByLabel("Delete", { exact: true }).click());
  await both((p) => p.keyboard.press("Delete"));
  await compare("delete");
  expect(await page.evaluate(() => window.events)).toEqual([
    ["click"],
    ["delete", "click"],
    ["delete", "keydown"],
  ]);
});

parity("Sliders", ["Slider"], async ({ page, both, compare }) => {
  await both((p) => p.keyboard.press("Tab"));
  await compare("focus");
  await both((p) => p.keyboard.press("ArrowRight"));
  await compare("key");
  await expect(page.getByLabel("Volume")).toHaveValue("26");
  await both(async (p) => {
    const box = (await p.getByLabel("Volume").locator("../..").boundingBox())!;
    await p.mouse.move(box.x + box.width / 4, box.y + box.height / 2);
    await p.mouse.down();
    await p.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2, {
      steps: 5,
    });
  });
  await compare("dragging");
  await both((p) => p.mouse.up());
  await compare("commit");
  expect((await page.evaluate(() => window.events)).at(-1)).toEqual([
    "commit",
    75,
  ]);
});
