import { expect, test } from "@playwright/test";

test("the published form example keeps title and both selections after a failed submit", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/iframe.html?id=patterns-create-record--retry-preserves-draft&viewMode=story");
  const form = page.getByRole("form", { name: "Create ticket" });
  await form.getByLabel("Title").fill("Release review");
  const type = form.getByRole("combobox", { name: "Type" });
  await type.focus();
  await type.press("Enter");
  await type.press("End");
  await type.press("Enter");
  await expect(type).toContainText("Bug");
  const space = form.getByRole("combobox", { name: "Space" });
  await space.click();
  await form.getByRole("option", { name: "Design and research" }).click();
  await form.getByRole("button", { name: "Create ticket" }).click();
  await expect(form.getByRole("alert")).toBeVisible();
  await expect(form.getByLabel("Title")).toHaveValue("Release review");
  await expect(type).toContainText("Bug");
  await expect(space).toContainText("Design and research");
  await form.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByRole("status")).toContainText("Ticket created: Release review");
});
