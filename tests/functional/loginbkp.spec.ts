import { test, expect } from "@playwright/test";
test("Should login successfully", async ({ page }) => {
  // 1. Luanch the URL and Assert the title and header text
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await expect(page).toHaveTitle("CURA Healthcare Service");
  await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");

  //2. click on the Main Appointment
  await page.getByRole("link", { name: "Make Appointment" }).click();
  await expect(
    page.getByText("Please login to make appointment."),
  ).toBeVisible();

  //3. loing
  await page.getByLabel("Username").fill("John Doe");
  await page.getByLabel("Password").fill("ThisIsNotAPassword");
  await page.getByRole("button", { name: "login" }).click();

  //4. Assert the text
  await expect(page.locator("h2")).toContainText("Make Appointment");
});

test("Should prevent login for invalid credentials", async ({ page }) => {
  // 1. Luanch the URL and Assert the title and header text
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await expect(page).toHaveTitle("CURA Healthcare Service");
  await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");

  //2. click on the Main Appointment
  await page.getByRole("link", { name: "Make Appointment" }).click();
  await expect(
    page.getByText("Please login to make appointment."),
  ).toBeVisible();

  //3. loing
  //await page.getByLabel("Username").fill("John Doe");
  await page.getByLabel("Username").fill("Invalid User");
  await page.getByLabel("Password").fill("ThisIsNotAPassword");
  await page.getByRole("button", { name: "login" }).click();

  //4. Assert the text
  //await expect(page.locator("h2")).toContainText("Make Appointment");
  await expect(page.locator("#login")).toContainText(
    "Login failed! Please ensure the username and password are valid.",
  );
});
