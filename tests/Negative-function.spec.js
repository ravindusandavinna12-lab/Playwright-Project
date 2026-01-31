import { test, expect } from "@playwright/test";

test("Joined words reduce accuracy", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mamapaasalyanavaa");
  const outputText = page.getByText("මම පාසල් යනවා");

  await expect(outputText).toBeVisible();
});

test("Short phrase with abbreviations", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama padm yanna ynva");
  const outputText = page.getByText("මම පාඩම් කරන්න යනවා");

  await expect(outputText).toBeVisible();
});

test("Informal phrase not recognized", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("weda machan");
  const outputText = page.getByText("වැඩ මචන්");

  await expect(outputText).toBeVisible();
});

test("HTML tags interfere with conversion", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama <p>sill gannawa</p>");
  const outputText = page.getByText("මම සල්ලි ගන්නවා");

  await expect(outputText).toBeVisible();
});

test("Random gibberish input", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("asdfghjkl");
  const outputText = page.getByText("no output");

  await expect(outputText).toBeVisible();
});

test("Date-specific sentence not recognized", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("asdfghjkl");
  const outputText = page.getByText("no output");

  await expect(outputText).toBeVisible();
});

test("Sentence with special characters and malformed time", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("meeting eka @@@ 10::30??? pm??");
  const outputText = page.getByText("meeting එක 10:30 PM");

  await expect(outputText).toBeVisible();
});

test("Short informal phrase not recognized", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("ada partyk damud");
  const outputText = page.getByText("අද පාර්ටියක් දමුද");

  await expect(outputText).toBeVisible();
});

test("Short question with typos and joined words", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("oya enwd math ekk gamank yanna?l");
  const outputText = page.getByText("ඔයා එනවද මාත් එක්ක ගමනක් යන්න?");

  await expect(outputText).toBeVisible();
});

test("Random joined characters", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("adadwsamokakda");
  const outputText = page.getByText("අද දවස මොකක්ද?");

  await expect(outputText).toBeVisible();
});
