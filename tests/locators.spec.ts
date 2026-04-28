import { test, expect } from '@playwright/test'

test.describe('Locator Practice', () => {
    test('practice all locator types', async ({ page }) => {
        await page.goto('https://practicetestautomation.com/practice-test-login/')

        //getByLabel
        await page.getByLabel('username').fill('student')
        await page.getByLabel('Password').fill('Password123')

        //getByRole - Button
        await page.getByRole('button', { name :  'Submit'}).click()

        //getByText - verify success
        await expect(page.getByText('Congratulations student')).toBeVisible()

        //getByRole - link
        await page.getByRole('link', { name : 'Log out' }).click()

        //back on login page
        await expect(page). toHaveURL(/practice-test-login/)
    })

    test('verify error message with wrong credentials', async ({ page }) => {
        await page.goto('https://practicetestautomation.com/practice-test-login/')

        // Fill with incorrect credentials
        await page.getByLabel('Username').fill('incorrectUser')
        await page.getByLabel('Password').fill('Password123')

        // Submit the form
        await page.getByRole('button', { name: 'Submit' }).click()

        // Verify error message        
        const errorMessage = page.locator('#error')
        await expect(errorMessage).toBeVisible()
        await expect(errorMessage).toContainText('Your username is invalid!')
    })
})
