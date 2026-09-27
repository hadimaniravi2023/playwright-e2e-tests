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