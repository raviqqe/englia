import { test, expect } from "@playwright/test";
import configuration from "../../src/configuration.json" assert { type: "json" };

const url = `https://${configuration.domain}`;

test("has a title", async ({ page }) => {
  await page.goto(url);

  await expect(page).toHaveTitle(new RegExp(configuration.name));
});

test("gets a started link", async ({ page }) => {
  await page.goto(url);

  await page.getByRole("link", { name: "Get Started" }).click();

  await expect(page).toHaveURL(/definition/);
});
