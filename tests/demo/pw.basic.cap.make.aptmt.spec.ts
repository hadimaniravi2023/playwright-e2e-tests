import { test, expect } from "@playwright/test";

test.describe("Make Appointment", { annotation: { type: "story", description: "JIRA-1234: Make an appointment Feture" } }, () => {
  test.beforeEach("Login with valid credentials", async ({ page }, testInfo) => {
    // 1. Luanch the URL and Assert the title and header text
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");

    //2. click on the Main Appointment
    await page.getByRole("link", { name: "Make Appointment" }).click();
    await expect(page.getByText("Please login to make appointment.")).toBeVisible();

    //3. Successful login
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "login" }).click();

    /**
     * Add custom screenshot for the login page
     * //To do this as helper function
     */

    let Fullpagescreenshot = await page.screenshot({ fullPage: true });
    await testInfo.attach("login page", { body: Fullpagescreenshot, contentType: "image/png" });

    //4. Assert the text
    await expect(page.locator("h2")).toContainText("Make Appointment");
  });

  test(
    "test make an appointment with non-default values",
    { annotation: { type: "Bug", description: "defect-1234 does not working in Fire fox"},tag:"@smoke" },
    async ({ page , browserName}) => {

//Skip the test for Firefox browser
      test.skip(browserName === "firefox", "Open Bug id 1234");

      //await page.goto("https://katalon-demo-cura.herokuapp.com/");
      await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
      await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();
      await page.getByText("Medicaid").click();
      await page.getByRole("radio", { name: "Medicaid" }).check();

      //Date Input Box
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill("12/12/2027");
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");

      //Multiline comment box
      await page.getByRole("textbox", { name: "Comment" }).click();
      await page.getByRole("textbox", { name: "Comment" }).fill("Comment learning");
      await page.getByRole("button", { name: "Book Appointment" }).click();
      await expect(page.locator("h2")).toContainText("Appointment Confirmation");
      await expect(page.getByRole("link", { name: "Go to Homepage" })).toBeVisible();
    },
  );
});
