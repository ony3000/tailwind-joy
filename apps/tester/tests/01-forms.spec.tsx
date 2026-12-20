import { expect } from "@playwright/test";
import { parity } from "./compare";

parity("Checkboxes", ["Checkbox"], async ({ both, page, compare }) => {
  await expect(page.getByLabel("Mixed")).toHaveAttribute(
    "aria-checked",
    "mixed",
  );
  await both((p) => p.locator("#agree").hover());
  await compare("hover");
  await both((p) => p.mouse.down());
  await compare("active");
  await both((p) => p.mouse.up());
  await compare("checked");
  await both(async (p) => {
    const box = (await p.getByText("Agreement").boundingBox())!;
    await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  });
  await both((p) => p.keyboard.press("Space"));
  await compare("space");
  await both((p) => p.keyboard.press("Tab"));
  await compare("focus");
  await both((p) => p.keyboard.press("Space"));
  await both((p) => p.getByText("Submit").click());
  await compare("submit");
  expect((await page.evaluate(() => window.events)).at(-1)).toEqual([
    "submit",
    ["terms", "yes"],
  ]);
});

parity(
  "Control",
  ["FormControl", "FormLabel", "FormHelperText"],
  async ({ both, page, compare }) => {
    await expect(page.locator("#signup")).toHaveAttribute(
      "aria-describedby",
      "signup-helper-text",
    );
    await expect(page.locator("#disabled")).toBeDisabled();
    await expect(page.locator("#explicit")).toBeEnabled();
    await both((p) => p.getByText("Signup").click());
    await compare("label");
    await expect(page.locator("#signup")).toBeChecked();
  },
);
parity(
  "TypeScale",
  ["Typography", "SvgIcon"],
  async ({ both, page, compare }) => {
    await expect(page.getByRole("img", { name: "Arrow" })).toHaveCount(1);
    await expect(
      page.locator("section > span:not(:first-child,:last-child)"),
    ).toHaveText("Nested");
    await both((p) => p.getByRole("img", { name: "Arrow" }).click());
    await both((p) => p.getByText("This line", { exact: false }).click());
    await compare("click");
    expect(await page.evaluate(() => window.events)).toEqual([
      ["icon"],
      ["type"],
    ]);
  },
);

parity("Switches", ["Switch"], async ({ both, page, compare }) => {
  await both((p) => p.keyboard.press("Tab"));
  await compare("focus");
  await both((p) => p.keyboard.press("Space"));
  await expect(page.locator("#toggle")).toBeChecked();
  await compare("keyboard");
  await both((p) => p.locator("#power").hover());
  await compare("hover");
  await both((p) => p.locator("#power").click());
  await compare("click");
  await expect(page.locator("#power")).not.toBeChecked();
});
parity("Fields", ["Input", "Textarea"], async ({ both, page, compare }) => {
  await both((p) => p.locator('label[for="user"]').click());
  await expect(page.locator("#user")).toBeFocused();
  await compare("focus");
  await both((p) => p.keyboard.type("Joy"));
  await compare("typed");
  await both((p) =>
    p.getByPlaceholder("Comment").fill("One\nTwo\nThree\nFour"),
  );
  await compare("growth");
  await both((p) => p.getByPlaceholder("Comment").fill("One"));
  await compare("shrink");
  expect(await page.evaluate(() => window.events)).toContainEqual(["blur"]);
});

parity(
  "FormStates",
  [
    "FormControl",
    "FormLabel",
    "FormHelperText",
    "Input",
    "Textarea",
    "Checkbox",
  ],
  async ({ both, page, compare, reference }) => {
    const inherited = reference.getByRole("textbox", { name: /Contact/ });
    const explicit = page.getByRole("textbox", { name: /Explicit/ });
    await expect(inherited).toHaveAccessibleDescription("Contact details");
    await expect(inherited).not.toHaveAttribute("aria-invalid", "true");
    await expect(explicit).toHaveAttribute("aria-invalid", "true");
    await both((p) => p.getByText("Toggle disabled").click());
    await compare("disabled");
    await expect(explicit).toBeEnabled();
    await expect(inherited).toBeDisabled();
    await both((p) => p.getByText("Toggle error").click());
    await compare("valid");
    await expect(explicit).not.toHaveAttribute("aria-invalid", "true");
  },
);
