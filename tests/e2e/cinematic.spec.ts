import { expect, test } from "@playwright/test";
import { button, heading, unlock } from "./helpers";

test("types real terminal text, verifies the signal, and completes the camera push", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const states: { lines: string[]; signals: string[] } = {
      lines: [],
      signals: [],
    };
    Object.defineProperty(window, "sunflowerOpening", { value: states });
    const observer = new MutationObserver(() => {
      const line = document.querySelector(".terminal-log-line")?.textContent;
      const signal =
        document.querySelector<HTMLElement>(".intro-cinema")?.dataset.signal;
      if (line && line !== states.lines.at(-1)) states.lines.push(line);
      if (signal && signal !== states.signals.at(-1))
        states.signals.push(signal);
      if (signal === "confirmed") observer.disconnect();
    });
    observer.observe(document, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    });
  });

  await page.goto("/");
  await expect(page.locator(".terminal-lines")).toHaveAttribute(
    "data-boot-state",
    "ready",
  );
  await unlock(page);
  const states = await page.evaluate(
    () =>
      (
        window as Window & {
          sunflowerOpening?: { lines: string[]; signals: string[] };
        }
      ).sunflowerOpening,
  );
  expect(states?.lines.length).toBeGreaterThan(2);
  expect(states?.lines.at(-1)).toContain("Системийг эхлүүллээ.");
  expect(
    states?.lines.every(
      (line, i, lines) => i === 0 || line.startsWith(lines[i - 1]),
    ),
  ).toBe(true);
  expect(states?.signals).toEqual(["waiting", "checking", "confirmed"]);

  await button(page, "Аяллаа эхлүүлэх").click();
  const cut = page.locator(".film-cut");
  await expect(cut).toHaveAttribute("data-camera", "push");
  await expect(cut).toHaveCSS("pointer-events", "none");
  await expect(heading(page, 1)).toBeFocused();
  await expect(cut).toHaveCSS("visibility", "hidden");
});

test("opens the sealed letter by keyboard with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    localStorage.setItem(
      "operation-sunflower.v1",
      JSON.stringify({
        progress: {
          scene: "final",
          completed: ["intro", "gift", "final"],
          interactions: ["intro-verified"],
        },
      }),
    );
  });

  await page.goto("/");
  await expect(heading(page, 9)).toBeVisible();
  const opener = button(page, "Дугтуйг нээх");
  const letter = page.getByRole("heading", {
    name: "Шинэ оны мэнд хүргэе, Анхтогос!",
  });
  await expect(letter).not.toBeVisible();
  await expect(button(page, "Мэндчилгээг хадгалах (PNG)")).not.toBeVisible();
  await opener.press("Enter");
  await expect(letter).toBeFocused();
  await expect(
    page.getByText(/Хүмүүс шинэ жилийн мэндчилгээг мессежээр явуулдаг/u),
  ).toBeVisible();
  await expect(button(page, "Мэндчилгээг хадгалах (PNG)")).toBeVisible();
  await expect(page.locator(".film-cut")).toHaveCount(0);
});

test("keeps the terminal complete when full motion is restored", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const log = page.locator(".terminal-lines");
  await expect(log).toHaveAttribute("data-boot-state", "ready");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".experience")).toHaveAttribute(
    "data-reduced",
    "false",
  );
  await expect(log).toHaveAttribute("data-boot-state", "ready");
});
