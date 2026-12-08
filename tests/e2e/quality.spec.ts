import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { assertNoOverflow, button, heading, proceed, unlock } from "./helpers";

const viewports = [
  { width: 320, height: 690 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 520, height: 820 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 844, height: 390 },
];

for (const viewport of viewports) {
  test(`lays out every scene at ${viewport.width} × ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      localStorage.setItem(
        "operation-sunflower.v1",
        JSON.stringify({ settings: { graphics: "low" } }),
      );
    });
    await page.goto("/");
    await assertNoOverflow(page, "intro");
    await unlock(page);
    for (let id = 1; id <= 9; id++) {
      await proceed(page, id);
      await assertNoOverflow(page, `scene ${id + 1}`);
    }
  });
}

test("uses touch and works with a blank wish on a narrow phone", async ({
  browser,
  baseURL,
}) => {
  const mobile = await browser.newContext({
    baseURL,
    isMobile: true,
    hasTouch: true,
    viewport: { width: 320, height: 690 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  try {
    const page = await mobile.newPage();
    await page.goto("/");
    await page.getByLabel("Хүлээн авагчийн нэр").fill("Ankhtogos");
    await button(page, "Холболт үүсгэх").tap();
    await button(page, "Аяллаа эхлүүлэх").tap();
    for (let id = 2; id <= 6; id++) await button(page, "Дараах хэсэг").tap();
    for (const [object, reply] of [
      ["Шоколад", /амттай дурсамжаар/u],
      ["Ном", /бичигдээгүй шинэ хуудас/u],
      ["Наранцэцэг", /Өвлийн дунд/u],
      ["Тоглоомон машин", /сонин сайхан газруудад/u],
    ] as const) {
      await button(page, object).tap();
      await expect(page.getByText(reply)).toBeVisible();
    }
    await button(page, "Caramel latte").tap();
    await expect(page.getByText(/андуураагүй байгаа биз/u)).toBeVisible();
    await button(page, "Хүслээ бодох").tap();
    await button(page, "Хүслээ тэнгэрт хөөргөх").tap();
    await expect(page.getByText(/хүссэн бүхэн бага багаар/u)).toBeVisible();
    await button(page, "Үргэлжлүүлэх").tap();
    await button(page, "Алгасах").tap();
    await expect(heading(page, 9)).toBeVisible();
    await assertNoOverflow(page, "touch finale");
  } finally {
    await mobile.close();
  }
});

test("supports keyboard navigation, settings, and reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Үндсэн хэсэг рүү" }),
  ).toBeFocused();
  await page.getByLabel("Хүлээн авагчийн нэр").focus();
  await page.keyboard.type("Anhtogos");
  await page.keyboard.press("ArrowLeft");
  await expect(heading(page, 0)).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Сайн уу, Б. Анхтогос.")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(heading(page, 1)).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(heading(page, 0)).toBeFocused();

  await button(page, "Тохиргоо").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("switch", { name: "Хөдөлгөөн багасгах" }),
  ).toBeChecked();
  await page.keyboard.press("ArrowRight");
  await expect(heading(page, 0)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(button(page, "Тохиргоо")).toBeFocused();
  await expect(page.locator(".scene-enter")).toHaveCSS(
    "animation-name",
    "none",
  );
});

type AudioStats = { instances: number; oscillators: number; running: number };

test("keeps sound off by default and enables original audio on interaction", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const Original = window.AudioContext;
    const stats = { instances: 0, oscillators: 0, running: 0 };
    Object.defineProperty(window, "__audioStats", { value: stats });
    window.AudioContext = class extends Original {
      constructor() {
        super();
        stats.instances++;
        this.addEventListener("statechange", () => {
          if (this.state === "running") stats.running++;
        });
      }

      createOscillator() {
        stats.oscillators++;
        return super.createOscillator();
      }
    };
  });

  const read = () =>
    page.evaluate(
      () => (window as Window & { __audioStats?: AudioStats }).__audioStats,
    );
  await page.goto("/");
  await expect(button(page, "Дууг асаах")).toBeVisible();
  expect(await read()).toMatchObject({ instances: 0, oscillators: 0 });
  await button(page, "Дууг асаах").click();
  await expect(button(page, "Дууг унтраах")).toBeVisible();
  await expect
    .poll(read)
    .toMatchObject({ instances: 1, running: 1, oscillators: 3 });
  await unlock(page);
  await expect.poll(async () => (await read())?.oscillators).toBeGreaterThan(3);

  await button(page, "Тохиргоо").click();
  await page.getByRole("switch", { name: "Арын хөгжим" }).uncheck();
  await page.getByRole("switch", { name: "Дууны эффект" }).uncheck();
  await expect(page.getByRole("slider", { name: "Дууны хэмжээ" })).toHaveValue(
    "0.45",
  );
  await page.getByRole("slider", { name: "Дууны хэмжээ" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("slider", { name: "Дууны хэмжээ" })).toHaveValue(
    "0.5",
  );
  await button(page, "Хөдөлгөөн түр зогсоох").click();
  await expect(page.locator(".experience")).toHaveAttribute(
    "data-paused",
    "true",
  );
  await button(page, "Хөдөлгөөн үргэлжлүүлэх").click();
  await expect(page.locator(".experience")).toHaveAttribute(
    "data-paused",
    "false",
  );
  await button(page, "Тохиргоог хаах").click();
  await expect(button(page, "Дууг асаах")).toBeVisible();
});

test("shows the local New Year countdown before and after midnight", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-30T14:57:56Z"));
  await page.goto("/");
  const countdown = page.getByRole("group", { name: /Улаанбаатарын цагаар/u });
  await expect(countdown).toContainText("01Өдөр");
  await expect(countdown).toContainText("01Цаг");
  await expect(countdown).toContainText("02Минут");
  await expect(countdown).toContainText("04Секунд");
  await page.clock.setFixedTime(new Date("2026-12-31T16:00:00Z"));
  await expect(countdown).toHaveText("2027 он эхэллээ!");
  await unlock(page);
  await proceed(page, 1);
});

test("has no automated WCAG A or AA issues across the scenes and settings", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  async function scan(where: string) {
    const report = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      report.violations.map((violation) => ({
        id: violation.id,
        nodes: violation.nodes.map(({ target, failureSummary }) => ({
          target,
          failureSummary,
        })),
      })),
      where,
    ).toEqual([]);
  }

  await scan("intro");
  await button(page, "Тохиргоо").click();
  await scan("settings");
  await page.getByLabel("Дүрсний чанар").selectOption("low");
  await button(page, "Тохиргоог хаах").click();
  await unlock(page);

  for (let id = 1; id <= 9; id++) {
    await proceed(page, id);
    if (id === 6) await button(page, "Caramel latte").click();
    if (id === 8) await button(page, "Бэлгийг нээх").click();
    await scan(`scene ${id + 1}`);
    if (id === 9) {
      await button(page, "Дугтуйг нээх").click();
      await scan("opened letter");
    }
  }
});
