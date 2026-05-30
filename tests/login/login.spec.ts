import { test, expect } from "@playwright/test";
import { LoginPage } from "../../lib/pages/login/loginPage";

test.describe("Login Tests", () => {
    test.use( { storageState: ".auth/validUser.json" })
    test.beforeEach(async ({ page }) => {
        await page.goto("https://the-internet.herokuapp.com/login");
    });

    test("@smoke user can login", async ({ page }) => {
        const email = "tomsmith";
        const password = "SuperSecretPassword!";

        await page.goto("https://the-internet.herokuapp.com/login");

        await page.getByTestId('username').fill(email);
        await page.getByTestId('password').fill(password);
        await page.getByRole('button', { name: ' Login' }).click();
        await expect(page.getByRole('heading', { name: 'Secure Area', exact: true })).toBeVisible();
    });

    test("Verify Login method works", async ( { page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateTo();
        await loginPage.loginAs("tomsmith", "SuperSecretPassword!");
        await expect(page.getByRole('heading', { name: 'Secure Area', exact: true })).toBeVisible();
    })

    test("visual test", async ({ page }) => {
        await expect(page).toHaveScreenshot("login-page.png");
    }); 

    // test("verify auth login", async ({ page }) => {
    //     await expect(page.getByRole('heading', { name: 'Secure Area', exact: true })).toBeVisible();
    // });


    


})