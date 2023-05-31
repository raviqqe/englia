import { test, expect } from "@playwright/test";

test("searches synonyms", async ({ baseURL, page }) => {
  await page.goto(`${baseURL}/synonym`);

  await page.getByPlaceholder(/type in.*/i).type("find");

  await expect(page).toHaveTitle(/find/);
});
