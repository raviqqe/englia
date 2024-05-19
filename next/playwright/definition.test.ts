import { test, expect } from "@playwright/test";

test("searches a definition", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/definition`);

  await page.getByPlaceholder(/type in.*/i).type("apple");
  await page.getByText("Search", { exact: true }).click();

  await expect(page.locator("h1")).toHaveText(/apple/);
});
