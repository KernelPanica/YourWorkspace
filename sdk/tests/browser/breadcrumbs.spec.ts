import { expect, test } from "@playwright/test";

test("breadcrumbs scroll inside a mobile container and preserve native modified clicks", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(
    "/iframe.html?id=patterns-breadcrumbs--native-and-client-links&viewMode=story",
  );
  const nav = page.getByRole("navigation", { name: "File path" });
  const bounds = await nav.locator("ol").evaluate((list) => ({
    client: list.clientWidth,
    scroll: list.scrollWidth,
    page: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(bounds.scroll).toBeGreaterThan(bounds.client);
  expect(bounds.page).toBeLessThanOrEqual(bounds.viewport);
  const folder = nav.getByRole("link", {
    name: "Release planning and documentation",
  });
  await folder.focus();
  const revealed = await folder.evaluate((link) => {
    const list = link.closest("ol")!,
      scroller = list.getBoundingClientRect(),
      bounds = link.getBoundingClientRect();
    return {
      overlap: Math.max(
        0,
        Math.min(bounds.right, scroller.right) -
          Math.max(bounds.left, scroller.left),
      ),
      available: Math.min(bounds.width, scroller.width),
      scroll: list.scrollLeft,
    };
  });
  // Long labels can exceed the viewport; focusing reveals the link without
  // truncating its text or widening the document.
  expect(revealed.scroll).toBeGreaterThan(0);
  expect(revealed.overlap).toBeGreaterThan(revealed.available * 0.8);
  await folder.press("Enter");
  await expect(page.getByRole("status")).toContainText("/?breadcrumb-folder=1");
  expect(await nav.locator('[aria-current="page"]').textContent()).toBe(
    "Review notes",
  );
  const popup = context.waitForEvent("page");
  await nav
    .getByRole("link", { name: "Files", exact: true })
    .click({ modifiers: ["Control"] });
  const other = await popup;
  await other.waitForLoadState();
  expect(other.url()).toContain("breadcrumb-home=1");
  await other.close();
  await expect(page.getByRole("status")).toContainText("/?breadcrumb-folder=1");
});
