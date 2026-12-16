import { expect, test } from "@playwright/test";
test("client collection filters and persists page clamp after shrink, growth and page-size change", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=patterns-collection--search-and-pages&viewMode=story",
  );
  const search = page.getByRole("searchbox", { name: "Search records" });
  const pages = page.getByRole("navigation", { name: "Record pages" });
  await expect(pages).toContainText("Page 1 of 2");
  await pages.getByRole("button", { name: "Next", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(pages).toContainText("Page 2 of 2");
  await expect(page.getByRole("listitem")).toContainText("Roadmap");
  await search.fill("Planning");
  await expect(pages).toContainText("Page 1 of 1");
  await expect(page.getByRole("listitem")).toContainText("Planning");
  await search.press("Escape");
  await expect(search).toHaveValue("");
  await expect(pages).toContainText("Page 1 of 2");
  await pages.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Page size", { exact: true }).selectOption("2");
  await expect(pages).toContainText("Page 1 of 1");
  await expect(page.getByRole("listitem")).toHaveCount(2);
  await page.getByLabel("Kind", { exact: true }).selectOption("board");
  await expect(page.getByRole("listitem")).toContainText("Roadmap");
  await search.fill("missing");
  await expect(page.getByRole("status")).toContainText("No matching records");
  await search.press("Escape");
  await page.getByRole("button", { name: "Show loading" }).click();
  await expect(page.getByRole("status")).toContainText("Loading records");
  await page.getByRole("button", { name: "Show error" }).click();
  await expect(page.getByRole("alert")).toContainText("Unable to load records");
  await page.getByRole("button", { name: "Retry", exact: true }).click();
  await expect(page.getByRole("listitem")).toContainText("Roadmap");
});
