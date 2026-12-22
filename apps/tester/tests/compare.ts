import { expect, test, type Browser, type Page } from "@playwright/test";
import { PNG } from "pngjs";
import { readFile, writeFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";

type Mode = "light" | "dark";
type Engine = "joy" | "tj";

const hostCSS = `
  :root[data-joy-color-scheme] {
    --joy-fontFamily-body: Arial;
    --joy-fontFamily-display: Arial;
    --joy-fontFamily-code: Arial;
  }
  body {
    font: 16px/1.5 Arial;
    background: var(--joy-palette-background-body);
    color: var(--joy-palette-text-primary);
    margin: 0;
  }
  #fixture { padding: 32px; }
  .column { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
  .row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  *, *::before, *::after {
    transition: none !important;
    animation-play-state: paused !important;
    caret-color: transparent !important;
  }
`;

async function open(
  browser: Browser,
  name: string,
  mode: Mode,
  engine: Engine,
) {
  const page = await browser.newPage({ colorScheme: mode });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (
      engine === "tj" &&
      ["error", "warning"].includes(msg.type()) &&
      !msg.text().includes("Failed to load resource")
    )
      errors.push(msg.text());
  });
  const script = await readFile(".cache/" + engine + ".js");
  const css =
    engine === "tj" ? await readFile(".cache/consumer.css", "utf8") : "";
  await page.route("http://test.local/**", async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/app.js") {
      await route.fulfill({
        contentType: "application/javascript",
        body: script,
      });
    } else if (path === "/" + name) {
      await route.fulfill({
        contentType: "text/html",
        body: `<!doctype html>
        <html lang="en" data-joy-color-scheme="${mode}">
        <head><meta charset="utf-8"><style id="app-css">${css}</style><style>${hostCSS}</style></head>
        <body><div id="fixture"></div><script src="/app.js"></script></body></html>`,
      });
    } else {
      await route.fulfill({ status: 404, body: "" });
    }
  });
  await page.goto("http://test.local/" + name);
  try {
    await page.waitForSelector("#fixture > *, body > [role]", {
      state: "attached",
      timeout: 3000,
    });
  } catch (error) {
    throw new Error([name, engine, ...errors, String(error)].join("\n"));
  }
  await page.evaluate(() => document.fonts.ready);
  return { page, errors };
}

