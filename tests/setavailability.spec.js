import { test } from '@playwright/test';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('LoginTest_2025-07-24', async ({ page, context }) => {
  
    // Navigate to the application URL
    await page.goto('https://stage_aithinkitive.uat.provider.ecarehealth.com/');

    // Take screenshot of login page
    await page.screenshot({ path: 'login_page.png', fullPage: true });

    // Fill username field
    await page.fill('input[name="username"]', 'rose.gomez@jourrapide.com');

    // Fill password field
    await page.fill('input[type="password"]', 'Pass@123');

    // Click login button
    await page.click('button:has-text("Let\'s get Started")');

    // Take screenshot after login
    await page.screenshot({ path: 'after_login.png', fullPage: true });

    // Optional: Add assertion to verify successful login
    await expect(page).toHaveURL(/\/app\/provider\/scheduling\/appointment/);
});
await page.getByRole('banner').getByTestId('ExpandMoreIcon').click();
  await page.getByText('New Appointment').click();

  // Fill appointment details
  await page.getByRole('combobox', { name: 'Patient Name *' }).click();
  await page.getByRole('option', { name: 'Shubh Singu 3 Feb' }).click();
  await page.getByRole('combobox', { name: 'Appointment Type *' }).click();
  await page.getByRole('option', { name: 'New Patient Visit' }).click();
  await page.getByRole('textbox', { name: 'Reason For Visit *' }).click();
  await page.getByRole('textbox', { name: 'Reason For Visit *' }).fill('Fever');
  await page.locator('form').filter({ hasText: 'Timezone *Timezone *' }).getByLabel('Open').click();
  await page.getByRole('option', { name: 'Alaska Standard Time (GMT -09' }).click();
  await page.getByRole('button', { name: 'Telehealth' }).click();

  // Select provider and schedule appointment
  await page.getByRole('combobox', { name: 'Provider *' }).click();
  await page.getByRole('option', { name: 'Danny Defy' }).click();
  await page.getByRole('button', { name: 'View availability' }).click({
    button: 'right'
  });
  await page.getByRole('button', { name: 'View availability' }).click();
  await page.getByRole('gridcell', { name: '24' }).click();
  await page.getByRole('button', { name: '06:15 AM - 06:45 AM' }).click();
  await page.getByRole('button', { name: 'Save And Close' }).click();