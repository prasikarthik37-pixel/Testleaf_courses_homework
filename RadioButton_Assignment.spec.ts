import { test, expect } from "@playwright/test";

test("Radio Button Assignment", async ({ page }) => {
  await page.goto("https://leafground.com/radio.xhtml");

  // Verify the default radio in its section (Safari is checked by default)
  const defaultSection = page
    .getByRole("heading", { name: "Find the default select radio button" })
    .locator("..");
  const defaultRadio = defaultSection.getByRole("radio", { name: "Safari" });
  await expect(defaultRadio).toBeChecked();

  // Select Edge in the favorite-browser section
  const browserSection = page
  .getByRole("heading", { name: "Your most favorite browser" })
  .locator("..");

const edge = browserSection.getByRole("radio", { name: "Edge" });
await browserSection.getByText("Edge", { exact: true }).click();
await expect(edge).toBeChecked();
  // Select Chennai
 const citySection = page
  .getByRole("heading", { name: "UnSelectable" })
  .locator("..");

const city = citySection.getByRole("radio", { name: "Chennai" });
await citySection.getByText("Chennai", { exact: true }).click();
await expect(city).toBeChecked();

  // Select and verify the age group
  const ageSection = page
    .getByRole("heading", {
      name: "Select the age group (only if not selected)",
    })
    .locator("..");
  const ageGroup = ageSection.getByRole("radio", { name: "21-40 Years" });
  await ageGroup.check();
  await expect(ageGroup).toBeChecked();
});