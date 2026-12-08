import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const origin = process.env.SUNFLOWER_QA_URL || "http://127.0.0.1:4173";
const network = {
  latency: 100,
  downloadThroughput: 200000,
  uploadThroughput: 93750,
};
const cpuRate = 4;
const browser = await chromium.launch();

async function measure() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  try {
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.sunflowerLcp = 0;
      window.sunflowerSubmit = 0;
      document.addEventListener(
        "submit",
        (event) => {
          if (
            event.target instanceof Element &&
            event.target.matches(".intro-form")
          ) {
            window.sunflowerSubmit = performance.now();
          }
        },
        { capture: true },
      );
      new PerformanceObserver((list) => {
        const last = list.getEntries().at(-1);
        if (last) window.sunflowerLcp = last.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
    const driver = await context.newCDPSession(page);
    await driver.send("Network.enable");
    await driver.send("Network.setCacheDisabled", { cacheDisabled: true });
    await driver.send("Network.emulateNetworkConditionsByRule", {
      offline: false,
      matchedNetworkConditions: [{ urlPattern: "", ...network }],
    });
    await driver.send("Emulation.setCPUThrottlingRate", { rate: cpuRate });
    await page.goto(origin, { waitUntil: "load" });
    await page.getByLabel("Хүлээн авагчийн нэр").fill("Анхтогос");
    await page.getByRole("button", { name: "Холболт үүсгэх" }).click();
    await page.getByText("Холболт баталгаажлаа.").waitFor();
    const opening = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource");
      const scripts = resources.filter((resource) =>
        new URL(resource.name).pathname.endsWith(".js"),
      );
      return {
        nameSubmitMs: Math.round(window.sunflowerSubmit),
        responseToNameMs: Math.round(performance.now()),
        firstContentfulPaintMs: Math.round(
          performance.getEntriesByName("first-contentful-paint")[0]
            ?.startTime ?? 0,
        ),
        largestContentfulPaintMs: Math.round(window.sunflowerLcp),
        jsTransferBytes: scripts.reduce(
          (sum, resource) => sum + resource.transferSize,
          0,
        ),
        totalTransferBytes:
          nav.transferSize +
          resources.reduce((sum, resource) => sum + resource.transferSize, 0),
        scriptPaths: scripts.map((resource) => new URL(resource.name).pathname),
      };
    });

    for (const scene of [
      "semester",
      "network",
      "career",
      "level",
      "sunflower",
    ]) {
      await page
        .getByRole("button", { name: "Дараах хэсэг", exact: true })
        .click();
      await page.locator(`main.scene-${scene} #scene-title`).waitFor();
    }
    await page.locator(".scene-canvas").waitFor({ state: "attached" });
    await page.waitForLoadState("networkidle");
    const after = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .map((resource) => new URL(resource.name).pathname)
        .filter((path) => path.endsWith(".js")),
    );
    return {
      ...opening,
      deferredScriptRequests: [
        ...new Set(after.filter((path) => !opening.scriptPaths.includes(path))),
      ],
    };
  } finally {
    await context.close();
  }
}

try {
  const samples = [];
  for (let run = 0; run < 3; run++) samples.push(await measure());
  const median = (key) =>
    samples.map((sample) => sample[key]).sort((a, b) => a - b)[1];
  const report = {
    browser: `Chromium ${browser.version()}`,
    viewport: "390x844 @2x, touch",
    network: "100 ms, 1.6 Mbps download, 0.75 Mbps upload",
    cpuSlowdown: cpuRate,
    medians: Object.fromEntries(
      [
        "nameSubmitMs",
        "responseToNameMs",
        "firstContentfulPaintMs",
        "largestContentfulPaintMs",
        "jsTransferBytes",
        "totalTransferBytes",
      ].map((key) => [key, median(key)]),
    ),
    samples,
  };
  const folder = new URL("../artifacts/", import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(
    new URL("performance-premium.json", folder),
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(JSON.stringify({ ...report, samples: undefined }, null, 2));
} finally {
  await browser.close();
}
