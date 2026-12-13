import { test, expect } from "@playwright/test";

test.beforeAll("Before All hooks", () => {
  console.log(`>> Beforeall:File Scope... `); // runs once per worker
});

test.beforeEach("BeforeEach", () => {
  console.log(`>>BeforeEach: File Scope .....`); // runs 6x (before all tests in this file)
});

test.describe("Test Suite 1", () => {
  // beforeAll
  test.beforeAll("Before All hooks", () => {
    console.log(`>> Suite1:Before Describe scope ....`); // runs 1x
  });

  // beforeEach
  test.beforeEach("BeforeEach", () => {
    console.log(`>> Suite1:BeforeEach scope ....`); // runs 3x
  });

  test("Test one", async () => {
    console.log(`Test one running...`);
  });

  test("Test two", async () => {
    console.log(`Test Two running...`);
  });

  test("Test Three", async () => {
    console.log(`Test Three running...`);
  });
});

test.describe("Test Suite 2", () => {
  // beforeAll
  test.beforeAll("Before All hooks", () => {
    console.log(`>> Suite2:Before Describe scope ....`); // runs 1x
  });

  // beforeEach
  test.beforeEach("BeforeEach", () => {
    console.log(`>> Suite2:BeforeEach scope ....`); // runs 3x
  });

  test("Test Two one", async () => {
    console.log(`Test Two one running...`);
  });

  test("Test two Tow", async () => {
    console.log(`Test two Two running...`);
  });

  test("Test Three three", async () => {
    console.log(`Test Three three running...`);
  });
});