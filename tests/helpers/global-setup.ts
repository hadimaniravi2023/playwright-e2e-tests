import { type FullConfig } from "@playwright/test";
import path from "path";
import fs from "fs";
import { cwd } from "process";
export default async function globalSetup(config: FullConfig) {
  console.log(`[INFO]: Starting the Global Setup ....`);
  console.log(`Runner value: ${process.env.RUNNER}`); // Changed from .runner to .RUNNER

  if (process.env.RUNNER?.toUpperCase() === `LOCAL`) {
    console.log(`[INFO]: Detecting local runs....`);
    // Delete Allure Results
    const resultsDir = path.resolve(cwd(), "allure-results");
    console.log(` >> resultDir: ${resultsDir}`);

    if (fs.existsSync(resultsDir)) {
      fs.rmSync(resultsDir, { recursive: true, force: true });
      console.log(`[INFO]: Deleting Allure-results for local runs....`);
    }
  }
  console.log(`[INFO]: Completed the Global Setup ....`);

  // All other one-off tasks  go here....

  //# 142. Global Data Setup - Dynamic Data
  // Set the login cookie global variable
  process.env.LOGIN_COOKIES = undefined; // Initialize the variable to undefined

}