const paused = new WeakSet<Page>();
async function capture(page: Page) {
  if (paused.has(page)) await page.clock.runFor(32);
  else
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
  const state = await page.evaluate(() => {
    const visible = Array.from(document.body.querySelectorAll("*")).filter(
      (el) =>
        !el.matches("script,style,link,svg *,#fixture") && !el.closest("head"),
    );
    const ids = new Map(
      visible.filter((el) => el.id).map((el, i) => [el.id, String(i)]),
    );
    const glyphs: Record<string, string> = {};
    const elements = visible.map((el, index) => {
      const rect = el.getBoundingClientRect();
      const box = [rect.x, rect.y, rect.width, rect.height];
      // Only Joy's rounded check, horizontal rule, and unfold shapes may
      // differ. Bounds, fill, and placement are still compared below.
      const path =
        el.matches("svg") &&
        el.querySelector("path:not([fill=none])")?.getAttribute("d");
      let glyph;
      if (path) {
        if (
          path.startsWith("M9 16.17 5.53") ||
          path === "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
        )
          glyph = "Check";
        if (path.startsWith("M19 13H5c-.55") || path === "M4 11h16v2H4z")
          glyph = "HorizontalRule";
        if (
          path.startsWith("m12 5.83 2.46") ||
          path ===
            "M12 5.83 15.17 9l1.41-1.41L12 3 7.41 7.59 8.83 9zm0 12.34L8.83 15l-1.41 1.41L12 21l4.59-4.59L15.17 15z"
        )
          glyph = "Unfold";
      }
      if (glyph && path && el.getAttribute("data-testid") === glyph + "Icon")
        glyphs[glyph] = path;
      const attrs: Record<string, string> = {};
      for (const a of el.attributes) {
        if (
          /^(viewBox$|focusable$|autocomplete$|role$|tabindex$|aria-|for$|name$|title$|href$|type$|disabled$|data-first-child$|data-last-child$|data-popper-placement$|required$|readonly$|placeholder$|data-checked$|data-test)/.test(
            a.name,
          )
        ) {
          attrs[a.name] =
            /^(for|aria-(labelledby|describedby|controls|activedescendant|owns))$/.test(
              a.name,
            )
              ? a.value
                  .split(" ")
                  .map((t) => ids.get(t) ?? t)
                  .join(" ")
              : a.value;
        }
      }
      const control =
        el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
      const style = getComputedStyle(el);
      const css = Object.fromEntries(
        [
          "color",
          "background-color",
          "padding",
          "margin",
          "border-width",
          "border-radius",
          "font-size",
          "font-weight",
          "line-height",
          "letter-spacing",
          "gap",
          "opacity",
          "outline",
          "outline-offset",
          "box-shadow",
          "cursor",
          "visibility",
          "text-decoration-line",
          "pointer-events",
          "display",
          "align-items",
          "justify-content",
          "flex-direction",
          "overflow",
          "animation-duration",
          "animation-delay",
          "animation-iteration-count",
          "animation-timing-function",
          "position",
          "z-index",
          "flex-grow",
          "flex-shrink",
          "flex-basis",
          "flex-wrap",
          "align-self",
          "object-fit",
          "text-overflow",
          "white-space",
          ...(el.matches("svg") ? ["fill", "transform"] : []),
          ...(parseFloat(style.borderWidth)
            ? ["border-color", "border-style"]
            : []),
        ].map((k) => [k, style.getPropertyValue(k)]),
      );
      return {
        index,
        tag: el.tagName,
        box,
        css,
        attrs,
        glyph,
        focus: el === document.activeElement,
        value: control ? el.value : undefined,
        checked: el instanceof HTMLInputElement ? el.checked : undefined,
      };
    });
    return {
      elements,
      glyphs,
      events: window.events,
      text: document.body.innerText,
    };
  });
  const a11y = await page.locator("body").ariaSnapshot();
  return { ...state, a11y };
}

type Shot = Awaited<ReturnType<typeof capture>>;

const screenshot = (page: Page, style?: string) =>
  // Recompute text shaping on both pages after any runtime style injection.
  page.screenshot({
    fullPage: true,
    caret: "hide",
    style: "html * { font-kerning: normal; }\n" + (style ?? ""),
  });

// Use the Joy path only during the render comparison, and only for known
// react-icons shapes. Even a background change inside the SVG must fail.
function normalizeIcons(before: Shot, after: Shot) {
  return Object.entries(after.glyphs)
    .map(([name, d]) => {
      const original = before.glyphs[name];
      if (!original || original === d) return "";
      return `svg[data-testid="${name}Icon"] path[d="${d}"] { d: path("${original}") !important; }`;
    })
    .join("\n");
}

function compareImages(reference: Buffer, target: Buffer) {
  const a = PNG.sync.read(reference);
  const b = PNG.sync.read(target);
  const width = Math.max(a.width, b.width),
    height = Math.max(a.height, b.height);
  const diff = new PNG({ width, height });
  let pixels = 0;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * a.width + x) * 4,
        j = (y * b.width + x) * 4,
        k = (y * width + x) * 4;
      if (
        x < a.width &&
        x < b.width &&
        y < a.height &&
        y < b.height &&
        a.data.readUInt32BE(i) === b.data.readUInt32BE(j)
      )
        continue;
      pixels++;
      diff.data.writeUInt32BE(0xf00050ff, k);
    }
  return { pixels, diff };
}

function differences(a: Shot, b: Shot) {
  const result: string[] = [];
  for (const k of ["text", "events", "a11y"] as const) {
    if (!isDeepStrictEqual(a[k], b[k]))
      result.push(`${k}: ${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}`);
  }
  for (let i = 0; i < Math.max(a.elements.length, b.elements.length); i++) {
    const row = a.elements[i],
      target = b.elements[i];
    if (!row || !target) {
      result.push("missing element " + i);
      continue;
    }
    if (isDeepStrictEqual(row, target)) continue;
    const { css, ...rest } = row,
      { css: other, ...otherRest } = target;
    for (const [key, value] of Object.entries({ ...rest, ...css })) {
      const actual = ({ ...otherRest, ...other } as Record<string, unknown>)[
        key
      ];
      if (!isDeepStrictEqual(value, actual))
        result.push(
          `${i} ${row.tag} ${key}: ${JSON.stringify(value)} → ${JSON.stringify(actual)}`,
        );
    }
  }
  return result;
}

