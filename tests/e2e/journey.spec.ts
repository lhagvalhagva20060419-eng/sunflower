import { readFile } from "node:fs/promises";
import { expect, test, type Download } from "@playwright/test";
import {
  assertNoOverflow,
  button,
  goToScene,
  heading,
  proceed,
  unlock,
} from "./helpers";

async function checkPng(download: Download, name: string, height?: number) {
  expect(download.suggestedFilename()).toBe(name);
  expect(await download.failure()).toBeNull();
  const content = await readFile(await download.path());
  expect(content.subarray(0, 8)).toEqual(
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  );
  expect(content.readUInt32BE(16)).toBe(1200);
  if (height) expect(content.readUInt32BE(20)).toBe(height);
  else expect(content.readUInt32BE(20)).toBeGreaterThan(1200);
}

test("completes the animated desktop journey, downloads both PNGs, and restarts", async ({
  page,
  context,
  baseURL,
}) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const requests: string[] = [];
  const privateWish = "Нууц тест хүсэл: snowflake-8271";
  const nameAlias = " B. ANKHTOGOS ";
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("request", (request) =>
    requests.push(
      `${request.method()} ${request.url()} ${request.postData() ?? ""}`,
    ),
  );

  await page.goto("/");
  await expect(heading(page, 0)).toBeVisible();
  await expect(button(page, "Дараах хэсэг")).toBeDisabled();
  await page.getByLabel("Хүлээн авагчийн нэр").fill("Төөрсөн нэр");
  await button(page, "Холболт үүсгэх").click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText(
    "Нэрээ дахин шалгаад үзээрэй.",
  );
  await unlock(page, nameAlias);
  await expect(page.getByText("Сайн уу, Б. Анхтогос.")).toBeVisible();
  await button(page, "Аяллаа эхлүүлэх").click();

  await expect(heading(page, 1)).toBeFocused();
  await expect(page.locator("progress")).toHaveAttribute("value", "100");
  await button(page, "Дараагийн даалгавар").click();

  await button(page, "Server").click();
  await expect(page.getByText(/Дахиад үзээрэй/u)).toBeVisible();
  await button(page, "Сэжүүр").click();
  await expect(page.getByText(/Дараагийн зангилаа/u)).toBeVisible();
  await button(page, "PC").click();
  await button(page, "Шинээр оролдох").click();
  for (const node of ["PC", "Switch", "Router", "Firewall", "Server"])
    await button(page, node).click();
  await expect(page.getByText(/Наранцэцгийн үр оллоо/u)).toBeVisible();
  await expect(page.locator("[data-packet-message]")).toContainText(
    "Б. Анхтогос, шинэ оны мэнд хүргэе!",
  );
  await button(page, "Үргэлжлүүлэх").click();

  await expect(heading(page, 3)).toBeVisible();
  await button(page, "Blue Team").hover();
  await expect(page.getByText(/Аюулын шинж тэмдгийг/u)).toBeVisible();
  await button(page, "Network Security").click();
  await expect(page.getByText(/Сүлжээг хэсэгчлэх/u)).toBeVisible();
  await button(page, "Ирээдүй рүү").click();

  await expect(heading(page, 4)).toBeVisible();
  await expect(page.locator('[data-year-phase="arrived"]')).toBeVisible();
  await expect(
    page.locator(".stats-grid strong span[aria-hidden=true]").first(),
  ).toHaveText("+100");
  await button(page, "2027 оны аяллаа үргэлжлүүлэх").click();

  await expect(heading(page, 5)).toBeVisible();
  for (const action of ["Үрээ тарих", "Услах", "Дэлбээлүүлэх"])
    await button(page, action).click();
  await expect(
    page.getByText("Ирэх он чинь гэрэл гэгээтэй байг."),
  ).toBeVisible();
  await button(page, "Баруун тийш эргүүлэх").click();
  await button(page, "Зүүн тийш эргүүлэх").click();
  await button(page, "Амрах цаг").click();

  for (const [object, quote] of [
    ["Caramel latte", /андуураагүй байгаа биз/u],
    ["Шоколад", /амттай дурсамжаар/u],
    ["Ном", /бичигдээгүй шинэ хуудас/u],
    ["Наранцэцэг", /Өвлийн дунд/u],
  ] as const) {
    await button(page, object).click();
    await expect(page.getByText(quote)).toBeVisible();
  }
  await button(page, "Хүслээ бодох").click();

  const wish = page.getByRole("textbox", { name: /Чиний хүсэл/u });
  await wish.fill(privateWish);
  await button(page, "Хүслээ тэнгэрт хөөргөх").click();
  await expect(page.getByText(/хүссэн бүхэн бага багаар/u)).toBeVisible();
  await expect(page.locator("#private-wish")).toHaveValue("");
  await expect(wish).not.toBeVisible();
  await button(page, "Үргэлжлүүлэх").click();

  await button(page, "Бэлгийг нээх").click();
  await expect(
    page.getByRole("heading", { name: "COFFEE VOUCHER" }),
  ).toBeVisible();
  await expect(page.getByText("SUNFLOWER-2027")).toBeVisible();
  await expect(button(page, "Хадгалахгүйгээр үргэлжлүүлэх")).toBeVisible();
  const voucher = page.waitForEvent("download");
  await button(page, "Ваучер хадгалах (PNG)").click();
  await checkPng(await voucher, "operation-sunflower-voucher-2027.png", 675);
  await button(page, "Үргэлжлүүлэх").click();

  await expect(heading(page, 9)).toBeVisible();
  await button(page, "Дугтуйг нээх").click();
  await expect(
    page.getByRole("heading", { name: "Шинэ оны мэнд хүргэе, Анхтогос!" }),
  ).toBeVisible();
  await expect(
    page.getByText(/Чамайг жаахан ч гэсэн инээмсэглүүлсэн/u),
  ).toBeVisible();
  await button(page, "Салют түр зогсоох").click();
  await expect(button(page, "Салют үргэлжлүүлэх")).toBeVisible();
  const greeting = page.waitForEvent("download");
  await button(page, "Мэндчилгээг хадгалах (PNG)").click();
  await checkPng(await greeting, "operation-sunflower-greeting-2027.png");

  const storage = await page.evaluate(() => ({
    local: { ...localStorage },
    session: { ...sessionStorage },
  }));
  expect(Object.keys(storage.local)).toEqual(["operation-sunflower.v1"]);
  expect(storage.session).toEqual({});
  expect(JSON.stringify(storage)).not.toContain(privateWish);
  expect(JSON.stringify(storage)).not.toContain(nameAlias.trim());
  expect(await context.cookies()).toEqual([]);
  expect(
    requests.every(
      (entry) =>
        entry.startsWith(`GET ${baseURL}/`) &&
        !entry.includes(encodeURIComponent(privateWish)) &&
        !entry.includes("snowflake-8271"),
    ),
  ).toBe(true);
  expect(errors).toEqual([]);

  await page.getByLabel("Дуртай хэсгээ дахин үзэх").selectOption("cafe");
  await button(page, "Үзэх").click();
  await expect(heading(page, 6)).toBeVisible();
  for (let i = 7; i <= 9; i++) await proceed(page, i);
  await button(page, "Аяллыг дахин эхлүүлэх").click();
  await expect(page.getByLabel("Хүлээн авагчийн нэр")).toHaveValue("");
  expect(
    await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("operation-sunflower.v1") ?? "{}")
          .progress.interactions,
    ),
  ).toEqual([]);
  await assertNoOverflow(page, "restart desktop");
});

