import { expect } from "@playwright/test";
import { parity } from "./compare";
parity(
  "Cards",
  ["Card", "CardCover", "CardContent", "CardOverflow", "CardActions"],
  async ({ page, both, compare }) => {
    await expect(page.locator("article > [data-first-child]")).toHaveText(
      "Preview",
    );
    await expect(page.locator("article > [data-last-child]")).toHaveText(
      "Free shipping",
    );
    await expect(page.locator('[style*="linear-gradient"]')).toHaveAttribute(
      "data-first-child",
      "",
    );
    const divider = await page.getByRole("separator").last().boundingBox();
    expect(divider!.height).toBeGreaterThan(divider!.width);
    await both((p) => p.getByRole("button", { name: "Buy" }).click());
    await compare("buy");
    expect(await page.evaluate(() => window.events)).toEqual([["buy"]]);
  },
);
