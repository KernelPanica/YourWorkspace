import { expect, test } from "@playwright/test";

const shell = (id: string) => `/iframe.html?id=basic-gui-shell--${id}&viewMode=story`;

test("four product shells share navigation and fit 360 and 1440 pixels", async ({ page }, info) => {
  for (const [id, product] of [["yourtask", "YourTask"], ["wiki", "YourWiki"], ["space", "YourSpace"], ["dash", "YourDash"]]) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(shell(id));
    await expect(page.getByText(product, { exact: true })).toBeVisible();
    const nav = page.getByRole("navigation", { name: "Разделы продукта" });
    await expect(nav.getByRole("link").first()).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: "Открыть навигацию" })).toBeHidden();
    if (id === "yourtask") await page.screenshot({ path: info.outputPath("yourtask-1440.png"), animations: "disabled" });

    await page.setViewportSize({ width: 360, height: 800 });
    const toggle = page.getByRole("button", { name: "Открыть навигацию" });
    await expect(nav).toBeHidden();
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(nav).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    if (id === "yourtask") await page.screenshot({ path: info.outputPath("yourtask-360.png"), animations: "disabled" });
    await page.keyboard.press("Escape");
    await expect(nav).toBeHidden();
    await expect(toggle).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  }
});

test("interactive controls retain labels, keyboard behavior and focus", async ({ page }) => {
  await page.goto("/iframe.html?id=basic-gui-components--interactive&viewMode=story");
  const opener = page.getByRole("button", { name: "Открыть окно" });
  await opener.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Настройка фильтра" })).toBeVisible();
  await expect(page.getByLabel("Название фильтра")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page.getByRole("button", { name: "Сохранение" })).toHaveAttribute("aria-busy", "true");
  await expect(page.getByRole("button", { name: "Сохранение" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Недоступно" })).toBeDisabled();
  await expect(page.getByRole("alert")).toHaveText("Введите название");
  await expect(page.getByLabel("Название доски")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel("Пространство")).toHaveValue("production");
  await expect(page.getByLabel("Скрывать архивные")).toBeChecked();
  const tab = page.getByRole("tab", { name: "Общие" });
  await tab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "История" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("table", { name: "Изменения" })).toBeVisible();
});

test("loading, empty, error, and forbidden templates expose independent states", async ({ page }, info) => {
  for (const [id, label] of [
    ["loading", "Загружаем пространства"],
    ["empty", "Пространств пока нет"],
    ["error", "Не удалось загрузить пространства"],
    ["forbidden", "Нет доступа к настройкам"],
  ]) {
    await page.goto(`/iframe.html?id=basic-gui-pages--${id}&viewMode=story`);
    await expect(page.getByRole("heading", { name: label })).toBeVisible();
    if (id === "error") await page.screenshot({ path: info.outputPath("list-error.png"), animations: "disabled" });
  }
});
