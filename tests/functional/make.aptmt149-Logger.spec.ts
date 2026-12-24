import { test, expect } from "@playwright/test";
import { log } from "../helpers/loggers.js";

test.describe("Make Appointment", () => {
  //Note: Existing: test.beforeEach("Login with valid credentials", async ({ page }) => {
  //above line commented and 144. Practical Demo - Handling Environment Specific Data and added below one line
   test.beforeEach("Login with valid credentials", async ({ page }, testInfo) => {
    // 1. Luanch the URL and Assert the title and header text
    //await page.goto("https://katalon-demo-cura.herokuapp.com/"); //Noted Commented for 144
    //Get the URL from Config file
    const envConfig = testInfo.project.use as any;
    //Other Option to ignore error below (.appURL) --> @ts-ignore (note: but not recommended)
    await page.goto(envConfig.appURL);

    //Custom logs added for # 149. Logger Setup
    await log("info",`Launching the web app in ${envConfig.envName}`);

    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");

    //2. click on the Main Appointment
    await page.getByRole("link", { name: "Make Appointment" }).click();
    await expect(page.getByText("Please login to make appointment.")).toBeVisible();

    //3. Successful login
    // await page.getByLabel("Username").fill("John Doe");
    // await page.getByLabel("Password").fill("ThisIsNotAPassword");
    //Note: Commented above 2 lines and added 2 lines for 145. Handling Sensitive Data
    await page.getByLabel("Username").fill(process.env.TEST_USER_NAME);
    await page.getByLabel("Password").fill(process.env.TEST_USER_PASSWORD);

    await page.getByRole("button", { name: "login" }).click();

    //4. Assert the text
    await expect(page.locator("h2")).toContainText("Make Appointment");

    // Added for Below 2 lines for # 149. Logger Setup
    await log("info","The login is successful...");
    await log("error","The nex page did not load..");

  });

  // 134. commented some line as per requirement of the course

  //Note: 134 commented: test("test make an appointment with non-default values", async ({ page }) => {
  test("test make an appointment with non-default values", async ({ page }, testInfo) => {
    //await page.goto("https://katalon-demo-cura.herokuapp.com/");

    //Noted: 124 Added below only one line Console.log
    console.log(` >> current config \n : ${JSON.stringify(testInfo.config)}`);

    await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
    await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();
    await page.getByText("Medicaid").click();
    await page.getByRole("radio", { name: "Medicaid" }).check();
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill("12/12/2027");
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");
    await page.getByRole("textbox", { name: "Comment" }).click();
    await page.getByRole("textbox", { name: "Comment" }).fill("Comment learning");
    await page.getByRole("button", { name: "Book Appointment" }).click();
    await expect(page.locator("h2")).toContainText("Appointment Confirmation");
    await expect(page.getByRole("link", { name: "Go to Homepage" })).toBeVisible();
  });
});
