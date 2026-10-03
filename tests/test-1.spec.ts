import {test, expect} from "@playwright/test";
test("Should login successfully", async({page}) =>{

    // 1. Luanch the URL
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    //2. click on the Main Appointment
    await page.getByRole("link",{name:"Make Appointment"}).click();
    await expect(page.getByText("Please login to make appointment.")).toBeVisible();

    //3. loing
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button",{name:"login"}).click();

    //4. Assert the text
    await expect(page.locator("h2")).toContainText("Make Appointment");

});