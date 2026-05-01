import { test, expect } from '@playwright/test';
//import the class
import { LoginPage } from '../pages/login';

test('test', async ({ page }) => {

    const login = new LoginPage(page)
    await login.gotoLoginPage()
    await login.login('tomsmith', 'SuperSecretPassword!')
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');

    //   await page.getByRole('textbox', { name: 'Username' }).click();
    //   await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
    //   await page.getByRole('textbox', { name: 'Password' }).click();
    //   await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
    //   await page.getByRole('button', { name: ' Login' }).click();
});