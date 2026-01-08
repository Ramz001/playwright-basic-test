import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/");
  });

  test("should have correct title and navigate to form page", async ({
    page,
  }) => {
    await expect(page).toHaveTitle("Cosden Solutions");

    // Check for the presence of the Form link and navigate to it
    const formLink = page.locator('a[href="/form"]');
    await expect(formLink).toHaveText("Form");
    await formLink.click();

    // Verify navigation to the form page
    await expect(page).toHaveURL("http://localhost:3000/form");
    await expect(page).toHaveTitle("Form");
  });
});

test.describe("Form Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/form");
  });

  test("should display header", async ({ page }) => {
    const heading = page.locator("h1");
    await expect(heading).toHaveText("Form");
  });

  test("should add items to the list", async ({ page }) => {
    const input = page.locator('input[name="item"]');
    const addButton = page.locator('button[type="submit"]');
    const items = page.locator('[data-testid="item"]');

    // Add first item
    await input.fill("Item 1");
    await expect(input).toHaveValue("Item 1");
    await addButton.click();
    await expect(items.first()).toHaveText("Item 1");

    // Add second item
    await input.fill("Item 2");
    await expect(input).toHaveValue("Item 2");
    await addButton.click();
    
    // Verify both items are present
    await expect(items).toHaveCount(2);
    await expect(items.nth(0)).toHaveText("Item 1");
    await expect(items.nth(1)).toHaveText("Item 2");
  });
});
