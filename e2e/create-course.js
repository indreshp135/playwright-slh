import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://course-assistant.slh.ucsd.edu/");
  await page.waitForTimeout(1000);

  await page.getByRole("button", { name: "Add Course" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("textbox", { name: "Course Name" }).fill("QA Testing Course");
  await page.waitForTimeout(1000);

  await page.getByRole("textbox", { name: "Course Catalog Number" }).fill("QA 111");
  await page.waitForTimeout(1000);

  await page.getByRole("textbox", { name: "Course Description" }).fill("This is a QA testing course");
  await page.waitForTimeout(1000);

  await page.getByRole("textbox", { name: "Course When Offered" }).press("ControlOrMeta+Shift+S");
  await page.waitForTimeout(1000);

  await page.getByRole("textbox", { name: "Course When Offered" }).fill("SPRING 2025");
  await page.waitForTimeout(1000);

  await page.getByRole("button", { name: "Submit" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("button", { name: "Add Question" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("combobox", { name: "Question Type" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("option", { name: "Coding Question" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("textbox", { name: "Insert name" }).fill("Sum of two numbers");
  await page.waitForTimeout(1000);

  await page.getByRole("textbox").nth(1).fill("Find the sum of two numbers in python");
  await page.waitForTimeout(1000);

  await page.getByRole("combobox").filter({ hasText: "Select a Bloom level" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("option", { name: "Understanding" }).click();
  await page.waitForTimeout(1000);

  await page.locator('body > div > div > div.body > div > div > div > div:nth-child(2) > div > div.uploaded-files.mt-2.flex.flex-col.gap-2.svelte-duammq > div:nth-child(1) > input').setInputFiles("question.py");
  await page.waitForTimeout(1000);

  await page.locator('body > div > div > div.body > div > div > div > div:nth-child(2) > div > div.uploaded-files.mt-2.flex.flex-col.gap-2.svelte-duammq > div:nth-child(2) > input').setInputFiles("answer.py");
  await page.waitForTimeout(1000);

  await page.getByRole("combobox", { name: "Review Status" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("option", { name: "Yes" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("button", { name: "Submit" }).click();
  await page.waitForTimeout(1000);

  await page.getByRole("button", { name: "Add Activity" }).click();
  await page.waitForTimeout(1000);
});
