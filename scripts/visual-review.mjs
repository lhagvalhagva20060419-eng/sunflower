import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const output = new URL("../artifacts/visual/premium/", import.meta.url);
const origin = process.env.SUNFLOWER_QA_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({
  args:
    process.env.SUNFLOWER_QA_HARDWARE === "1"
      ? ["--use-gl=angle", "--use-angle=gl"]
      : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const labels = [
  "intro",
  "semester",
  "network",
  "career",
  "level",
  "sunflower",
  "cafe",
  "wish",
  "gift",
  "final",
];

async function captureJourney(name, contextOptions) {
  const target = new URL(`${name}/`, output);
  await mkdir(target, { recursive: true });
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (entry) => {
    if (entry.type() === "error") errors.push(entry.text());
  });
  await page.clock.setFixedTime(new Date("2026-12-31T14:36:27.000Z"));
  const button = (text) =>
    page.getByRole("button", { name: text, exact: true });
  const click = (text) => button(text).click();
  const main = page.getByRole("main");

  async function capture(index, extra = "") {
    const file = `${String(index + 1).padStart(2, "0")}-${labels[index]}${extra}.png`;
    await main.locator("#scene-title").waitFor();
    await page.locator(".film-cut").waitFor({ state: "hidden" });
    await page.evaluate(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      return document.fonts.ready.then(() => undefined);
    });
    await page.screenshot({
      fullPage: true,
      path: new URL(file, target).pathname,
    });
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      throw new Error(`Horizontal overflow in ${name}/${file}`);
    console.log(`${name}/${file}`);
  }

  try {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto(origin, { waitUntil: "networkidle" });
    if (response?.status() !== 200)
      throw new Error(`Preview returned ${response?.status()}`);
    await page.locator('.terminal-lines[data-boot-state="ready"]').waitFor();
    await capture(0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await click("Тохиргоо");
    await page
      .getByLabel("Дүрсний чанар")
      .selectOption(name === "desktop" ? "high" : "low");
    await click("Тохиргоог хаах");
    await page.getByLabel("Хүлээн авагчийн нэр").fill("Б. Анхтогос");
    await click("Холболт үүсгэх");
    await click("Аяллаа эхлүүлэх");

    await page.locator("progress[value='100']").waitFor();
    await capture(1);
    await click("Дараагийн даалгавар");

    for (const node of ["PC", "Switch", "Router", "Firewall", "Server"])
      await click(node);
    await page.waitForTimeout(470);
    await capture(2);
    await click("Үргэлжлүүлэх");

    await click("Blue Team");
    await capture(3);
    await click("Ирээдүй рүү");

    await page
      .locator('.stats-grid strong span[aria-hidden="true"]')
      .filter({ hasText: /^\+100$/u })
      .first()
      .waitFor();
    await capture(4);
    await click("2027 оны аяллаа үргэлжлүүлэх");

    if (name === "desktop")
      await page.locator("[data-renderer='webgl'] canvas").waitFor();
    for (const step of ["Үрээ тарих", "Услах", "Дэлбээлүүлэх"]) {
      await click(step);
      await page.waitForTimeout(420);
    }
    await page.waitForTimeout(850);
    await capture(5);
    await click("Амрах цаг");

    for (const object of ["Шоколад", "Ном", "Наранцэцэг", "Caramel latte"])
      await click(object);
    await page.waitForTimeout(700);
    await capture(6);
    await click("Хүслээ бодох");

    await click("Хүслээ тэнгэрт хөөргөх");
    await page.locator("#private-wish").waitFor({ state: "hidden" });
    await page.waitForTimeout(1050);
    await capture(7);
    await click("Үргэлжлүүлэх");

    if (name === "desktop")
      await page.locator("[data-renderer='webgl'] canvas").waitFor();
    await capture(8, "-closed");
    await click("Бэлгийг нээх");
    await page.waitForTimeout(name === "desktop" ? 2600 : 1280);
    await capture(8);
    if (name === "desktop") {
      const download = page.waitForEvent("download");
      await click("Ваучер хадгалах (PNG)");
      await (await download).saveAs(new URL("voucher.png", target).pathname);
      await click("Үргэлжлүүлэх");
    } else {
      await click("Хадгалахгүйгээр үргэлжлүүлэх");
    }

    await main.locator("#scene-title").waitFor();
    await page.waitForTimeout(850);
    await capture(9);
    await click("Дугтуйг нээх");
    await page.locator("#personal-letter").waitFor();
    await page.waitForTimeout(800);
    await capture(9, "-letter");
    if (name === "desktop") {
      const download = page.waitForEvent("download");
      await click("Мэндчилгээг хадгалах (PNG)");
      await (await download).saveAs(new URL("greeting.png", target).pathname);
    }
    if (errors.length) throw new Error(errors.join("\n"));
  } finally {
    await context.close();
  }
}

const viewports = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  },
  "mobile-320": {
    viewport: { width: 320, height: 690 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  },
};
const defaults =
  process.env.SUNFLOWER_QA_NARROW === "1"
    ? Object.keys(viewports)
    : ["desktop", "mobile"];
const selected = process.argv.length > 2 ? process.argv.slice(2) : defaults;

try {
  for (const name of selected) {
    if (!Object.hasOwn(viewports, name))
      throw new Error(`Unknown viewport: ${name}`);
    await captureJourney(name, viewports[name]);
  }
} finally {
  await browser.close();
}
