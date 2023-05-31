import { test, expect } from "@playwright/test";

test("searches a definition", async ({ baseURL, page }) => {
  await page.goto(`${baseURL}/definition`);

  await page.getByPlaceholder(/type in.*/i).type("apple");

  await expect(page).toHaveTitle(/apple/);
});
