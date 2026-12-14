import {test, expect} from '@playwright/test'

test('SauceDemo Page has the correct title', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
    await expect(page).toHaveTitle('Swag Labs')
})

test('Login button is visible', async ({ page }) =>{
    await page.goto('https://www.saucedemo.com/')
    const loginButton = page.getByRole('button', {name : "Login" })
    await expect(loginButton).toBeVisible()
})