import { expect, test } from "@playwright/test";

test("confirmation cancels by keyboard and restores focus without a request", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=patterns-confirm-action--retry-and-focus&viewMode=story",
  );
  const trigger = page.getByRole("button", { name: "Remove saved view" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Remove saved view?" });
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(page.getByRole("status")).toContainText("Requests: 0");
});
test("rejected confirmation stays open, suppresses duplicate requests and retries successfully", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=patterns-confirm-action--retry-and-focus&viewMode=story",
  );
  const trigger = page.getByRole("button", { name: "Remove saved view" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Remove saved view?" }),
    confirm = dialog.getByRole("button", { name: "Remove", exact: true });
  await confirm.evaluate((button: HTMLButtonElement) => {
    button.click();
    button.click();
  });
  await expect(confirm).toBeDisabled();
  await expect(
    dialog.getByRole("button", { name: "Cancel", exact: true }),
  ).toBeDisabled();
  await expect(
    dialog.getByRole("button", { name: "Close confirmation" }),
  ).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("alert")).toContainText(
    "Could not remove the view. Try again.",
  );
  await expect(confirm).toBeDisabled();
  await expect(page.getByRole("status")).toContainText("Requests: 1");
  await expect(confirm).toBeEnabled();
  await confirm.click();
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole("status")).toContainText("View removed");
  await expect(trigger).toBeFocused();
});
