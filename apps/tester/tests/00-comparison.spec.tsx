import { test } from "@playwright/test";
import { pair } from "./compare";

test("identical controls pass and a 1px shift fails", async ({ browser }) => {
  const view = await pair(browser, "Checkboxes", "light", true);
  await view.compare("identical");
  await view.page.addStyleTag({ content: "#fixture { padding-left:33px }" });
  await view.compare("shift", "pixel");
  await view.close();
});
test("missing change events are detected independently", async ({
  browser,
}) => {
  const view = await pair(browser, "Checkboxes", "light", true);
  await view.both((p) =>
    p.getByRole("checkbox", { name: "Agreement" }).click(),
  );
  await view.page.evaluate(() => window.events.pop());
  await view.compare("missing", "event");
  await view.close();
});

test("a fill change within an allowed icon still fails", async ({
  browser,
}) => {
  const view = await pair(browser, "Checkboxes");
  await view.compare("shape-only");
  await view.page.addStyleTag({
    content: 'svg[data-testid="CheckIcon"] path { fill: #ff00dd !important; }',
  });
  await view.compare("fill", "icon");
  await view.close();
});
