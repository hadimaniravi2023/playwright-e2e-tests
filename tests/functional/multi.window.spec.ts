import { test, expect } from "@playwright/test";

test("Handle multiple windows", async ({ context, page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.getByRole("link", { name: "Multiple Windows" }).click();

  const [newWindow] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("link", { name: "Click Here" }).click(),

  ]);

  await newWindow.waitForLoadState();
  await expect(newWindow).toHaveTitle("New Window");
  await expect(newWindow.getByRole("heading", { level: 3 }))
    .toHaveText("New Window");

  await page.bringToFront();
  await expect(page).toHaveTitle("The Internet");
});