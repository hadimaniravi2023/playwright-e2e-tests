import { test, expect } from "@playwright/test";

test.describe("Login Functionality", () => {
  test.beforeEach("", async ({ page }) => {
    // 1. Luanch the URL and Assert the title and header text
    await page.goto("https://katalon-demo-cura.herokuapp.com/",{timeout:10_000});
    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");

    //2. click on the Main Appointment
    await page.getByRole("link", { name: "Make Appointment" }).click();
    await expect(
      page.getByText("Please login to make appointment."),
    ).toBeVisible();
  });

  test.only("Should login successfully", async ({ page }) => {




/** 
 * 
 * * Capability: Auto-waiting
* @scenarios
* 1. Just locator element - Lazy
   ->    No action, proves that element is LAZY
* 2. Invalid locator on action method
   ->   Error: locator.fill: Test timeout of 30000ms exceeded.
* 3. Valid locator but invalid action
   ->   Error: locator.check: Error: Not a checkbox or radio button
* 4. Invalid locator on expect method
   ->   Error: expect(locator).toContainText(expected) failed, Timeout: 5000ms
*/


    //Timeout
    test.slow()
    test.setTimeout(30_000)


    //3. Successful login
    //Note: coommeted Three line for to check the Auto-waiting capability of Playwright. It will wait for the element to be visible and then perform the action.
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "login" }).click({timeout:10_000});

    //Auto-waiting: 125 
   // await page.getByLabel("Username").fill("John Doe");
  // let userNameEle = page.getByLabel("Username")
  // await userNameEle.check()

    //4. Assert the text
    //await expect(page.locator("h2")).toContainText("Make Appointment");
    //change the locator h2 to h5
    //await expect(page.locator("h5")).toContainText("Make Appointment");
    await expect(page.locator("h5")).toContainText("Make Appointment", { timeout: 10_000 });
  });

  test("Should prevent login for invalid credentials", async ({ page }) => {
    //3. unsuccessful login
    //await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Username").fill("Invalid User");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "login" }).click();

    //4. Assert the error message
    //await expect(page.locator("h2")).toContainText("Make Appointment");
    await expect(page.locator("#login")).toContainText(
      "Login failed! Please ensure the username and password are valid.",
    );
  });
});
