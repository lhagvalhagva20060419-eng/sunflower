import { expect, test } from "@playwright/test";
import { assertNoOverflow, button, heading, proceed, unlock } from "./helpers";

test("navigates the full static experience in the browser engine", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await button(page, "Тохиргоо").click();
  await page.getByLabel("Дүрсний чанар").selectOption("low");
  await button(page, "Тохиргоог хаах").click();
  await unlock(page);
  for (let id = 1; id <= 9; id++) {
    await proceed(page, id);
    await assertNoOverflow(page, `scene ${id + 1}`);
  }
  await button(page, "Дугтуйг нээх").click();
  await expect(
    page.getByRole("heading", { name: "Шинэ оны мэнд хүргэе, Анхтогос!" }),
  ).toBeVisible();
  await button(page, "Аяллыг дахин эхлүүлэх").click();
  await expect(heading(page, 0)).toBeVisible();
});
