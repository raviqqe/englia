import { test, expect } from "@playwright/test";

test("searches examples", async ({ baseURL, page }) => {
  await page.goto(`${baseURL}/example`);

  await page.getByPlaceholder(/type in.*/i).type("apple");

  await expect(page.locator("#partOfSpeech")).toHaveValue("noun");

  await page.getByText("View", { exact: true }).click();

  await expect(page).toHaveTitle(/apple/);
});
