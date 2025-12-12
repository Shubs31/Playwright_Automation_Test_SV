const { test, expect } = require('@playwright/test');

test('Login Page Test', async ({ page }) => {

  // Step 1: Navigate to application URL
  await page.goto('https://main.d1y5vaokeavazy.amplifyapp.com/');

  // Step 2: Verify page title
  await expect(page).toHaveTitle('Create Next App');

  // Step 3: Locate elements 
  const emailInput = page.getByPlaceholder('Enter your Email');
  const passwordInput = page.getByPlaceholder('Enter your Password');
  const signInButton = page.getByRole('button', { name: 'Sign in' });

  // Step 4: Enter credentials
  await emailInput.fill('guy@example.com');
  await passwordInput.fill('Qwer1234.');

  // Step 5: Click "Sign in"
  await signInButton.click();

  // Step 6: Validate successful login (Adjust based on app behavior)
  await page.waitForTimeout(3000); // temporary wait

  // Example assertion (update once you know the correct dashboard text or URL)
  //await expect(page).not.toHaveURL('https://main.d1y5vaokeavazy.amplifyapp.com/');
});

test('Validation on Invalid Password', async ({ page }) => {

  // Step 1: Navigate to application URL
  await page.goto('https://main.d1y5vaokeavazy.amplifyapp.com/');

  // Step 3: Locate elements 
  const emailInput = page.getByPlaceholder('Enter your Email');
  const passwordInput = page.getByPlaceholder('Enter your Password');
  const signInButton = page.getByRole('button', { name: 'Sign in' });

  // Step 4: Enter credentials
  await emailInput.fill('guy@example.com');
  await passwordInput.fill('1234er');

  // Step 5: Click "Sign in"
  await signInButton.click();

  // Step 6: Validate successful login (Adjust based on app behavior)
  await page.waitForTimeout(3000); // temporary wait

  const errorMsg = page.locator('.amplify-alert__body');
  await expect(errorMsg).toHaveText('Incorrect username or password.');

});
