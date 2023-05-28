import { test, expect } from "@playwright/test";
import configuration from "../../src/configuration.json" assert { type: "json" };

test("has a title", async ({ page }) => {
  await page.goto(`https://${configuration.domain}`);

  await expect(page).toHaveTitle(new RegExp(configuration.name));
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects the URL to contain intro.
  await expect(page).toHaveURL(/.*intro/);
});
