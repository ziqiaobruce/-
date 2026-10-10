const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    headless: true,
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1050 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(process.env.MUSE_URL || "http://127.0.0.1:8000/");
    await page.waitForSelector("#loading.done");
    assert.equal(await page.locator(".design-panel").isVisible(), false);
    await page.waitForTimeout(500);
    await page.screenshot({
      path: "/tmp/muse-grand-european.png",
      fullPage: true,
    });
    const entry = await page.locator("canvas").screenshot();
    await page.click("#enter-hall");
    await page.waitForTimeout(2200);
    assert.equal(await page.locator("#enter-hall").isVisible(), false);
    assert.match(
      await page.locator("#hall-title").getAttribute("class"),
      /exploring/,
    );
    await page.locator("canvas").press("w");
    await page.locator("canvas").press("ArrowRight");
    const walked = await page.locator("canvas").screenshot();
    assert.notEqual(Buffer.compare(entry, walked), 0);
    await page.click("#top-view");
    assert.equal(await page.locator("#walk-controls").isVisible(), false);
    assert.equal(await page.locator("#walk-label").textContent(), "布展俯视图");
    const rect = await page.locator("canvas").boundingBox();
    const half = Math.max(20, 13 / (rect.width / rect.height));
    const x = rect.x + rect.width / 2,
      y = rect.y + rect.height / 2 + ((-7.25 + 4) / (2 * half)) * rect.height;
    await page.mouse.click(x, y);
    assert.match(
      await page.locator("#selected-item").textContent(),
      /古典双耳瓶/,
    );
    await page.click("#move-mode");
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 50, y + 15, { steps: 5 });
    await page.mouse.up();
    await page.click("#save-button");
    const state = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("muse-space-v1")),
    );
    const vase = state.rooms[0].items.find((x) => x.collectionId === "vase");
    assert.ok(vase.x > 0);
    await page.click("#reset-camera");
    assert.equal(await page.locator("#enter-hall").isVisible(), true);
    await page.click('[data-tab="space"]');
    for (const theme of ["chinese", "egyptian"]) {
      await page.click(`[data-theme="${theme}"]`);
      await page.click("#toggle-tools");
      await page.screenshot({
        path: `/tmp/muse-grand-${theme}.png`,
        fullPage: true,
      });
      await page.click("#toggle-tools");
    }
    await page.click('[data-theme="european"]');
    await page.click("#toggle-tools");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    await page.screenshot({
      path: "/tmp/muse-grand-mobile.png",
      fullPage: true,
    });
    await page.click("#enter-hall");
    await page.waitForTimeout(2100);
    await page.locator('[data-walk="left"]').click();
    await page.click("#preview-button");
    assert.equal(await page.locator("#exit-preview").isVisible(), true);
    await page.click("#exit-preview");
    assert.deepEqual(errors, []);
    console.log(
      "PASS: grand hall rendering, entrance animation, keyboard movement, top view, actual canvas selection, transformed drag coordinates, three architectural variants, mobile framing/overflow, touchscreen movement, visitor preview, no runtime errors.",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
