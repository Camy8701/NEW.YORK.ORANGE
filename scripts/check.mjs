import puppeteer from "puppeteer-core";
import fs from "node:fs/promises";
await fs.mkdir("verification", { recursive: true });
const browser = await puppeteer.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  headless: true,
});
const p = await browser.newPage();
const errors = [];
const base = (process.env.BASE_URL || "http://127.0.0.1:5174").replace(
  /\/$/,
  "",
);
p.on("pageerror", (e) => errors.push(e.message));
const results = [];
for (const width of [1440, 390]) {
  await p.setViewport({ width, height: width === 1440 ? 1000 : 844 });
  for (const route of [
    "",
    "about-the-property",
    "suite-types",
    "team",
    "contact",
    "type-system",
    "404",
  ]) {
    await p.goto(base + "/" + route, {
      waitUntil: "networkidle0",
    });
    await new Promise((r) => setTimeout(r, 1400));
    await p.screenshot({
      path: `verification/${route || "home"}-${width}-top.png`,
    });
    for (
      let y = 0;
      y < (await p.evaluate(() => document.body.scrollHeight));
      y += 700
    ) {
      await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
      await new Promise((r) => setTimeout(r, 100));
    }
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await new Promise((r) => setTimeout(r, 900));
    await p.screenshot({
      path: `verification/${route || "home"}-${width}.png`,
      fullPage: true,
    });
    results.push({
      route: route || "/",
      width,
      ...(await p.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        brokenImages: [...document.images]
          .filter((i) => !i.complete || !i.naturalWidth)
          .map((i) => i.src),
        title: document.querySelector("h1,h2")?.textContent,
      }))),
    });
    console.log(results.at(-1));
  }
}
await p.goto(base + "/contact");
await p.locator('button[aria-label="Open menu"]').click();
await p.waitForSelector(".floating-nav.open");
await p.keyboard.press("Escape");
if (await p.$(".floating-nav.open")) errors.push("Escape did not close menu");
await p.type("input[name=name]", "Test");
await p.type("input[name=email]", "test@example.com");
await p.type("textarea", "Test only");
await p.click("button[type=submit],form button");
await p.waitForFunction(() =>
  document
    .querySelector("[role=status]")
    .textContent.includes("not configured"),
);
await p.goto(base + "/");
await p.locator("#feature-tab-2").click();
if (
  (await p.$eval("#feature-tab-2", (e) => e.getAttribute("aria-selected"))) !==
  "true"
)
  errors.push("Feature tab not selected");
await p.locator(".suite-row").click();
await p.waitForSelector(".suite-summary");
await p.emulateMediaFeatures([
  { name: "prefers-reduced-motion", value: "reduce" },
]);
const animation = await p.$eval(
  ".marquee>div",
  (e) => getComputedStyle(e).animationName,
);
if (animation !== "none") errors.push("Reduced motion not respected");
await fs.writeFile(
  "verification/check-results.json",
  JSON.stringify({ results, errors }, null, 2),
);
await browser.close();
if (errors.length || results.some((r) => r.overflow || r.brokenImages.length))
  process.exitCode = 1;
