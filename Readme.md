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



