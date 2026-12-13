import { expect } from "@playwright/test";
import { test } from "./utility.js";

test("shows words of the day", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/definition`);

  await expect(
    page.getByRole("heading", { name: "Words of the day" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { exact: true, name: "Definition" }).first(),
  ).toBeVisible();
});

test("searches a definition", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/definition`);

  await page.getByPlaceholder(/type in.*/i).fill("apple");
  await page.getByText("Search", { exact: true }).click();

  await expect(page.locator("h1")).toHaveText(/apple/);
});
