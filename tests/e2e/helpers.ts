import { expect, type Page } from "@playwright/test";

export const headings = [
  /OPERATION\s*SUNFLOWER/u,
  /Улирлын даалгавар/u,
  "Нууц пакет",
  "Ирээдүйн Cybersecurity инженер",
  "LEVEL UP!",
  "Наранцэцгийн үр",
  "Амрах цаг",
  "2027 оны хүсэл",
  "Нууц бэлэг",
  "ШИНЭ ОНЫ МЭНД!",
];

export const heading = (page: Page, scene: number) =>
  page.getByRole("heading", { level: 1, name: headings[scene] });
export const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: typeof name === "string" });

export async function unlock(page: Page, recipient = "Б. Анхтогос") {
  await page.getByLabel("Хүлээн авагчийн нэр").fill(recipient);
  await button(page, "Холболт үүсгэх").click();
  await expect(page.getByText("Холболт баталгаажлаа.")).toBeVisible();
}

export async function proceed(page: Page, scene: number) {
  await button(page, "Дараах хэсэг").click();
  await expect(heading(page, scene)).toBeVisible();
}

export async function goToScene(page: Page, scene: number) {
  for (let i = 1; i <= scene; i++) await proceed(page, i);
}

export async function assertNoOverflow(page: Page, note: string) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
    note,
  ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));
}
