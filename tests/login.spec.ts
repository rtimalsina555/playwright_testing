import { test, expect } from '@playwright/test'

test.describe('Login Page Tests', () => {
   test.beforeEach(async ({ page }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/')
   }) 

   test('shouuld have correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Practice/)
   })

   test('should login successfully with valid credentials', async ({ page }) => {
    await page.locator('#username').fill('student')
    await page.locator('#password').fill('Password123')
    await page.locator('#submit').click()

    await expect(page.getByText('Congratulations student.')).toBeVisible()
    await expect(page).toHaveURL(/logged-in-successfully/)
   })

   test('should throw error with invalid credentials', async ({ page }) => {
    await page.locator('#username').fill('wronguser')
    await page.locator('#password').fill('wrongpass')
    await page.locator('#submit').click()

    await expect(page.locator('#error')).toBeVisible()
    await expect(page.locator('#error')).toHaveText('Your username is invalid!')
   })
})