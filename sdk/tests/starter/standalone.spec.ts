import { expect, test } from "@playwright/test";

for (const width of [360, 1440]) {
  test(
    "autonomous constructor screen at " + width + "px",
    async ({ page, baseURL }, info) => {
      await page.setViewportSize({ width, height: 900 });
      const external: string[] = [];
      await page.route("**/*", (route) => {
        if (new URL(route.request().url()).origin === baseURL)
          return route.continue();
        external.push(route.request().url());
        return route.abort();
      });
      await page.goto("/");
      await expect(page.getByRole("button", { name: "Новая задача" })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: info.outputPath("starter-" + width + ".png") });
      const views = page.getByRole("navigation", { name: "Списки задач" });
      await views.getByRole("button", { name: /Баги/ }).click();
      await expect(page.getByRole("heading", { name: "Баги", exact: true })).toBeVisible();
      await expect(page.locator("main li").first()).toContainText("Баг");
      await views.getByRole("button", { name: /Все задачи/ }).click();
      const title = "Подготовить заметки к выпуску";
      await page.getByRole("button", { name: "Новая задача" }).click();
      const dialog = page.getByRole("dialog");
      await dialog.getByLabel("Название").fill(title);
      await page.screenshot({ path: info.outputPath("starter-form-" + width + ".png") });
      await dialog.getByRole("combobox", { name: "Тип" }).click();
      await dialog.getByRole("option", { name: "Баг" }).click();
      // A real storage write error takes the same path as an unavailable product adapter.
      await page.evaluate(() => {
        const original = Storage.prototype.setItem;
        Storage.prototype.setItem = function () {
          Storage.prototype.setItem = original;
          throw new DOMException("Test storage full", "QuotaExceededError");
        };
      });
      await dialog.getByRole("button", { name: "Сохранить" }).click();
      await expect(dialog.getByRole("alert")).toBeVisible();
      await expect(dialog.getByLabel("Название")).toHaveValue(title);
      await expect(dialog.getByRole("combobox")).toContainText("Баг");
      await dialog.getByRole("button", { name: "Сохранить" }).click();
      await expect(dialog).toHaveCount(0);
      await page.reload();
      const search = page.getByLabel("Поиск по названию");
      await search.fill("несуществующий запрос");
      await expect(page.getByText("Задачи не найдены")).toBeVisible();
      await search.press("Escape");
      await search.fill(title);
      await expect(page.locator("main li")).toHaveCount(1);
      await page.getByRole("button", { name: "Изменить: " + title }).click();
      await dialog.getByLabel("Название").fill(title + " завтра");
      await dialog.getByRole("button", { name: "Сохранить" }).click();
      await page
        .getByRole("button", { name: "Удалить: " + title + " завтра" })
        .click();
      await dialog.getByRole("button", { name: "Отмена" }).click();
      await expect(
        page.getByText(title + " завтра", { exact: true }),
      ).toBeVisible();
      await search.fill("");
      await page
        .getByRole("button", { name: "Удалить: " + title + " завтра" })
        .click();
      await dialog
        .getByRole("button", { name: "Удалить", exact: true })
        .click();
      await page.reload();
      await expect(
        page.getByText(title + " завтра", { exact: true }),
      ).toHaveCount(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      expect(external).toEqual([]);
    },
  );
}