export async function pair(
  browser: Browser,
  name: string,
  mode: Mode = "light",
  control = false,
) {
  const [a, b] = await Promise.all([
    open(browser, name, mode, "joy"),
    open(browser, name, mode, control ? "joy" : "tj"),
  ]);
  const pages = [a.page, b.page] as const;
  async function both(fn: (page: Page) => Promise<unknown>) {
    await Promise.all(pages.map((p) => fn(p)));
  }
  async function compare(label: string, negative?: "pixel" | "event" | "icon") {
    const [before, after] = await Promise.all(pages.map(capture));
    expect(a.errors.concat(b.errors)).toEqual([]);
    const style = normalizeIcons(before, after);
    const [joyPNG, comparedPNG] = await Promise.all([
      screenshot(a.page),
      screenshot(b.page, style),
    ]);
    const { pixels, diff } = compareImages(joyPNG, comparedPNG);
    const mismatch = differences(before, after);
    if (negative === "pixel") {
      expect(pixels).toBeGreaterThan(0);
      expect(mismatch.some((line) => line.includes("box:"))).toBe(true);
      return;
    }
    if (negative === "icon") {
      expect(mismatch).toHaveLength(0);
      expect(pixels).toBeGreaterThan(0);
      return;
    }
    if (negative === "event") {
      expect(pixels).toBe(0);
      expect(mismatch).toHaveLength(1);
      expect(mismatch[0]).toMatch(/^events:/);
      return;
    }
    if (pixels || mismatch.length) {
      const id = [name, mode, label].join("-");
      const actualPNG = style ? await screenshot(b.page) : comparedPNG;
      for (const [kind, body] of [
        ["joy", joyPNG],
        ["target", actualPNG],
        ["diff", PNG.sync.write(diff)],
      ] as const) {
        const path = test.info().outputPath(id + "-" + kind + ".png");
        await writeFile(path, body);
        await test
          .info()
          .attach(`${id}-${kind}`, { path, contentType: "image/png" });
      }
      const path = test.info().outputPath(id + "-results.json");
      await writeFile(
        path,
        JSON.stringify(
          {
            pixels,
            mismatch,
            events: [before.events, after.events],
            before: before.elements,
            after: after.elements,
          },
          null,
          2,
        ),
      );
      await test
        .info()
        .attach(id + "-results", { path, contentType: "application/json" });
      throw new Error(
        `${id}: ${pixels} changed pixels\n${mismatch.slice(0, 30).join("\n")}`,
      );
    }
  }
  async function freezeTime() {
    await both(async (page) => {
      const time = new Date("2026-01-01T00:00:00Z");
      await page.clock.install({ time });
      await page.clock.pauseAt(new Date(time.getTime() + 2000));
      paused.add(page);
    });
  }
  const close = () => both((page) => page.close());
  return {
    get errors() {
      return a.errors.concat(b.errors);
    },
    reference: a.page,
    page: b.page,
    both,
    compare,
    freezeTime,
    close,
  };
}

type Pair = Awaited<ReturnType<typeof pair>>;
export function parity(
  name: string,
  covers: (keyof typeof import("tailwind-joy"))[],
  exercise: (view: Pair) => Promise<void>,
) {
  for (const mode of ["light", "dark"] as const) {
    test(
      `${name} [${covers.join(", ")}] ${mode}`,
      { annotation: { type: "parity-" + mode, description: covers.join(",") } },
      async ({ browser }) => {
        const view = await pair(browser, name, mode);
        try {
          await view.compare("initial");
          await exercise(view);
          expect(view.errors).toEqual([]);
        } finally {
          await view.close();
        }
      },
    );
  }
}
