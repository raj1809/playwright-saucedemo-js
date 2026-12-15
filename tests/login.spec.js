import { test, expect } from "@playwright/test";

const URL = "https://www.saucedemo.com";
const PASSWORD = "secret_sauce";

test("valid user can log in", async ({ page }) => {
  await page.goto(URL);
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page.locator('[data-test="title"]')).toHaveText("Products");
});

test("locked out user sees an error and stays on login page", async ({
  page,
}) => {
  await page.goto(URL);
  await page.getByPlaceholder("Username").fill("locked_out_user");
  await page.getByPlaceholder("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Login" }).click();

  const error = page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
  await expect(error).toContainText("locked out");
  await expect(page).toHaveURL(URL);
});

test("empty form shows username required", async ({ page }) => {
  await page.goto(URL);
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Username is required",
  );
});

test("error text can be read and checked as a string", async ({ page }) => {
  const username = "locked_out_user";

  await page.goto(URL);
  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Login" }).click();

  const errorText = await page.locator('[data-test="error"]').textContent();
  console.log(`Login failed for ${username}: ${errorText}`);

  const cleanText = errorText.trim().toLowerCase();
  expect(cleanText.includes("locked out")).toBe(true);
});
