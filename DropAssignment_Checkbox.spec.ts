import { test, expect } from "@playwright/test";

test("Select Dropdown Assignment", async ({ page }) => {
  // 1. Navigate to the Select page
  await page.goto("https://leafground.com/select.xhtml");

  // 2. Select UI Automation Tool
  const toolSelect = page.locator("select").first();
  await toolSelect.selectOption({ label: "Playwright" });

  // 3. Get count and print all values
  const tools = await toolSelect.locator("option").allTextContents();

  console.log("Total Tools Count:", tools.length);
  console.log("All Tools:", tools);

  // 4. Choose Preferred Country
  await page.getByRole("combobox").nth(1).click();
  await page.getByRole("option", { name: "India", exact: true }).click();

  // 5. Verify Cities are loaded
  await page.getByRole("combobox").nth(2).click();

  const cities = await page.getByRole("option").allTextContents();

  console.log("Available Cities:", cities);
  expect(cities.length).toBeGreaterThan(0);

  await page.keyboard.press("Escape");

  // 6. Choose three courses
const coursePicker = page.getByRole("application");
const showOptions = coursePicker.getByRole("button", {
  name: "Show Options",
});
const courseList = page.getByRole("listbox");

for (const course of ["AWS", "Appium", "Selenium WebDriver"]) {
  await showOptions.click();

  const choice = courseList.getByRole("option", {
    name: course,
    exact: true,
  });

  await expect(choice).toBeVisible();
  await choice.click();
}
  // 7. Choose Language
  await page.getByRole("combobox").nth(3).click();

  const languages = await page.getByRole("option").allTextContents();
  console.log("All Languages:", languages);

  await page.getByRole("option", { name: "English", exact: true }).click();

  // 8. Select Two
  await page.getByRole("combobox").nth(4).click();
  await page.getByRole("option", { name: "Two", exact: true }).click();
});