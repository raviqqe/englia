import { test, expect } from "@playwright/test";
import configuration from "../../src/configuration.json" assert { type: "json" };
import { waitForInteraction } from "./utility.js";

test("has a title", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/about`);

  await expect(page).toHaveTitle(new RegExp(configuration.name));
});

test("gets a started link", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/about`);
  await waitForInteraction();

  await page.getByText("Get Started", { exact: true }).click();

  await expect(page).toHaveURL(/definition/);
});

test("searches a word", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/about`);
  await waitForInteraction();

  await page.getByPlaceholder(/Type/).type("apple");
  await page.getByText("Search", { exact: true }).click();

  await expect(page).toHaveURL(/\/about\?word=apple/);
});

test("views a searched word in an app", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/about`);
  await waitForInteraction();

  await page.getByPlaceholder(/Type/).type("apple");
  await page.getByText("Search", { exact: true }).click();

  await expect(page).toHaveURL(/\/about\?word=apple/);

  await page.getByText(/^view in .*$/i).click();

  await expect(page).toHaveURL(/\/definition\/apple/);
});
