import { test as setup, expect } from "@playwright/test";

setup("Create tomsmith auth", async ({ page, context }) => {
    const email = "tomsmith";
    const password = "SuperSecretPassword!";
    const validCustomer = ".auth/validUser.json"

    await page.goto("https://the-internet.herokuapp.com/login");

    await page.getByTestId('username').fill(email);
    await page.getByTestId('password').fill(password);
    await page.getByRole('button', { name: ' Login' }).click();
    await expect(page.getByRole('heading', { name: 'Secure Area', exact: true })).toBeVisible();
    await context.storageState( { path: validCustomer})
})