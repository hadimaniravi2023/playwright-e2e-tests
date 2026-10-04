import { test, expect } from "@playwright/test";
/* 1. Login.as .standard-user
2. Get.a.list.of products .with.its.price
3. Assert. that all.products .have.non-zero .dollar value */
//npx playwright codegen https://www.saucedemo.com/

test.describe("Inventory Functionality", () => {
  test.beforeEach("Login with valid credentials", async ({ page }) => {
    //1. launch the URL
    await page.goto("https://www.saucedemo.com/");

    //2. Login
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    //3. Asssert the URL
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test("Should confirm all prices have non-zero  value ", async ({ page }) => {
    //1. Get a list of products with its price
    let productsElms = page.locator(".inventory_item");
    await expect(productsElms).toHaveCount(6);

    //2. Get Product Name and Prices
    let totalProducts = await productsElms.count();

    let priceArr = [];
    for (let i = 0; i < totalProducts; i++) {
      let eleNode = productsElms.nth(i);

      //Product Name
      let productName = await eleNode.locator(".inventory_item_name").textContent();

      //Product Price
      let productPrice = await eleNode.locator(".inventory_item_price").textContent();


      //Print the Reusults
      console.log(`Product: ${productName}, productPrice: ${productPrice}`);

      priceArr.push(productPrice);
    }

    console.log(`Original Price array: ${priceArr}`)

   /*  Original Price array: $29.99,$9.99,$15.99,$49.99,$7.99,$15.99 
   * step 1: Replace All $ with ""
   * step 2: Compare price should >0
   * 
   */

   //it wil only String
   let modifiedpricearray1=priceArr.map((item)=>item?.replace("$",""))
   console.log(`>> Modified array : ${modifiedpricearray1}`);

   //Parsestring to interger
      let pricedArryNum=priceArr.map((item)=>parseFloat((item ?? "").replace("$","")))
   console.log(`>> Modified array : ${pricedArryNum}`);

    let pricewithInvalidValues= pricedArryNum.filter((item)=> item <=0);

    if(pricewithInvalidValues.length>0){
        console.log(`error: Zero prices value found : ${pricewithInvalidValues}`);
    }else{
        console.log(`INFO All prices are non zero value : ${pricewithInvalidValues}`);
    }

    expect(pricewithInvalidValues).toHaveLength(0)

  });
});
