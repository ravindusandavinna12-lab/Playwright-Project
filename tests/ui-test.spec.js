import { test, expect } from "@playwright/test";

test("Real-time Sinhala output for action sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama vaahanayak gaththaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම වාහනයක් ගත්තා");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});