test("skips challenges, preserves the seed, and resumes after refresh with WebGL disabled", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      id: string,
      options?: unknown,
    ) {
      if (id.includes("webgl")) return null;
      return Reflect.apply(get, this, [id, options]);
    } as typeof get;
  });
  await page.goto("/");
  await unlock(page, "Anhtogos");
  await goToScene(page, 2);
  await button(page, "Даалгаврыг алгасах").click();
  await expect(heading(page, 3)).toBeFocused();
  await page.reload();
  await expect(heading(page, 3)).toBeVisible();
  await proceed(page, 4);
  await proceed(page, 5);
  await expect(page.locator("[data-fallback=flower]")).toBeVisible();
  await expect(page.locator(".scene-canvas canvas")).toHaveCount(0);
  for (const action of ["Үрээ тарих", "Услах", "Дэлбээлүүлэх"])
    await button(page, action).click();
  await expect(page.locator(".botanical-art")).toHaveAttribute(
    "data-stage",
    "3",
  );
  await expect(page.locator(".botanical-sway")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.reload();
  await expect(button(page, "Баруун тийш эргүүлэх")).toBeVisible();
  await proceed(page, 6);
  await proceed(page, 7);
  await button(page, "Алгасах").click();
  await expect(heading(page, 8)).toBeVisible();
  await expect(page.locator("[data-fallback=gift]")).toBeVisible();
  await button(page, "Бэлгийг нээх").click();
  await expect(page.locator(".gift-illustration")).toHaveAttribute(
    "data-open",
    "true",
  );
  await button(page, "Хадгалахгүйгээр үргэлжлүүлэх").click();
  await expect(heading(page, 9)).toBeVisible();
  await expect
    .poll(async () =>
      page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("operation-sunflower.v1") ?? "{}")
            .progress.interactions,
      ),
    )
    .toEqual(expect.arrayContaining(["seed", "bloomed", "wish-skipped"]));
});

test("mounts and disposes WebGL and handles a lost context", async ({
  page,
}) => {
  await page.goto("/");
  await button(page, "Тохиргоо").click();
  await page.getByLabel("Дүрсний чанар").selectOption("high");
  await button(page, "Тохиргоог хаах").click();
  await unlock(page);
  await goToScene(page, 5);
  const canvas = page.locator("[data-renderer=webgl] canvas");
  await expect(canvas).toBeVisible();
  await expect(page.locator("[data-fallback=flower]")).not.toBeVisible();
  await canvas.evaluate((element: HTMLCanvasElement) => {
    element
      .getContext("webgl2")
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext();
  });
  await expect(page.locator("[data-fallback=flower]")).toBeVisible();
  await proceed(page, 6);
  await expect(canvas).toHaveCount(0);
  await proceed(page, 7);
  await proceed(page, 8);
  await expect(canvas).toHaveCount(1);
  await button(page, "Бэлгийг нээх").click();
  await expect(
    page.getByRole("heading", { name: "COFFEE VOUCHER" }),
  ).toBeVisible();
  await proceed(page, 9);
  await expect(canvas).toHaveCount(0);
});
