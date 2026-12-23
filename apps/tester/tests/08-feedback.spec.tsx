import { expect } from "@playwright/test";
import { parity } from "./compare";

parity("Alerts", ["Alert"], async ({ page, both, compare }) => {
  await expect(page.getByRole("alert")).toHaveCount(2);
  await expect(page.getByRole("status").getByTestId("lg")).toHaveText("Retry");
  await both((p) => p.getByRole("button", { name: "Dismiss" }).click());
  await expect(page.getByRole("alert")).toHaveCount(1);
  await compare("dismiss");
  expect(await page.evaluate(() => window.events)).toEqual([["dismiss"]]);
});
parity("Tips", ["Tooltip"], async ({ page, both, compare, freezeTime }) => {
  await freezeTime();
  await both((p) => p.getByRole("button", { name: "Help" }).hover());
  await both((p) => p.clock.runFor(249));
  expect(await page.getByRole("tooltip").count()).toBe(0);
  await both((p) => p.clock.runFor(1));
  await expect(page.getByRole("tooltip")).toHaveText("More information");
  await compare("shown");
  await both((p) => p.mouse.move(2, 2));
  await both((p) => p.clock.runFor(119));
  expect(await page.getByRole("tooltip").count()).toBe(1);
  await both((p) => p.clock.runFor(1));
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  await compare("hidden");
  await both((p) => p.keyboard.press("Tab"));
  await both((p) => p.keyboard.press("Tab"));
  await both((p) => p.clock.runFor(140));
  await compare("keyboard");
  await expect(page.getByRole("tooltip")).toHaveText("Edit");
  await both((p) => p.keyboard.press("Escape"));
  await compare("escape");
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  expect(await page.evaluate(() => window.events.slice(0, 2))).toEqual([
    ["open"],
    ["close"],
  ]);
});
parity(
  "Notifications",
  ["Snackbar"],
  async ({ page, both, compare, freezeTime }) => {
    await freezeTime();
    const notice = page.getByTestId("notice");
    const show = async () => {
      await both((p) => p.getByText("Notify").click());
      await both((p) => p.clock.runFor(10));
      await both((p) =>
        p
          .getByTestId("notice")
          .evaluate((el) => el.getAnimations().forEach((a) => a.finish())),
      );
    };
    await show();
    await compare("shown");
    await both((p) => p.getByText("Undo").hover());
    await both((p) => p.clock.runFor(3500));
    await expect(notice).toBeVisible();
    await compare("paused");
    await both((p) => p.mouse.move(2, 2));
    await both((p) => p.clock.runFor(599));
    expect(await page.evaluate(() => window.events.at(-1))).toEqual(["show"]);
    await both((p) => p.clock.runFor(1));
    expect(await page.evaluate(() => window.events.at(-1))).toEqual([
      "timeout",
    ]);
    await compare("exiting");
    await both((p) => p.clock.runFor(210));
    await expect(notice).toHaveCount(0);
    await compare("timeout");
    await show();
    await both((p) => p.getByText("Outside").click());
    await both((p) => p.clock.runFor(210));
    await compare("outside");
    await show();
    await both((p) => p.keyboard.press("Escape"));
    await both((p) => p.clock.runFor(210));
    await compare("escape");
    const events = await page.evaluate(() => window.events);
    expect(events).toContainEqual(["clickaway"]);
    expect(events).toContainEqual(["escapeKeyDown"]);
    expect(events.filter(([event]) => event === "unmount")).toHaveLength(3);
  },
);
