import { expect } from "@playwright/test";
import { parity } from "./compare";

parity(
  "ButtonSemantics",
  ["Button", "IconButton", "ListItemButton", "Input", "Link"],
  async ({ page, both, compare }) => {
    for (const [index, key] of [
      "Tab",
      "Enter",
      "Space",
      "Tab",
      "Tab",
      "Space",
    ].entries()) {
      await both((p) => p.keyboard.press(key));
      await compare(key + index);
      if (key === "Tab")
        await expect(page.locator(":focus")).toHaveClass(/turned-on/);
    }
    await both((p) => p.getByTestId("custom-root").click());
    await both((p) => p.getByTestId("button-md").click());
    await compare("slot");
    expect(await page.evaluate(() => window.events)).toContainEqual(["slot"]);
  },
);
parity(
  "AnimationFrames",
  ["LinearProgress", "CircularProgress", "Skeleton"],
  async ({ page, both, compare }) => {
    expect(
      await page.evaluate(() => document.getAnimations().length),
    ).toBeGreaterThan(5);
    for (const ms of [190, 600, 1350, 1900]) {
      await both((p) =>
        p.evaluate((time) => {
          for (const animation of document.getAnimations()) {
            animation.pause();
            animation.currentTime = time;
          }
        }, ms),
      );
      await compare(ms + "ms");
    }
  },
);
parity(
  "LabelledDialog",
  ["Modal", "ModalDialog", "Typography", "ModalClose"],
  async ({ page, both, compare }) => {
    await both((p) => p.getByText("Browse").click());
    await expect(
      page.getByRole("dialog", { name: "Files" }),
    ).toHaveAccessibleDescription("Choose a folder");
    await compare("open");
    await both((p) => p.getByText("Resize").click());
    await compare("fullscreen");
    await both((p) => p.getByRole("button", { name: "Close dialog" }).click());
    await compare("closed");
  },
);

parity(
  "GroupedSearch",
  [
    "Autocomplete",
    "AutocompleteListbox",
    "ListSubheader",
    "AutocompleteOption",
  ],
  async ({ page, both, compare }) => {
    const first = "Name";
    await both((p) => p.getByPlaceholder(first).click());
    await compare("groups");
    await both((p) => p.getByPlaceholder(first).pressSequentially("a"));
    await compare("filter");
    await both((p) => p.keyboard.press("Enter"));
    await compare("accept");
    await both((p) => p.getByPlaceholder("Waiting").click());
    await expect(page.getByText("Please wait")).toBeVisible();
    await compare("loading");
    await both((p) => p.keyboard.press("Escape"));
    await both((p) => p.getByText("Finish").click());
    await both((p) => p.getByPlaceholder("Waiting").click());
    await expect(page.getByText("Nothing here")).toBeVisible();
    await compare("empty");
    await both((p) => p.getByPlaceholder("Create").fill("New Place"));
    await both((p) => p.keyboard.press("Enter"));
    await compare("freeSolo");
    expect(await page.evaluate(() => window.events)).toContainEqual([
      "free",
      "New Place",
      "createOption",
    ]);
  },
);
parity(
  "ObjectSelection",
  ["Select", "Option", "FormControl", "Chip"],
  async ({ page, both, compare }) => {
    await both((p) => p.getByRole("combobox").click());
    await compare("open");
    await both((p) => p.keyboard.press("c"));
    await compare("typeahead");
    await both((p) => p.keyboard.press("Enter"));
    await compare("chosen");
    await both((p) => p.getByRole("button", { name: "Send" }).click());
    await compare("submit");
    expect(await page.evaluate(() => window.events)).toContainEqual([
      "data",
      { friend: "2" },
    ]);
  },
);
parity(
  "Overlay",
  ["Checkbox", "Link", "Typography", "Sheet"],
  async ({ page, both, compare }) => {
    await both((p) => p.keyboard.press("Tab"));
    await compare("checkbox-focus");
    await both((p) => p.keyboard.press("Tab"));
    await compare("link-focus");
    for (const name of ["Whole area", "More details"]) {
      await both(async (p) => {
        const rect = (await p.getByText(name).boundingBox())!;
        await p.mouse.click(rect.x + 8, rect.y + 4);
      });
      await compare(name);
    }
    expect(await page.evaluate(() => window.events)).toEqual([
      ["checkbox", true],
      ["link"],
    ]);
  },
);

parity("RangeControls", ["Slider"], async ({ both, page, compare }) => {
  await both((p) => p.keyboard.press("Tab"));
  await compare("focus");
  for (const key of [
    "ArrowRight",
    "End",
    "Home",
    "Tab",
    "ArrowLeft",
    "Tab",
    "PageUp",
    "Tab",
    "ArrowUp",
  ]) {
    await both((p) => p.keyboard.press(key));
    await compare("press-" + key);
  }
  expect(await page.evaluate(() => window.events)).toContainEqual([
    "range",
    "volume",
    [50, 75],
    0,
  ]);
});
parity(
  "ReplacementSlots",
  ["Checkbox", "Switch", "Button", "Input"],
  async ({ page, both, compare }) => {
    await expect(page.getByTestId("lg-off")).toHaveClass(/special-label/);
    await both((p) => p.getByRole("checkbox").click());
    await compare("checked");
    await expect(page.getByTestId("lg-on")).toHaveText("Enabled");
    await both((p) => p.getByRole("switch").click());
    await compare("switch");
    await expect(page.getByTestId("no")).toHaveCount(1);
  },
);
