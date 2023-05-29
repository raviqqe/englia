import { test, expect } from "@playwright/test";
import configuration from "../../src/configuration.json" assert { type: "json" };
import { sleep } from "@raviqqe/hidash/promise";

const url = `https://${configuration.domain}/about`;

test("has a title", async ({ page }) => {
  await page.goto(url);

  await expect(page).toHaveTitle(new RegExp(configuration.name));
});

test("gets a started link", async ({ page }) => {
  await page.goto(url);

  await sleep(5000);
  await page.getByText("Get Started", { exact: true }).click();

  await expect(page).toHaveURL(/definition/);
});
