import { test, expect } from "@playwright/test";


test.beforeAll("Before All hooks", () => {
  console.log(`>> Beforeall:File Scope... `); //should run just once per worker
});

test.beforeEach("BeforeEach", () => {
  console.log(`>>BeforeEach: File Scope .....`); //6x should run before all the tests in this file
});

test("Test Suite 1", () => {
  //befoeAll
  test.beforeAll("Before All hooks", () => {
    console.log(`>> Suite1:Before Describe scope ....`); // 1x it rune once
  });

  //beforeEach
  test.beforeEach("BeforeEach", () => {
    console.log(`>> Suite1:BeforeEach scope ....`); //3x
  });

  test.describe("Test one", async () => {
    console.log(`Test one running...`);
  });

  test.describe("Test two ", async () => {
    console.log(`Test Two running...`);
  });

  test.describe("Test Three", async () => {
    console.log(`Test Three running...`);
  });
});

test("Test Suite 2", () => {
  //befoeAll
  test.beforeAll("Before All hooks", () => {
    console.log(`>> Suite2:Before Describe scope ....`); // 1x it rune once
  });

  //beforeEach
  test.beforeEach("BeforeEach", () => {
    console.log(`>> Suite2:BeforeEach scope ....`); //3x
  });

  test.describe("Test Two one", async () => {
    console.log(`Test Two one running...`);
  });

  test.describe("Test two Tow ", async () => {
    console.log(`Test two Two running...`);
  });

  test.describe("Test Three three", async () => {
    console.log(`Test Three three running...`);
  });
});