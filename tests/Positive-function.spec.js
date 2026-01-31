import { test, expect } from "@playwright/test";

test("Convert short daily activity sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama paasal yanavaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම පාසල් යනවා");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert short negative request phrase", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("anee ehema karanna epaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("අනේ එහෙම කරන්න එපා");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert mixed-language future action sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama office gihin passee call ekak gannam");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම office ගිහින් පස්සේ call එකක් ගන්නම්");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert descriptive sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("hari lassana lassana gas thiyennee");
  await inputBox.press('Enter');
  const outputText = page.getByText("හරි ලස්සන ලස්සන ගස් තියෙන්නේ");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert polite request question", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("karuNaakaralaa mata dhenavadha?");
  await inputBox.press('Enter');
  const outputText = page.getByText("කරුණාකරලා මට දෙනවද?");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert short travel intention sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama Dubai yanna hithuvaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම Dubai යන්න හිතුවා");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert short app activity sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama APP eka Update kaLaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම APP එක update කළා");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert time-specific travel sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama 2:30 pm gamee yanavaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම 2:30 pm ගමේ යනවා");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert long complex sentence with multiple actions", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("traffic eka nisaa mata hospital yanna parakku vuNaa vageema lunch ekath aran yanna amathaka vuNaa ee nisaa badaginnee inna vuNaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("traffic එක නිසා මට hospital යන්න පරක්කු වුණා වගේම lunch එකත් අරන් යන්න අමතක වුණා ඒ නිසා බඩගින්නේ ඉන්න වුණා");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert short phrase", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("gedhara yanna");
  await inputBox.press('Enter');
  const outputText = page.getByText("ගෙදර යන්න");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert short banking action sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama bank ekata giyaa salli ganna");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම bank එකට ගියා සල්ලි ගන්න");

  await expect(outputText).toBeVisible({ timeout: 20000 });
});

test("Convert short descriptive phrase", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("hari lassanayi");
  await inputBox.press('Enter');
  const outputText = page.getByText("හරි ලස්සනයි");

  await expect(outputText).toBeVisible({ timeout: 10000 });
});

test("Convert short meeting action sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama meeting ekata join venna hadhanne");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම meeting එකට join වෙන්න හදන්නෙ");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert short technical meeting sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });

  await inputBox.fill("Zoom meeting ekak thiyennee.");
  await inputBox.press("Enter");

  const outputText = page.getByText("Zoom meeting එකක් තියෙන්නේ");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});


test("Convert short instruction sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("Email ekak WhatsApp karanna.");
  await inputBox.press('Enter');
  const outputText = page.getByText("Email එකක් WhatsApp කරන්න.");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert short financial sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("Rs.500 gaththaa");
  await inputBox.press('Enter');
  const outputText = page.getByText("Rs.500 ගත්තා");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert date-specific action sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("2030-05-21 mama enavaa.");
  await inputBox.press('Enter');
  const outputText = page.getByText("2030-05-21 මම එනවා");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert time-specific instruction", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("9.30 PM enna.");
  await inputBox.press('Enter');
  const outputText = page.getByText("9.30 PM එන්න.");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert short religious activity sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama panthi yanavaa.");
  await inputBox.press('Enter');
  const outputText = page.getByText("මම පන්ති යනවා.");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert short affirmation phrase", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("ov, eeka hari");
  await inputBox.press('Enter');
  const outputText = page.getByText("ඔව්, ඒක හරි");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert short exclamatory phrase", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("ela machan!");
  await inputBox.press('Enter');
  const outputText = page.getByText("එල මචන්!");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert short feeling expression", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mata nidhimathayi");
  await inputBox.press('Enter');
  const outputText = page.getByText("මට නිදිමතයි");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});

test("Convert an exclamatory informal phrase", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("ane hari lassanayi!");
  await inputBox.press('Enter');
  const outputText = page.getByText("අනෙ හරි ලස්සනයි!");

  await outputText.waitFor({ state: "visible", timeout: 20000 });
});
