import { expect, test } from "@playwright/test";

test("Edit Lead in Leaftaps", async ({ page }) => {
 
    // Open Leaftaps
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.waitForTimeout(5000);

    // Enter Username
    await page.getByRole("textbox", { name: "Username" }).fill("Demosalesmanager");

    // Enter Password
    await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");

    // Click Login
    await page.getByRole("button", { name: "Login" }).click();

    await page.waitForTimeout(6000);

    // Click CRM/SFA
    await page.getByRole("link", { name: "CRM/SFA" }).click();

    // Click Leads
    await page.getByRole("link", { name: "Leads" }).click();

    // Click Find Leads
    await page.getByRole("link", { name: "Find Leads" }).click();

    await page.getByRole("textbox", { name: "First Name" }).fill("Sindhu");

    await page.waitForTimeout(3000);
    
});