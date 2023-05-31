import { test, expect } from "@playwright/test";
import { waitForInteraction } from "./utility.js";

test("searches examples", async ({ baseURL, page }) => {
  await page.goto(`${baseURL}/example`);
  await waitForInteraction();

  await page.getByPlaceholder(/type in.*/i).type("apple");

  await expect(page.getByLabel(/part of speech/i)).toHaveValue("noun");
  await expect(page.getByLabel(/^definition$/i)).toHaveValue(/fruit/);

  await page.getByText("View", { exact: true }).click();

  await expect(page).toHaveTitle(/apple/);
});
