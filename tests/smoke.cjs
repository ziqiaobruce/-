// Run against the development server: node tests/smoke.cjs
// Requires Playwright and a Chromium installation in the development environment.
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
      viewport: { width: 1440, height: 1000 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(process.env.MUSE_URL || "http://127.0.0.1:8000/");
    await page.waitForSelector("#loading.done");
    assert.equal(await page.locator("canvas").count(), 1);
    assert.equal(await page.locator("[data-room]").count(), 3);
    await page.click("#toggle-tools");
    await page.click('[data-theme="chinese"]');
    assert.match(await page.locator("#theme-caption").textContent(), /中式/);
    await page.click('[data-color="sage"]');
    assert.equal(await page.locator("#palette-name").textContent(), "雾松绿");
    await page.locator("#light-slider").fill("35");
    assert.equal(await page.locator("#light-label").textContent(), "暮色微光");
    await page.click("#plant-toggle");
    assert.equal(
      await page.locator("#plant-toggle").getAttribute("aria-pressed"),
      "false",
    );
    if (await page.locator(".design-panel").isHidden())
      await page.click("#toggle-tools");
    await page.click('[data-tab="display"]');
    await page.click("#add-pedestal");
    assert.match(
      await page.locator("#selected-item").textContent(),
      /空白展位/,
    );
    await page.locator("#position-x").fill("2.4");
    await page.locator("#position-z").fill("2.1");
    await page.locator("#rotation").fill("45");
    await page.locator('[data-place="vase"]').first().click({ force: true });
    assert.match(
      await page.locator("#selected-item").textContent(),
      /古典双耳瓶/,
    );
    await page.click("#save-button");
    let saved = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("muse-space-v1")),
    );
    let current = saved.rooms.find((r) => r.id === saved.activeRoom);
    assert.equal(current.theme, "chinese");
    assert.equal(current.color, "sage");
    assert.equal(current.light, 35);
    assert.equal(current.plants, false);
    assert.equal(current.items.at(-1).x, 2.4);
    assert.equal(current.items.at(-1).rot, 45);
    await page.reload();
    await page.waitForSelector("#loading.done");
    assert.match(await page.locator("#theme-caption").textContent(), /中式/);
    assert.equal(await page.locator("#palette-name").textContent(), "雾松绿");
    await page.click("#add-room");
    await page.fill("#room-name", "秋日记忆");
    await page.selectOption("#room-style", "egyptian");
    await page.locator('#room-form button[type="submit"]').click();
    assert.equal(await page.locator("#room-caption").textContent(), "秋日记忆");
    assert.match(await page.locator("#theme-caption").textContent(), /埃及式/);
    await page
      .locator('[data-place="mountain"]')
      .first()
      .click({ force: true });
    if (await page.locator(".design-panel").isHidden())
      await page.click("#toggle-tools");
    await page.click('[data-tab="display"]');
    await page.click("#remove-display");
    assert.equal(await page.locator("#selected-type").textContent(), "未选择");
    await page.click("#rename-button");
    await page.fill("#museum-title", "我的秋日博物馆");
    await page.locator("#rename-form button").click();
    assert.equal(
      await page.locator(".museum-name>div>span").textContent(),
      "我的秋日博物馆",
    );
    await page.click("#preview-button");
    assert.equal(await page.locator(".design-panel").isVisible(), false);
    await page.click("#exit-preview");
    assert.equal(await page.locator(".design-panel").isVisible(), true);
    const png = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=",
      "base64",
    );
    await page.locator("#file-input").setInputFiles({
      name: "我的第一张照片.png",
      mimeType: "image/png",
      buffer: png,
    });
    await page.waitForFunction(
      () => document.querySelector("#collection-count").textContent === "09",
    );
    await page.click("#save-button");
    await page.reload();
    await page.waitForSelector("#loading.done");
    assert.equal(await page.locator("#collection-count").textContent(), "09");
    await page.click('[data-page="collection"]');
    await page.fill("#archive-search", "我的第一张照片");
    assert.equal(await page.locator("#archive-grid [data-card]").count(), 1);
    await page.locator("#archive-grid [data-card]").click();
    assert.equal(
      await page.locator("#modal-content h2").textContent(),
      "我的第一张照片",
    );
    await page.click("#detail-place");
    await page.click("[data-back]:visible");
    await page.click('[data-page="explore"]');
    await page.locator('[data-checkin="0"]').click();
    assert.match(
      await page.locator("#modal-content").textContent(),
      /不会核验实际位置/,
    );
    await page.click("#demo-checkin");
    assert.equal(await page.locator("#studio-page").isVisible(), true);
    await page.click('[data-room="main"]');
    if (await page.locator(".design-panel").isHidden())
      await page.click("#toggle-tools");
    await page.click('[data-tab="space"]');
    await page.click('[data-theme="european"]');
    await page.click("#save-button");
    await page.screenshot({
      path: "/tmp/muse-tested-desktop.png",
      fullPage: true,
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({
      path: "/tmp/muse-tested-mobile.png",
      fullPage: true,
    });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    assert.deepEqual(errors, []);
    console.log(
      "PASS: 3D startup, architecture/palette/light/plants, pedestal placement/rotation/removal, room creation, naming, visitor preview, image upload + IndexedDB restoration, local layout restoration, archive search, simulated check-in, mobile overflow, no runtime errors.",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
