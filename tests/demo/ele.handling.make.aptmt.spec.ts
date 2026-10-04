import { test, expect } from "@playwright/test";

test.describe("Make Appointment", () => {
  test.beforeEach("Login with valid credentials", async ({ page }) => {
    // 1. Luanch the URL and Assert the title and header text
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");

    /*  ELEMENT: Button, Link

 @actions
 1. Click
 2. Press
 3. Double click
 4. Right click
 5. Hover if link
 6. [Optional] timeout if slow */

    //2. click on the Main Appointment
    //await page.getByRole("link", { name: "Make Appointment" }).click();
    // await page.getByRole("link", { name: "Make Appointment" }).press("Enter");
    // await page.getByRole("link", { name: "Make Appointment" }).dblclick();
    //await page.getByRole("link", { name: "Make Appointment" }).click({button : "right"});
    //await page.getByRole("link", { name: "Make Appointment" }).hover();
    await page.getByRole("link", { name: "Make Appointment" }).click({ timeout: 5000 });

    await expect(page.getByText("Please login to make appointment.")).toBeVisible();

    /* ELEMENT:Text Box
@actions
 1. Clear/click before filling
 2. Fill
 3. pressSequentially (Slow typing) */

    //3. Successful login
    //await page.getByLabel("Username").fill("John Doe");

    //2. Clear and Enter
    /* await page.getByLabel("Username").clear();
    await page.getByLabel("Username").fill("John Doe"); */

    //3. pressSequentially (Slow typing)
    await page.getByLabel("Username").pressSequentially("John Doe", { delay: 100 });

    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "login" }).click();

    //4. Assert the text
    await expect(page.locator("h2")).toContainText("Make Appointment");
  });

  test("test make an appointment with non-default values", async ({ page }) => {
    //await page.goto("https://katalon-demo-cura.herokuapp.com/");

    //1. drop down select option

    /* ELEMENT: Dropdown

@actions
1. Assert default option
2. Select by:
- label
- Index
3. Assert the count
 4. Get all dropdown values

@notes
- Selenium - Select class and 3 selectBy* methods
 - WebdriverI0 - 3 selectBy* methods */

    // drop down
    //Asert default option
    //await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
    await expect(page.getByLabel("Facility")).toHaveValue("Tokyo CURA Healthcare Center");
    await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");

    //Select by label or index
    await page.getByLabel("Facility").selectOption({ label: "Seoul CURA Healthcare Center" });
    await page.getByLabel("Facility").selectOption({ index: 0 });

    //Assert the count
    let options = await page.getByLabel("Facility").locator("Option");
    await expect(options).toHaveCount(3);
    //To fail Assert count
    // await expect(options).toHaveCount(4);

    //Get all dropdown values
    let dropdownValues = await page.getByLabel("Facility").all();

    //for .. of loop
    let listofOptions = [];
    for (let ele of dropdownValues) {
      let eleText = await ele.textContent();
      if (eleText) {
        listofOptions.push(eleText);
      }
    }
    console.log(`DropDown values are : ${listofOptions}`);

    /* ELEMENT: Checkbox/Radio button

 @actions
 1. Assert the default option - to be checked/unchecked
 2. Check/uncheck
 @notes
 - Radio button - Allows to select only one option
- Checkbox - Allows for multi-entry
 */

    // 3. Checkbox and Radio button
    //await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).click();
    //Assert the default checkbox option - to be checked/unchecked
    await page.getByRole("checkbox", {name: "Apply for hospital readmission"}).check();
    await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).uncheck();
    

    //4. Radio button
    //await page.getByText("Medicaid").click();
    //Asser the default option - to bechecked/unchecked
    await expect(page.getByText("Medicare")).toBeChecked();

    //await page.getByText("Medicaid").click();
    await page.getByText("Medicaid").check();
    await expect(page.getByText("Medicare")).not.toBeChecked();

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
