import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helpers/loggers.js";

export default class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }
  /* All Reusable Actions */
  async navigateTo(path: string) {
    await log("info", `Navigating to the path : ${path}`);
    await this.page.goto(path);
  }

  /**click action */
  async click(ele: Locator) {
    try {
      await expect(ele).toBeVisible({ timeout: 10_000 }); //custom timeout : default -5 Seconds
      await ele.click();
    } catch (error) {
      await log("error", `Failed to click element: ${ele.toString()}, original error: ${error}`);
      throw error;
    }
  }

  /** Type action */
  async typeInto(ele: Locator, text: string) {
    try {
      await expect(ele).toBeVisible({ timeout: 10_000 }); //custom timeout : default -5 Seconds
      await ele.fill(text);
    } catch (error) {
      await log("error", `Failed to Type into element: ${ele.toString()}, original error: ${error}`);
      throw error;
    }
  }
}
