import { FullConfig } from "@playwright/test";
import { exec } from "child_process";
//import { stderr } from "process";

export default async function globalTeardown(config: FullConfig) {
  /*Executed after all workers complete. Good place for cleanup tasks */
  console.log(`[INFO] :  Startingthe Globla teardwon process ....`);

  //Generate Allure report for local runs
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    console.log(" >> Local run detected - starting allure Server...");

    exec("Allure serve", (error, stdout, stderr) => {
      if (error) {
        console.error("Error : Starting Allure server : ", error.message);
      }
    });

  }
  console.log(`[INFO]: Completed the Global Teardown process ....`);
}
