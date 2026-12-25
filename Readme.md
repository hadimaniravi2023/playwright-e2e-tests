# Visual studio Code Version Check
1. Code -v

# How to Open Visustudio Project
1. Open the directory
To create directory -->mkdir playwright-e2e-tests
And To Open -->cd playwright-e2e-tests

2. Code .   (# will open the Project)


# Instructions and Notes

## In this session ...
1. ✅Install playwright
npm init playwright@latest
2. ✅Check if installed correctly
npx playwright -- help

## Key callouts
- [Q1] Will I get these commands in the course?
- [Ans] Yes, will attach them in
- [Q] What if the commands shown in the file changed?
- [Ans] ALWAYS check and refer for

# Instructions and Notes

## In this Sessions...
1. Run the test -->`npx playwright test --headed`
2. show the Report -->`npx playwright show-reports`


**Windows**
-For Running webKit in windows, add these in `use` object
```ts
use :{
    ignoreHTTPSErrors: ture,

},
```

# Instructions and Notes

## In this Sessions...

**Recommended VS Code Extensions**

- vscode-icons
- Prettier - Code formatter
- Path Intellisense
- npm Intellisense
- DotENV
- JavaScript (ES6) code snippets
- .gitignore Generator

# Run only one Browser at time #
- npx playwright test --project=chromium
- npx playwright test --project=chromium --headed

- npx playwright test --project=firefox

# Git Set-Up
# Instructions and Notes

## In this session ...

** Setup Git Repo **
1. Git commands
git init
`git status
- git add
-git commit -m "<commit-message>"

2. git ignore the following files
- /debug
- logs/
- .env
- allure-results
- tests-examples/
- example.*
- *.log


Instructions and Notes
## In this session ...

** Push Changes to Remote **
1. Git commands
- git branch -M main
- git remote add origin <remote-url>
- git remote -v
- git push -u origin main
2. Issues
git config --list
- git push -f origin main

3. Remember this -
ACP- force push -Add commit push

# Instructions and Notes

## In this session

** 0ption 1 - Install VS Code Extension **
1. VS Code Extension -> Playwright Test for VSCode

## How to Reload the Window
Click on View-->Command Paletter-->Click on "Developer Reload window"

** Option 2 - CLI **
- Later session

# 99 CLI Code Gen: O
# Instructions and Notes

## In this session ...

** Option 2 - CLI **
- Help -> `npx playwright codegen -- help'
- CLI basic command - npx playwright codegen'
- With URL

npx playwright codegen https://katalon-demo-cura.herokuapp.com/
# Above code will open the recorder mode like inspect

# How to Record ?
- Click on Testing(Lab Jar)-->Record at cursor -->it will open the Brwoser --> Recorder will Open
-> Stop Recording --> Once reach to particular Element / text -->Click on ab(Assert) --> Click on Right box

# How to Format the code
- CTRL+A then CTRL+A -->CTRL+F 
- OR Select all code --> Right click -->Click on "Formate Document"

# 100 Code gen demo
** Codegen Demo **
- URL ->`https://katalon-demo-cura.herokuapp.com/'

# Recording new
- it will create automatically spec file --> will open recording and do action it will create automatically all the steps
- Note: if Already spec file exist then use the Reord at curson
- In Recording we have option like 1. Start Recording 2. Pick Locator 3. Assert Visibility 4. Assert text 5. Assert value 6. Assert Snapshot

# Mininmized or Collapesed View
- CTRL+K and Zero and Press CTRL or Command key

# OTher Way to Run Script from Package.json Under script section
 "scripts": {
    "demo" : "npx playwright test tests/demo/mytest.spec.js --headed"
  },

  Note : To Copy same line -->Alt+Shift+Down Arrow
  Output:
  "scripts": {
    "login" : "npx playwright test tests/demo/mytest.spec.js --headed",
    "demo" : "npx playwright test tests/demo/mytest.spec.js --headed"
  },

# How to run from Terminga --> in Cmd : npm run login
- npm run login

# 102 Deep Driver into Locator

# Instructions and Notes

## In this session ...

** Deep Dive into Playwright Locators **
//  `page.getBy*()' and `page. locator()' methods returns the 'locator' object
// The above methods not to be 'awaited'
// The type of locator is an `object
// Locators are LAZY until an action is fired on them

# Note: How to Tick(right mark)
- Windows key+dot(.) --> Click on Right Image

# How to control Next line
- copy first row and Remaining row --> CNTRL+F --Replace with any

# 102 : Format Json:
- the type of locator : object, the value of locator : {"_apiName":"Locator","_frame":{"_type":"Frame","_guid":"frame@f59e3565ce699c7578c6d81b1664a8b7"},"_selector":"internal:role=link[name=\"Make Appointment\"i]"}

- To Format to JSON--> CTRL+N--> Paster the Above
- For Formatting --> CTRL+A, CTRL+K and CTRL+F
- will give format as below:
{
    "_apiName": "Locator",
    "_frame": {
        "_type": "Frame",
        "_guid": "frame@f59e3565ce699c7578c6d81b1664a8b7"
    },
    "_selector": "internal:role=link[name=\"Make Appointment\"i]"
}

# From codgen Also we can inspect
- Terminal - npx playwright codegen https://katalon-demo-cura.herokuapp.com/
- Click on Inspect - Copy the Locator


# 104 Basic Form Filling

** Interacting With Web Elements **
- codegen CLI: npx playwright codegen https://katalon-demo-cura.herokuapp.com/

# Git Push changes
- git add .
- git status
- git commit -m "Commit changes"
- git status
- git push origin Main or git push

# 105 Button/link automation ts

 ELEMENT: Button, Link

@actions: 1. Click
 2. Press
 3. Double click
 4. Right click
 5. Hover if link
 6. [Optional] timeout if slow


# how to comment line
- Shift+Alt+A

# Copy from one line to another line
- Alt+Shift+downArrow

# How to RUn
- npm run <name of script> [avaiable under Package.json]

# To Run Particular Browser
- npx playwright test --project=chromium --headed

# 106  element Text box
ELEMENT:Text Box
@actions
1. Clear/click before filling
2. Fill
3. pressSequentially (Slow typing)

# 107 drop down

**
ELEMENT: Dropdown

@actions
* 1. Assert default option
* 2. Select by:
- label
- Index
3. Assert the count
* 4. Get all dropdown values

@notes
* - Selenium - Select class and 3 selectBy* methods
* - WebdriverI0 - 3 selectBy* methods
*/

# Note: Method will display
- CTRL+Space bar

# 108 Radio and Checkbox Automation
**
ELEMENT: Checkbox/Radio button

* @actions
* 1. Assert the default option - to be checked/unchecked
* 2. Check/uncheck
* @notes
* - Radio button - Allows to select only one option
- Checkbox - Allows for multi-entry
*/

# 109
** Iterating Over List Of Elements - Capture the Flow **
npx playwright codegen https://www.saucedemo.com/

- codegen CLI:

** Scenario :**
1. Login as standard user
2. Get a list of products with its price
3. Assert that all products have non-zero dollar value


# 111 Playwright Debugging Options
How to Open Command Prompt? -->CTRL+~(Symbol)
How to Run Script from particluar Sec file(create speck in Package.json)? npm run Inventory

# 112 debug in UI Mode
"debug-make-aptmt-UI" : "npx playwright test tests/demo/demo.make.aptmt.spec.ts --project=chromium --ui --headed",

# 113 Debug using CLI Command
"debug:cli" : "PWDEBUG=1 npx playwright test tests/demo/demo.make.aptmt.spec.ts",
Alternative wasy is : await page.pause();

# 114 denig isomg Trace Viewer
 "debug:trace" : "npx playwright test tests/demo/demo.make.aptmt.spec.ts --trace on",
 Note: For window we can use the below command:
 "debug:cli" : "set PWDEBUG=1 && npx playwright test tests/demo/demo.make.aptmt.spec.ts",

 # 115 Allure Reporter
 ** Allure Setup **
1. Check if allure is installed globally ->`allure --version`, if not present
2. Install allure commandline globally -> npm install -g allure-commandling
3. Install 'Allure' Reporter for project level - `npm install -D allure-playwright`
Note: this Steps add into the Package.JSON-->DevDependencies Node -->Open Terminal and run : 
npm install -D allure-playwright
-->After installing in Package.json-->will find in the DevDepencides node as : 
"allure-playwright": "^3.14.0"
4. Add it in the config file(How to Add into Our Project?--?Playwright.config.ts-->search Reporter as of now it has only HTML SO add like this : reporter: [["html"],["allure-playwright"]],)
'''ts
reporter: [
['html'],  // Default Playwright HTML reporter
['allure-playwright'], // Allure reporter
],
Note: Run Any one Spec file then it will create : Allure-Results folder

6. Run a test and confirm that the new folder is created - `allure-results'
7. Spin up the report -> `allure serve'
8. Done!

# 117 : Allure reporter Configuration

** Allure Advanced Setup **
For more detailed reporting, you can configure additional options:

reporter: [

'html',

open: 'never', // Don't auto-open HTML report

[

'allure-playwright',

detail: true,
suiteTitle: true,
environmentInfo: {
name: 'TEST',
appName: "CURA",
Release: 'Release 1.1',
nodeversion: process.version

],

# 118 Test Config Overview
Refer the Documents : https://playwright.dev/docs/api/class-testinfo

# 120 Screenshots
** Screenshot **
1. Config options -> `use` -> `screenshot`
2. At test scope level
----

Playwright.config.ts---> Add under use -->screenshot: "on" OR  screenshot: "only-on-failure" 

# Customize Screenshot:
 /**
     * Add custom screenshot for the login page
     * 
     */

   let Fullpagescreenshot = await page.screenshot({ fullPage: true });
   await testInfo.attach("login page", { body: Fullpagescreenshot, contentType: "image/png"});

# 121 Video Capturing
Playwright.config.ts---> Add under use -->video: "retain-on-failure"

# 122: Annotation

# 123: Tags 
package.json File : "demo:tag:pw-basic-cap": "npx playwright test --grep @smoke --headed",
--And Run in Terminal : npm run 

Note: For mac/Bash: "demo:tag:pw-basic-cap": "npx playwright test --grep @smoke --headed",
But Windows "@smoke"-->
"demo:tag:pw-basic-cap": "npx playwright test --grep "@smoke" --headed", (Not confirm but not working)

# 124 Auto waiting
Reference : https://playwright.dev/

# 125 Practical demo - Auto - Waiting

/ **
* Capability: Auto-waiting
* @scenarios
* 1. Just locator element - Lazy
* 2. Invalid locator on action method
* 3. Valid locator but invalid action
* 4. Invalid locator on expect method
*/



/** 
 * 
 * * Capability: Auto-waiting
* @scenarios
* 1. Just locator element - Lazy
   ->    No action, proves that element is LAZY
* 2. Invalid locator on action method
   ->   Error: locator.fill: Test timeout of 30000ms exceeded.
* 3. Valid locator but invalid action
   ->   Error: locator.check: Error: Not a checkbox or radio button
* 4. Invalid locator on expect method
   ->   Error: expect(locator).toContainText(expected) failed, Timeout: 5000ms
*/


# 126 TimeOuts
References : https://playwright.dev/docs/test-timeouts

# 127. Practical Demo  - Timeouts

1. --> Action level timeout(pw.adv.cap.login.sepc.ts): 
 await page.getByRole("button", { name: "login" }).click({timeout:10_000});

2. --> Global Leve define action timeout--> Go to  `Playwright.config.ts`
   and Add as `actionTimeout: 10_000` under USE {} node. 

3. Assert condition under action
  await expect(page.locator("h5")).toContainText("Make Appointment", { timeout: 10_000 });

4. in Configure level for Assert Condition --> Go to  `Playwright.config.ts`

  /* Configure level Assert timeout*/
  expect: {timeout: 10_000},

5. Timeout

    test.slow()
    test.setTimeout(30_000)
6. Terminal-->npx playwright test --help
   -->Copy From Terminal -->Create File under Debug folder -->pw.cli.options.log

7. Navigation
  await page.goto("https://katalon-demo-cura.herokuapp.com/",{timeout:10_000});

  for Global Level: 
  globalTimeout: 60_000,

  or :  globalTimeout: 3 * 60 * 60 * 1000, //- 3 hours

128. Advanced Debugging - PW API Level

** Advanced Debugging - PW API Level **
- Set `DEBUG=pw: api` to view the API level logs
- Other namespaces exist too, e.g. `pw: browser*, pw: channel*, pw:protocol *.`

For Windows:"pw-adv-cap-login-cliAPI": "set DEBUG=pw:api&& npx playwright test tests/demo/pw.adv.cap.login.spec.ts --project=chromium --headed",

For MAC: "pw-adv-cap-login-cliAPI": "DEBUG=pw:api npx playwright test tests/demo/pw.adv.cap.login.spec.ts --project=chromium --headed",


129. Chrome - Browser Args
Under: Playwright.config.ts

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { 
        ...devices["Desktop Chrome"],
        viewport: null,
        launchOptions: {
          args: ["--start-maximized"],
        },
       },

    },

Note:   ...devices["Desktop Chrome"], this line above becuse it will pick it from the `config-at-runtime.json` under debug folder

Refere for More Configuration from URl : https://peter.sh/experiments/chromium-command-line-switches/

# 
-------
# Instructions and Notes

## In this session ...

## Common Combinations

### For Stable CI Testing
----ts

args:[
"--no-sandbox",
"--disable-dev-shm-usage",
"--disable-gpu",
"--disable-extensions",
"--disable-background-networking",
"--no-first-run",
"--disable-default-apps"
]
-----

### For Cross-Origin Testing
ts

args: [
"--disable-web-security",
"--disable-features=VizDisplayCompositor",
"--allow-running-insecure-content",
"--disable-background-networking"
]
---

### For Mobile

---ts
args: [
"--use-mobile-user-agent",
"--touch-events=enabled",
"--enable-viewport-meta"
]

# 130. Understanding Hooks
There are 4 hooks-->BeforeAll, AfterAll, BeforeEach and  AfterEach

# 131. Practical Demo - Hooks
How to minimize the code? -->CTRL+A & CTRL+K & CTRL+0(Zero)
How to Maximize the code? -->CTRL+A & CTRL+K & CTRL+j
How to Format/Align with line? -->CTRL+A & CTRL+K & CTRL+F
How to comment the code? --> Press Ctrl + K, Ctrl + C
How to un-comment the code? --> Press Ctrl + K, Ctrl + U

Note: How to log seperately? run as : npm run hooks-demo > output.log

 
# 132. Global Setup
# Instructions and Notes

## In this session ...

Refer Setup Part : https://playwright.dev/docs/test-global-setup-teardown#option-2-configure-globalsetup-and-globalteardown

### pseudo-code
1. [] Create `global-setup.ts` file
2. [] As per the rule, export a single function that takes a config object
3. [] Delete allure reporter
    - [] Get the `allure-report` path
    - [] Use `path` module to get the path
    - [] Use `fs` native module's sync method `existsSync, rmSync` to delete files

4. [] Link it to `config` file
5. [] Run a simple test to confirm if allure results is deleted
6. [] Add a `RUNNER' in `.env`
7. [] Install `dotenv' package and load it in config file
8. [] Add a logic to to delete only for `local' runs
9. [] Done


Note: Add below in the Playwright.config.ts
/* Global Setup to Delete Allure Results */
globalSetup: require.resolve("./tests/helpers/global-setup.ts"),

Note: in Playwright.config.js
Uncomment this line:
import dotenv from 'dotenv';
import path from 'path';

------------
Note: Not Working below line 
dotenv.config({ path: path.resolve(__dirname, '.env') }); 

# Working for below line
dotenv.config({ path: path.resolve(__dirname, "tests-examples", ".env") });
-----------


and Open Terminal -->Install dotenv(it is package)
npm install -D dotenv

After installation successfull: in Package.json file able to see the dontEvn Key with value

"devDependencies": {
    "@playwright/test": "^1.65.2",
    "@types/node": "^26.6.12",
    "allure-playwright": "^3.14.0",
    "dotenv": "^18.0.10"
  }


Note: Allure Report Open Automatically : npm run login:global

# 133. Global Teardown Setup
## Global Teardown setup
### pseudo-code
1. Create `global-teardown.ts`  under `helper`
2. Link it to the `config`
3. Done

Note: in Playwright.config.ts--> Add below line code
//Tear down 133 for Global Teardown
globalTeardown: require.resolve(`./tests/helpers/global-teardown.ts`),

# 134. Multi-Browser Tests
mytest.spec.ts file--> Add `devices` in import 
import { test, expect, devices } from "@playwright/test";

Added the Below line 
//134. Multple Browser Tests mytest.spec.ts file
test.only("should demo devices", async ({page}, testInfo) =>{
  console.log(`>> the list of devices : ${Object.keys(devices)}`);
});

--> npm run demo

--> From Console take or copy the log: list of divces
# -->Under debug folder-->list-of-devices.txt (create it)
And Format , withe new line 

# 135. [Mobile] Device Emulation (Pending for debug under folder)  Pending
In Playwright.config.ts file --Add Mobile devices:

//Mobile Device Testing
    {
      name: 'Galaxy A55',
      use: {...devices["Galaxy A55"]}
    }

    Run: npm run make-aptmt

create file under Deubg--> config-at-runtime.json
Noted From gerenerated Allure Report --Galaxy A55 and Open the Report --stdout and Copy the Current config and paste it in Config-at-runtime.json



# 136. Understanding Playwright Parallelism 
## In this session ...

** Understanding Playwright Parallelism **
1. Do you know the number of CPU of your current machine?
   1. `node -e "console. log ('CPU cores:', require('os') . cpus() . length)"`
   ---> Console gives --> `CPU Cores: 12`

2. Do you know how many tests you have in the current projects?
  1. `npx playwright test --list`
    -->Console will give the total Count as `Total: 72 tests in 21 files`

3. What are the key components/setting affect the parall runs?

4. Reference: https://playwright.dev/docs/test-parallel
5. Done!

# 137. Running Tests Parallel
in Playwright.config.ts -->make fully parallel: true
/* Run tests in files in parallel */
  fullyParallel: true,

Note: Part of code added in the mytest.spec.ts file
In Package.json --> added tag:   "demo:parallel": "npx playwright test --grep @demo",  

-->Open Terminal -->npm run demo:parallel
Refer: How to Run Parallel ? --> https://playwright.dev/docs/test-parallel


# 138. Setting up tsconfig.json file
## In this session ...

** Setting up tsconfig.json file **
1. Create `tsconfig.json` file in the root dir
2. Have the following content

ts
{
      "compilerOptions": {
      "target": "ESNext",
      "nodule": "CommonJS",
      "resolveJsonModule": true,
      "esModuleInterop": true,
      "strict": false,
      "noImplicitAny": false
      },
"include": ["tests/**/*.ts", "data/**/*.ts", "playwright.config.ts"],
"exclude": ["node_modules", "dist"]
}


Refer this one: https://www.typescriptlang.org/tsconfig/
Run as Terminal : Open Terminal -->npm run demo:parallel


# 139. Understanding Data
Completed Refer the Screenshot in mobile

# 140. Handling Static/Constants Data

## In this session ...

** Handling Static/Constants Data **
1. Keep all constants/static data in `constants.json` under the `/data` folder
2. Start importing the `json` when required
3. Done !

Note: In mytest.spec.ts  add below details
1. Import folder as : import constants from "../../data/constants.json";
2. test.only("should demo constant data", async ({ page }, testInfo) => {
  console.log(` >> the constant data : ${JSON.stringify(constants.STATUSCODES)}`);
});

Run: npm run demo
--> will get console as : >> the constant data : {"success":200,"validationError":400}


# 141. Paramerterizing Tests - forEach Dataset
-->Under Data folder-->Create `test-data.ts` file

** Paramerterizing Tests - forEach Dataset **
1. Create `test-data.ts` file under `/data` folder
2. Create a Class `TestData` and create a `static` method
3. Update test data combo


<!-- * Test data combinations
*
* 1. Dropdown
* - Tokyo CURA Healthcare Center
* - Hongkong CURA Healthcare Center
* - Seoul CURA Healthcare Center
*

* 2. Healthcare Program
  - Medicare
 - Medicaid
 - None

* 3. Different date
 - 05/10/2025
 - 05/11/2025
 - 05/12/2025 -->

4. Access the data confirm the iteration
5. Apply it to `spec` file
6. Done!

Note: Under Debug folder -->Create `play.ts` file

-->Run the `play.ts` file-->Open terminal --> (for windows)npx tsx debug/play.ts(Note :if first time it will ask for installation)
-->For Mac device: node debug/play.ts

--> Terminal -> npm run parameter:make-aptmnt

# 142. Global Data Setup - Dynamic Data
** Global Data Setup - Dynamic Data **
1. Intialize a global variable in `global-setup.ts` file
2. Set anywhere in projects usings `node.process .< KEY>` file 
3. Access it anywhere, optionally we can reset in `global-teardown.ts` file
4. Done !

Run : npm run parameter:make-aptmnt

While Run we are able to see the login cookies:
 >> Login Cookies : [{"name":"PHPSESSID","value":"n8o196c06d1t7jd62da8qj63vh4mri1f","domain":"katalon-demo-cura.herokuapp.com","path":"/","expires":-1,"httpOnly":false,"secure":false,"sameSite":"Lax"}]
[chromium] › tests\demo\parameter.make-aptmnt.spec.ts:43:5 › Make Appointment › TC002 : should make an appointment with non-default values
 >> Login Cookies : [{"name":"PHPSESSID","value":"upp429kb32ouq7tn37ao8lru7c2bd5cu","domain":"katalon-demo-cura.herokuapp.com","path":"/","expires":-1,"httpOnly":false,"secure":false,"sameSite":"Lax"}]
[chromium] › tests\demo\parameter.make-aptmnt.spec.ts:43:5 › Make Appointment › TC003 : should make an appointment with non-default values
 >> Login Cookies : [{"name":"PHPSESSID","value":"td17do2li5sp8tt0hlr4unmdlkirg0om","domain":"katalon-demo-cura.herokuapp.com","path":"/","expires":-1,"httpOnly":false,"secure":false,"sameSite":"Lax"}]

 # 143. Handling Environment Specific Data
 # ** Handling Environment Specific Data **
 

# __Steps_To_Follow _:

# ** Create a config fixture **:
1. Create a new fixture `config-fixtures.ts` under `/helpers`
  Note: Refere from this : https://playwright.dev/docs/test-parameterize#parameterized-projects

2. Follow the docs and 
    1. Define `EnvConfig` type and target  fields
    2. `Define an option and provide a default value.`

    The existing `test` function will extend the custom variables 

# ** Create a new config **:
1. ✅Create a new config file `test.playwright.config.ts` under `/config` folder
2. [Rule]: There should be one function that has to `export default defineConfig`
3. Change the root config export to
   1. `export default defineConfig({})` --> `export const baseConfig = defineConfig({})`
4. Import `root` config `import { baseConfig } from " .. /playwright.config.ts";`
5. Extend the root config setting with `spread operator`

The new `config` will extend the old config settings

# Note :  Open the Emoji & Symbol Picker ? -->
• macOS (shown in your screenshot): Control + Command + Space
• Windows: Windows Key + . (period) or Windows Key + ; (semicolon)

--> Search by name: Start typing words like arrow, star, cross, warning, heart, or math to filter matching icons
# --------

# 144. Practical Demo - Handling Environment Specific Data

### Session 2: Run Test With New Env Config

1. ✅Import the `EnvConfig` from helper folder
2. ✅Extend the new config to extend the `EnvConfig` type
3. ✅Add the custom env variables under `use` object to the config
   1. e.g. `https://katalon-demo-cura.herokuapp.com/`
4. ✅Run the command below and confirm the number of tests
  1. `npx playwright test --config=config/test.playwright.config.ts --list`
  ->Run above command it will give Resuls as  ` Total: 84 tests in 22 files`
5. You would see  `Error: No tests found` - why?
  1. Update `testDir`
6. Use the variable in `spec` file
7. Add a new key in `scripts` section with `--config` option
8. Try with new `env` config file and run and prove it works
9. Done! 👍🎯

File name: make.aptmt144.spec.ts
 // 1. Luanch the URL and Assert the title and header text
    //await page.goto("https://katalon-demo-cura.herokuapp.com/"); //Noted Commented for 144
//Get the URL from Config file
const envConfig=testInfo.project.use as any
//Other Option to ignore error below (.appURL) --> @ts-ignore (note: but not recommended)
await page.goto(envConfig.appURL);

# Go to `test.playwright.config.ts` file --> Right click on file-->Copy Relative path and add into the
  package.json as `"test:make-aptm-144": "npx playwright test --config=config/test.playwright.config.ts tests/functional/make.aptmt144.spec.ts --headed",`

  run--> npm run test:make-aptm-144

  # 145. Handling Sensitive Data
** Handling Sensitive Data **
1. Check or install if `dotenv` if not,
   1. `npm install -D dotenv`
2. Set the variables in `.env` config file
3. Start using them withm `process.env .< varname>`
4. Done !

Note: tsconfig.json file-->"strict": false, --> So no need to give Qustion Mark or !(Exclamtion in script)

--> in File : (tests/functional/make.aptmt145.spec.ts)-->
await page.getByLabel("Username").fill(process.env.TEST_USER_NAME);
    await page.getByLabel("Password").fill(process.env.TEST_USER_PASSWORD);

    -->In Package.JSON File Added -->`test:make-aptm-145": "npx playwright test --config=config/test.playwright.config.ts tests/functional/make.aptmt145.spec.ts --headed",

    --->Now Run -->npm run test:make-aptm-145

# 146. Read Data From CSV File
### Steps Pseudocode
1. Create a `.csv` file with test data
  --> Data-->Functional Folder-->Create `make-aptmnt-test-data.csv` file
  and Copy the relative path fro file
    Note: How to Open csv file(make-aptmnt-test-data.csv)?-->ALT+SHIFT+R

  and add into the `play146.ts` file as belwo
  "path.resolve(`${process.cwd}data/functional/make-aptmnt-test-data.csv`)"
2. Read the file with native `fs` module
3. Parse the csv data -> Array of data (install csv-parse)
4. Console out the data
5. Done 🎯

-->Note File Created -->Play146.ts (under Debug folder)

** Reference **
1. Nodejs Doco: https://nodejs.org/docs/latest/api/fs.html#synchronous-api
2. Refer the Document : https://nodejs.org/docs/latest/api/fs.html  - For File System
---

# Note How to change the backword slash to forward slash in VS Code?
 -->Settings(left side bottom in VS Code) --?Settings again--> Search Relative Path --> Change to '/'

#  Data Folder --> debug Folder ---> Play146.ts
 --> Run in Terminal ---> fo windows : npx tsx debug\play146.ts (for Mac `node debug\play146.ts`)
 -->Result : 
 testId,facility,hcp,visitdt,comment
TC001,Tokyo CURA Healthcare Center,Medicare,05/10/2026,Test Case ID 01
TC002,Hongkong CURA Healthcare Center,Medicaid,05/11/2026,Test Case ID 02
TC003,Seoul CURA Healthcare Center,None,05/09/2026,Test Case ID 03

--> Note : Terminal --Install CSV-Parse --> npm i --save-dev csv-parse
--Go to Package.json file---> check the In devDependencies "csv-parse" is added (Ex: "csv-parse": "^7.0.3",)
"devDependencies": {
    "@playwright/test": "^1.65.2",
    "@types/node": "^26.6.12",
    "allure-playwright": "^3.14.0",
    "csv-parse": "^7.0.3",
    "dotenv": "^18.0.10"
  }

and Similary for chalk: Run in Terminal : npm i --save-dev chalk
"devDependencies": {
    "@playwright/test": "^1.65.2",
    "@types/node": "^26.6.12",
    "allure-playwright": "^3.14.0",
    "chalk": "^6.0.1",
    "csv-parse": "^7.0.3",
    "dotenv": "^18.0.10"
  }

----> Adding csv-parse --> terminal :  npx tsx debug\play146.ts
--> Result : 
[
  {
    testId: 'TC001',
    facility: 'Tokyo CURA Healthcare Center',
    hcp: 'Medicare',
    visitdt: '05/10/2026',
    comment: 'Test Case ID 01'
  },
  {
    testId: 'TC002',
    facility: 'Hongkong CURA Healthcare Center',
    hcp: 'Medicaid',
    visitdt: '05/11/2026',
    comment: 'Test Case ID 02'
  },
  {
    testId: 'TC003',
    facility: 'Seoul CURA Healthcare Center',
    hcp: 'None',
    visitdt: '05/09/2026',
    comment: 'Test Case ID 03'
  }
]

147. Build Helper Function

# Make the CSV Reader file code as re-usable function

function readCSV(filepath: string) : any [] {
  // Read File
  const csvDataStr = fs.readFileSync(filepath, { encoding: "utf-8" });
  //Parse the csv data -> Array of data (install csv-parse)
  const csvDataArr = parse(csvDataStr, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });
  return csvDataArr
}

//Unit Testing
const filePath = path.resolve(`${process.cwd()}/data/functional/make-aptmnt-test-data.csv`);
const csvData=readCSV(filePath)
console.log("Unit Testing :", csvData);

# Refer the play146.ts file in this project

Note: Create file under Helpers-->file-helper.ts and logger.ts


# 148. Run Parameterized Test Using CSV Data
--> Created spec file : as `csv-148.parameter.make-aptmnt.spec.ts`
--> Note: In package.json file --> added as `"csv146-parameter:make-aptmnt": "npx playwright test tests/demo/csv-148.parameter.make-aptmnt.spec.ts --project=chromium --headed",`
--> Run Terminal: npm run csv-148.parameter.make-aptmnt.spec.ts

# 149. Logger Setup

** Logger Setup **
1. Install Chalk -> `npm i -- save-dev chalk`
   Note: Done in the above (# 146. Read Data From CSV File)
2. Create a file -> `tests/helpers/logger.ts`
3. Import the log function and start logging
4. Run a test and see the logs
5. Done!✅

In Package JSOn Created: 
`"test:make-aptm-149-Logger": "npx playwright test --config=config/test.playwright.config.ts tests/functional/make.aptmt149-Logger.spec.ts --headed",`
-->Run Terminal --> npm run test:make-aptm-149-Logger

# 150. Page Object Model Overview
# What's a page object?
A page or section of a web page as an object.

In technical terms, an object can have properties (i.e elements) and methods (i.e. actions)

# 151. Basics of TypeScript Class
-->Create-->`student.ts` file under debug folder
--> Now We need to call method or defination from `student.ts` --> So create `playstudent.ts` under same debug folder

--> Run Terminal-->npx tsx debug/playstudent.ts

-->mytest.spec.ts --> Added part of code
--> And Run the Terminal: npm run demo




















# 167 : Copilot and MCP sever
--> To Open Command Prompt : CTRL+SHIFT+P (OR: View-->Command Palette) -->Enter Help About --> it will give VS Code Version

GitHub Copilot Setup **

Pre-Requisite
1. Should have a valid -`github` credentials
2. Latest VSCode installed ( `Command Palette -> Help:About`)

Check
1. The signed-in user in VS Code
2. GitHub -> Profiles should showup your current plan
3. Done !

--> To check the User In VS Code: Profile icon left side bottom-->username(github)

Note : Setup in VS Code Editor : https://code.visualstudio.com/docs/setup/copilot


# 169 Playwright MCP Server Setup
** Playwright MCP Server Setup **
1. Create `.vscode/mcp.json` in the workspace
2. This config has two structure

...json
"servers": {} - Contains the list of MCP servers and their configurations
"inputs: []- Optional placeholders for sensitive information like API keys
..
3. Add the playwright MCP server config
4. Done!

Documennt Reference : [github.com/microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)

Copy below 👍
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest"
      ]
    }
  }
}

Refer the Other Configuration for MCP Server Settings: https://code.visualstudio.com/docs/agent-customization/mcp-servers


# 170 Playwright MCP Server in Action
How to Check Playwright MCP? -->Open Quick Access -->Show and Run Commands> OR CTRL+SHIFT+P
-->Enter >MCP -->It will give MCP Server

How to Start MCP Server? -->Click on Start in mcp.json
How to Start Chat? either Toggle Chat (Edit text box) or Toggle secondary side bar (CTRL+SHIFT+B)

# ** Playwright MCP Server - In Action **
1. Create a new spec file called `multi.window. spec.ts` under my
functional folder
2. And capture the flows as below:
- Navigate to the site: https://the-internet.herokuapp.com/
- Click on "Multiple Windows" link
- Navigate to the newly opened window and assert the tile
- Click the link on that new window
- Navigate to the next window that is opened
- Assert the header text
- Come back to the parent window
3. Add a new key in `package. json` file
4. And run the spec in `headed` Mode

Note: Copy the above Line from 1 to 4 and Paste in the Chat and Click on Hit or Enter
-->It will generate the code


# 171 Git Hub Copilot Mode
How many Chat Modes in VS Code?
1. Inline Mode
2. Ask Mode
3. Edit Mode
4. Agent Mode

# 172 Practical Demo Playwright MCP Copilot Modes
Completed

# 173: Devops and CI Integration

# 174: Overview of YML/YAML File
Install Extension: Git Hub Actions and YAML JSON

Note: Collpase -->CTRL+K and 0
To Expand-->CTRL+K and J

Convert YAMS to JSON? CTRL+A and CTRL+SHIFT+P -> USE the Extnsion YAMS+JSON

# 175: Git HUB Actions

** GitHub Actions **
1. Format this file `Alt + Shift + F / Option + Shift + F`
2. Update the Actions checkout verion to `v5`- as per the pw doco
3. Change the target `push` branch name
4. Add env keys in `GitHub Secrets` (Note: Go to GIT HUB & Repository -->Settings -->Security &       Quality -->Scret and Varaibles-->Click on Actions-->click on Repository Secret-->Add RUNNER in New Scret(Not from .env we will find Runner-)-->enter CI in Secret-->Click Secret)
5. Update the keys in `playwright. yml` file (How to Formate: CTRL+A and CTRL+SHIFT+F)

```yml
env:
RUNNER: ${{ secrets.RUNNER }}
TEST_USER_NAME: ${{ secrets. TEST_USER_NAME }}
TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}
```
6. Update the targets' test key (e.g.`npm run test:make-apt`)
7. Run and confirm the test
8. View the basic HTML Report
9. Done !

# ** Tips :**
1. Understand the `CI` setting in the config file

** Reference :**
- [Github Action] (https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows)

# 176 Git Hub Actions in Allure Reporter
For Allure Report Open-->Download Allure Results(Note: Not Allure report and Zip file to extract) to local download folder: URL Tab enter CMD and Enter Allure Serve -->
  it will open allure report (Ex: C:\Users\hadim\Downloads> allure serve)

# 177 Jenkins installation on windows
To download New Java Version? -->https://adoptium.net/ -->Market Place-->Select the Required Java version

# 179 Jenkins Setup A Pipleline
Open URL : http://localhost:8080/ and Username: Admin and Pass:K..*1234
# --To Create Piple line? New Item---> Pipeline -->Piple line : select Defination from "Pipleline Script from SCM"
 -->SCM> as "GIT" -->Add the Repository URL: https://github.com/hadimaniravi2023/playwright-e2e-tests.git from Git HUH
 Note: No need to provide credentials -->Branch Specifier (blank for 'any')? as "*/main" (from "*/master" )
And Script Path : JenkinsFile -->Click on Save

# ** Install the following
# ** Jenkins Pipeline Setup **
1.Setup a pipeline with the following settings
  1. Set up the git URL
2. Add ** plugins **
   1. node.js
  2. Allure
3. Setup ** tools **
  1. Node.js (pickup the LTS version)
  2. Allure Commandline
4. Run the pipeline
5. Done!

Note: Go to Jenkins-->Manage Jenkins -->Plugins-->Click on Available Plugin
Install Node.js and Allure

After Plugins are installed Again Go to Jenkins-->Manage Jenkins -->Tools -->will confirm NodeJS installations and Allure Commandline installations

# 1. NodeJS Installation --Setup --> Node Name: node26 and Version : node261.13.11
# 2. Allure Installation : Allure Commandline installations -->Name: Allure --> Version : 2.43.0

180. Jenkins - Running The Pipeline

** Jenkins Pipeline Run **
1. Jekins file Creation
2. Set up credentials
3. Run the file pipeline
4. Know the workspace
5. Know the stages
6. Allure Reporter
7. Done!

Note: In Jenkins File in VSCode ---> Getthe tools from Jenkins (http://localhost:8080/manage/configureTools/ OR Jenkins login-->Manage Jenkins-->Tools--Get the Name of Node and Allure installation and copy and Paste in Jenkins file in VS Code)

# Jenkins Credentials ? --> Manage Jenkins-->Security-->Credentials -->Global And Add the Credentails from Env.Config file and Jenkins file

Note: Push the code to Git Hub then only Able to Run Playwright e2e

# Note:  Missing "Pipeline Overview" and "Restart from Stage"
• Why "Pipeline Overview" is missing: This comes from a separate plugin called Pipeline Graph View.
	• Fix: Go to Manage Jenkins → Plugins → Available plugins, search for Pipeline Graph View, and install it.

# 181. Playwright Test Agents - Overview ---Completed

# 182. Playwright Test Agents - Installation

### 1.1.1. Playwright Test Agents - Installation

** Pre-Check **
1. VS Code version (> `1.105.0`) -> Update if required
2. Check playwright version - good to have it latest|

1. Note: How to Update the VS Code from VS Code editor? --?Click on Settings
  left side bottom-->Check for Update

# *** sh
npx playwright --version    # Returns current version
npm view playwright version  # Returns latest version
..

3. Update playwright (recommended)

" ** sh
npm install -D @playwright/test@latest
npx playwright install

# ** Installation Steps **
1. Run `npx playwright init-agents --loop=vscode`
2. Check the generated files
3. Done !

### 1.1.2. Ref:
- [Updating Playwright] (https://playwright.dev/docs/intro#updating-playwright)
- [Playwright Agents] (https://playwright.dev/docs/test-agents)
- [Agents md] (https://github.com/openai/agents.md?tab=readme-ov-file)

# 183. Planner Agent - Demo - Done

# 184. Generator & Healer Agent - Demo

In my Below CURA File Not generated : So for Me file name: test.plan.md

--
CURA Healthcare Service - Login Functionality Test Plan(As per Video)

How to check avaiable Run? npm run --> it will give avaialble key to run








