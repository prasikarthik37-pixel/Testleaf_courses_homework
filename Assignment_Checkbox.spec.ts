
import { test, expect } from "@playwright/test";

test("Checkbox Assignment", async ({ page }) => {

    // 1. Navigate to Checkbox page
    await page.goto("https://leafground.com/checkbox.xhtml");

    await page.waitForTimeout(3000);

    // 2. Click Basic Checkbox
    await page.getByText("Basic", { exact: true }).click();

    // 3. Click Notification Checkbox
    await page.getByText("Ajax", { exact: true }).click();

    // 4. Verify Notification Message
    await expect(page.locator(".ui-growl-message"))
        .toBeVisible();

    // 5. Click Favorite Language
    await page.getByText("Java", { exact: true }).click();

    // 6. Click Tri-State Checkbox
    await page.locator(".ui-chkbox-box").nth(5).click();

    // 7. Verify Tri-State Checkbox
    await expect(page.locator(".ui-chkbox-box").nth(5))
        .toBeVisible();

    // 8. Click Toggle Switch
    await page.locator(".ui-toggleswitch").click();

    // 9. Verify Toggle Switch Message
    await expect(page.locator(".ui-growl-message"))
        .toBeVisible();

    // 10. Verify Disabled Checkbox
    await expect(
        page.locator(".ui-chkbox-box.ui-state-disabled")
    ).toBeVisible();

    // 11. Select Multiple Options
    await page.getByText("Python", { exact: true }).click();

    await page.getByText("C#", { exact: true }).click();

    // 12. Verify Selected Options
    await expect(page.getByText("Python", { exact: true }))
        .toBeVisible();

    await expect(page.getByText("C#", { exact: true }))
        .toBeVisible();

    await page.waitForTimeout(3000);

});