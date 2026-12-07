import { expect } from "@playwright/test";
import { test } from "./utility.js";

test("searches synonyms", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/synonym`);

  await page.getByPlaceholder(/type in.*/i).fill("find");
  await page.getByText("Search", { exact: true }).click();

  await expect(page.locator("h1")).toHaveText(/find/);
});
