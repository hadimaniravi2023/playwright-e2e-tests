import { test, expect, devices } from "@playwright/test";
import constants from "../../data/constants.json";
import { log } from "../helpers/loggers.js";

test("Should load homepage with correct title", async ({ page }) => {
  // 1. Go to the homepage
  await page.goto("https://katalon-demo-cura.herokuapp.com/");

  //2. Assert that the title is correct
  await expect(page).toHaveTitle("CURA Healthcare Service");

  // 3. Assert header text is correct
  await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");
});

test(
  "should do some something",
  { tag: "@smoke" },
  async ({ page }, testInfo) => {
    await page.locator("h1").click();
  },
);

test("Should demo locator for login locatory for 102 ", async ({
  page,
}) => {
  // ✅`page.getBy*()' and `page. locator()' methods returns the 'locator' object
  // ✅The above methods not to be 'awaited'
  // ✅The type of locator is an `object
  // Locators are LAZY until an action is fired on them

  // 1. Luanch the URL
  await page.goto("https://katalon-demo-cura.herokuapp.com/");

  //2. click on the Main Appointment
  //await page.getByRole("link", { name: "Make Appointment" }).click();
  // Above we can write as below
  let makeAppoinment = page.getByRole("link", { name: "Make Appointment" });
  await makeAppoinment.click();
 // console.log(
   // `the type of locator : ${typeof makeAppoinment}, the value of locator : ${JSON.stringify(makeAppoinment)}`,
  //);

  await page.getByRole('heading', { name: 'We Care About Your Health' }).click();


  //Invalid Locator
 //let makeAppoinment1 = page.getByRole("link", { name: "Make Appointment" });
  //await makeAppoinment1.click();


  //await expect( page.getByText("Please login to make appointment."), ).toBeVisible();
});

test("Should demo config", async ({page}, testInfo) =>{
  console.log('>> config at run-time : ${JSON.stringify(testInfo.config)}');
});

test("should demo fixture", async ({page, browserName}, testInfo) =>{
  console.log(`>> browserName at run-time : ${browserName}`);
});

//134. Multple Browser Tests Note: While running add test.only
test("should demo devices", async ({page}, testInfo) =>{
  console.log(`>> the list of devices : ${Object.keys(devices)}`);
});


//# 137. Running Tests Parallel
test("should demo parallel run 1",{ tag: "@demo"}, async ({ page }, testInfo) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
});

test("should demo parallel run",{ tag: "@demo"}, async ({ page }, testInfo) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
});

//# 140. Handling Static/Constants Data
//test.only("should demo constant data", async ({ page }, testInfo) => {
  test("should demo constant data", async ({ page }, testInfo) => {
  console.log(` >> the constant data : ${JSON.stringify(constants.STATUSCODES)}`);
});


//# 151. Basics of TypeScript Class
test.only("should demo a click action", async ({ page }, testInfo) => {
  //commented for below line for 151 then added Base page action
  // //default action
  // await page.goto("https://katalon-demo-cura.herokuapp.com/");
  // let ele = page.getByRole("link", { name: "Make-Appointment" });
  // await ele.click();

  //Base page action
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  let ele = page.getByRole("link", { name: "Make-Appointment" });
  try {
    await expect(ele).toBeVisible({ timeout: 10_000 }); //custom timeout : default -5 Seconds
    await ele.click();
  } catch (error) {
    await log("error", `Failed to click element: ${ele.toString()}, original error: ${error}`);
    throw error;
  }
});