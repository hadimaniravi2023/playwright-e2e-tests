import { test, expect } from "@playwright/test";
import TestData from "../../data/test-data.js";
import fileHelper from "../helpers/file-helper.js";
import path from "path";


//Commented for CSF file Read for # 148. Run Parameterized Test Using CSV Data
//const makeApptTestData = TestData.makeAppointmentTestData(); //Returns 3 objects of test data combinations
const csvFilePath = path.resolve(`${process.cwd()}/data/functional/make-aptmnt-test-data.csv`);
const makeApptTestData=fileHelper.readCSV(csvFilePath);


// Access the data
for (const apptData of makeApptTestData) {
  // console.log(`>>  Test data : ${JSON.stringify(apptData)}`);

  test.describe("Make Appointment", () => {
    test.beforeEach("Login with valid credentials", async ({ page }) => {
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

      // # # 142. Global Data Setup - Dynamic Data
      //Get Login Cookies
      const loginCookies = await page.context().cookies();
      process.env.LOGIN_COOKIES = JSON.stringify(loginCookies); // Store the cookies in an environment variable

      //4. Assert the text
      await expect(page.locator("h2")).toContainText("Make Appointment");
    });

    // 134. commented some line as per requirement of the course

    //Note: 134 commented: test("test make an appointment with non-default values", async ({ page }) => {
    //test("test make an appointment with non-default values", async ({ page }, testInfo) => {

    //Note for : 141. Paramerterizing Tests - forEach Dataset
    test(`${apptData.testId} : should make an appointment with non-default values`, async ({ page }, testInfo) => {
      //await page.goto("https://katalon-demo-cura.herokuapp.com/");

      //Noted: 124 Added below only one line Console.log
      //console.log(` >> current config \n : ${JSON.stringify(testInfo.config)}`);

      // # # 142. Global Data Setup - Dynamic Data
      //Access he login cookies:
      console.log(` >> Login Cookies : ${process.env.LOGIN_COOKIES}`);

      //Dropdown
      await page.getByLabel("Facility").selectOption(apptData.facility);

      //Checkbox
      await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();

      //radio button
      await page.getByText(apptData.hcp).click();

      //await page.getByRole("radio", { name: apptData.hcp }).check();
      //await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();

      //date input box
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill(apptData.visitdt);
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");

      //Add comment box
      await page.getByRole("textbox", { name: "Comment" }).click();
      await page.getByRole("textbox", { name: "Comment" }).fill(apptData.comment);

      //Click on Book Appointment button and Assert the Confirmation page
      await page.getByRole("button", { name: "Book Appointment" }).click();
      await expect(page.locator("h2")).toContainText("Appointment Confirmation");
      await expect(page.getByRole("link", { name: "Go to Homepage" })).toBeVisible();
    });
  });
}
