import { expect } from "@playwright/test";
import { test } from "./utility.js";

test("searches examples", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/example`);

  await page.getByPlaceholder(/type in.*/i).fill("apple");

  await expect(page.getByLabel(/part of speech/i)).toHaveValue("noun");
  await expect(page.getByLabel(/^definition$/i)).toHaveValue(/fruit/);

  await page.getByText("View", { exact: true }).click();

  await expect(page.locator("h1")).toHaveText(/apple/);
});
