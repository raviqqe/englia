import { test, expect } from "@playwright/test";

test("searches examples", async ({ baseURL, page }) => {
  await page.goto(`${baseURL ?? ""}/example`);

  await page.getByPlaceholder(/type in.*/i).type("apple");

  await expect(page.getByLabel(/part of speech/i)).toHaveValue("noun");
  await expect(page.getByLabel(/^definition$/i)).toHaveValue(/fruit/);

  await page.getByText("View", { exact: true }).click();

  await expect(page).toHaveTitle(/apple/);
});

test("searches examples with non-default word and refresh a page", async ({
  baseURL,
  page,
}) => {
  await page.goto(`${baseURL ?? ""}/example`);

  await page.getByPlaceholder(/type in.*/i).type("go");

  await expect(page.getByLabel(/part of speech/i)).toHaveValue("verb");
  await expect(page.getByLabel("Definition", { exact: true })).toHaveValue(
    "To move."
  );

  await page.getByLabel(/part of speech/i).selectOption("noun");

  await expect(page.getByLabel("Definition", { exact: true })).toHaveValue(
    "The act of going."
  );

  await page.getByText("View", { exact: true }).click();
  await page.reload();

  await expect(page.getByLabel(/part of speech/i)).toHaveValue("verb");
  await expect(page.getByLabel(/part of speech/i)).toHaveValue("verb");
  await expect(page.getByLabel("Definition", { exact: true })).toHaveValue(
    "To move."
  );
});
