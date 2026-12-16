import { expect, test } from "@playwright/test";

test("banner actions and dismissal work with keyboard", async ({ page }) => {
  await page.goto("/iframe.html?id=basic-gui-banner--dismissible&viewMode=story");
  const banner = page.getByRole("alert", { name: "Could not save changes" });
  await expect(banner).toHaveAccessibleDescription("Retry attempts: 0");
  await banner.getByRole("button", { name: "Retry", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(banner).toHaveAccessibleDescription("Retry attempts: 1");
  await banner.getByRole("button", { name: "Dismiss error" }).focus();
  await page.keyboard.press("Enter");
  await expect(banner).toBeHidden();
  await page.getByRole("button", { name: "Show banner" }).click();
  await expect(banner).toBeVisible();
});

test("banner tones inherit light and dark tokens without mobile overflow", async ({ page }, info) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/iframe.html?id=basic-gui-banner--tones&viewMode=story");
  await expect(page.locator(".yws-banner")).toHaveCount(12);
  const light = page.locator('[data-yws-theme="light"] .yws-banner--error');
  const dark = page.locator('[data-yws-theme="dark"] .yws-banner--error');
  await expect(light).toHaveCSS("background-color", "rgb(255, 240, 241)");
  await expect(dark).toHaveCSS("background-color", "rgb(52, 28, 36)");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.screenshot({ path: info.outputPath("banner-tones-mobile.png"), fullPage: true });
});

test("custom banner text and controls retain contrast for extreme accents in both themes", async ({page}) => {
  await page.goto("/iframe.html?id=basic-gui-banner--custom-color&viewMode=story");
  const banners = page.locator(".yws-banner--custom");
  await expect(banners).toHaveCount(2);
  for (const accent of ["#fff", "#000", "#ff0", "#00f", "#8655DD"]) {
    const contrasts = await banners.evaluateAll((elements, value) => {
      const ctx = document.createElement("canvas").getContext("2d")!;
      const luminance = (css: string) => {
        ctx.fillStyle = css;
        ctx.fillRect(0,0,1,1);
        const channels = [...ctx.getImageData(0,0,1,1).data].slice(0,3).map(n => n/255)
          .map(c => c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4);
        return channels[0]!*0.2126 + channels[1]!*0.7152 + channels[2]!*0.0722;
      };
      return elements.flatMap(element => {
        (element as HTMLElement).style.setProperty("--yws-banner-color",value);
        const surface = getComputedStyle(element).backgroundColor;
        return [...element.querySelectorAll(".yws-banner-title,.yws-banner-description,.yws-button,.yws-banner-icon")].map(item => {
          const style = getComputedStyle(item);
          const bg = style.backgroundColor === "rgba(0, 0, 0, 0)" ? surface : style.backgroundColor;
          const values = [luminance(style.color),luminance(bg)].sort((a,b)=>a-b);
          return (values[1]!+0.05)/(values[0]!+0.05);
        });
      });
    }, accent);
    expect(Math.min(...contrasts),accent).toBeGreaterThanOrEqual(4.5);
  }
});
