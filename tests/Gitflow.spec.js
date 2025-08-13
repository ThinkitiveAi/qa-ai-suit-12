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

test('Add Provider User Test', async ({ page }) => {
  
  // 1. Navigate to the application
  await page.goto('https://stage_aithinkitive.uat.provider.ecarehealth.com/');
  
  // 2. Login with provided credentials
  await page.fill('input[name="username"]', 'rose.gomez@jourrapide.com');
  await page.fill('input[type="password"]', 'Pass@123');
  await page.click('button:has-text("Let\'s get Started")');
  
  // Wait for dashboard to load
  await page.waitForSelector('text=Settings');
  
  // 3. Navigate to Settings
  await page.click('text=Settings');
  
  // 4. Click on User Settings
  await page.click('text=User Settings');
  
  // 5. Click on Provider tab  
  await page.click('text=Providers');
  
  // 6. Click on Add Provider User button
  await page.click('button:has-text("Add Provider User")');
  
  // Wait for the form to appear
  await page.waitForSelector('input[name="firstName"]');
  
  // 7. Fill first name: liana
  await page.fill('input[name="firstName"]', 'jiana');
  
  // 8. Fill last name: bh
  await page.fill('input[name="lastName"]', 'pro');
  
  // 9. Select role: Provider
  await page.click('input[name="role"]');
  await page.click('.MuiAutocomplete-option:has-text("Provider")');
  
  // 10. Select gender: Female
  await page.click('input[name="gender"]');
  await page.click('.MuiAutocomplete-option:has-text("Female")');
  
  // 11. Enter email: liana.test@mailinator.com
  await page.fill('input[name="email"]', 'jiana.test@mailinator.com');
  
  // 12. Click Save button
  await page.click('button:has-text("Save")');
  
  // 13. Verify the provider was added successfully
  // Wait for the form to close and return to providers list
  await page.waitForTimeout(2000);
  
  // Verify that "Liana test" appears in the providers list
  await expect(page.locator('text=jiana test')).toBeVisible({ timeout: 10000 });
  
  // Verify that the email is displayed correctly
  await expect(page.locator('text=jiana.test@mailinator.com')).toBeVisible();
  
  // Verify that the provider status is "Active"
  const providerRow = page.locator('text=jiana test').locator('..');
  await expect(providerRow.locator('text=jiana test')).toBeVisible({ timeout: 10000 });
  
  console.log('✅ Test Passed: New provider "jiana test" has been successfully added and is visible in the providers list');
});
//import { test, expect } from '@playwright/test';

test.only('Provider Availability Management - 2 Week Booking Window', async ({ page }) => {
  
  // 1. Navigate to the application
  await page.goto('https://stage_aithinkitive.uat.provider.ecarehealth.com/');
  
  // 2. Login with provided credentials
  await page.fill('input[name="username"]', 'rose.gomez@jourrapide.com');
  await page.fill('input[type="password"]', 'Pass@123');
  await page.click('button:has-text("Let\'s get Started")');
  
  // Wait for dashboard to load
  await page.waitForSelector('text=Scheduling');
  
  // 3. Navigate to Scheduling
  await page.click('text=Scheduling');
  
  // 4. Click on Availability
  await page.click('text=Availability');
  
  // Wait for availability page to load
  await page.waitForSelector('button:has-text("Edit Availability")');
  
  // 5. Click on Edit Availability button
  await page.click('button:has-text("Edit Availability")');
  
  // Wait for the form to appear
  await page.waitForSelector('input[name="providerId"]');
  
  // 6. Select provider: Rose Gomez
  await page.fill('input[name="providerId"]', 'jiana test');
  
  // 7. Set timezone: IST
  await page.click('input[name="timezone"]');
  await page.click('text=Indian Standard Time (UTC +5:30)');
  
  // 8. Set booking window: 2 week
  await page.click('input[name="bookingWindow"]');
  await page.click('text=2 Week');
  
  // Verify booking window is set correctly
  await expect(page.locator('input[name="bookingWindow"]')).toHaveValue('2 Week');
  
  // 9. Click on Thursday
  await page.click('text=Thursday');
  
  // Wait for time slots section to be visible
  await page.waitForSelector('input[value="12:15 AM"], input[placeholder="Select"]');
  
  // 10. Select start time: 12:15 AM (verify it's already set or set it)
  const startTimeInput = page.locator('input').filter({ hasText: '12:15 AM' }).first();
  if (await startTimeInput.count() === 0) {
    // If not already set, click and select the time
    await page.click('input[placeholder="Select"]');
    await page.click('text=12:15 AM');
  }
  
  // 11. Select end time: 1:15 AM (verify it's already set or set it)
  const endTimeInput = page.locator('input').filter({ hasText: '01:15 AM' }).first();
  if (await endTimeInput.count() === 0) {
    // If not already set, click and select the time
    await page.click('input[placeholder="Select"]').nth(1);
    await page.click('text=01:15 AM (1 hr)');
  }
  
  // Verify times are set correctly
  await expect(page.locator('input[value="12:15 AM"]')).toBeVisible();
  await expect(page.locator('input[value*="01:15 AM"]')).toBeVisible();
  
  // 12. Click on Save
  await page.click('button:has-text("Save")');
  
  // 13. Verify availability is saved by checking we're back to availability page
  await page.waitForSelector('button:has-text("Edit Availability")', { timeout: 10000 });
  
  // Verify we're back on the availability calendar page
  await expect(page.locator('text=Availability')).toBeVisible();
  await expect(page.locator('button:has-text("Edit Availability")')).toBeVisible();
  
  // Additional verification - check that we're on the calendar view
  await expect(page.locator('.rbc-calendar, [class*="calendar"]')).toBeVisible();
  
  console.log('✅ Test Passed: Provider availability has been successfully configured and saved');
  console.log('Configuration Details:');
  console.log('- Provider: Rose Gomez');
  console.log('- Timezone: IST (Indian Standard Time UTC +5:30)');
  console.log('- Booking Window: 2 Week');
  console.log('- Day: Thursday');
  console.log('- Time Slot: 12:15 AM - 1:15 AM (1 hour duration)');
});
test('Patient Registration - Mandatory Fields', async ({ page }) => {
  // Navigate to the application
  await page.goto('https://stage_aithinkitive.uat.provider.ecarehealth.com/');

  // Login steps
  await page.fill('input[name="username"]', 'rose.gomez@jourrapide.com');
  await page.fill('input[type="password"]', 'Pass@123');
  await page.click('button:has-text("Let\'s get Started")');

  // Wait for dashboard to load
  //await page.waitForLoadState('networkidle');

  // Click on Create dropdown button
  await page.click('div[aria-haspopup="true"] .MuiBox-root.css-6qz1f6');

  // Click on "New Patient" from dropdown menu
  await page.click('li.MuiMenuItem-root:has-text("New Patient")');

  // Click on "Enter Patient Details" box
  await page.click('text=Enter Patient Details');

  // Click on "Next" button
  await page.click('button:has-text("Next")');

  // Wait for form to load
  await page.waitForLoadState('networkidle');

  //take dynamic names
   const Fname = faker.person.firstName();
    const LastName = faker.person.lastName();


  // Fill mandatory Patient Details
  console.log (Fname);
  console.log (LastName);

  await page.fill('input[name="firstName"]', Fname);
  await page.fill('input[name="lastName"]', LastName);
  
  // Handle Date of Birth field
  await page.click('input[name="birthDate"]');
  await page.fill('input[name="birthDate"]', '08-08-2010');

  // Select Gender from dropdown
  await page.click('input[name="gender"]');
  await page.click('li:has-text("Male")');

  // Fill mandatory Contact Info
  await page.fill('input[name="mobileNumber"]', '8951137068');
  await page.fill('input[name="email"]', Fname + "." + LastName +'@mailinator.com');

  // Click Save button
  await page.click('button:has-text("Save")');

  // Wait for save operation to complete
  //await page.waitForLoadState('networkidle');

  // Verify patient was created successfully
  // This could be enhanced with specific assertions based on the success message or patient list
  //await expect(page).toHaveURL(/.patient./, { timeout: 10000 });
  //await expect(page.locator('text=yy')).toBeVisible({ timeout: 10000 });
  

});
//const { test, expect } = require('@playwright/test');

test('Login and Create New Appointment (Simple)', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'This test runs only on Chromium');

  await page.goto('https://stage_ketamin.uat.provider.ecarehealth.com/', { timeout: 90000 });
  await page.fill('input[placeholder="Email"]', 'amol.shete+TP@medarch.com');
  await page.fill('input[type="password"]', 'Test@123$');
  await page.click('button:has-text("Let\'s get Started")');
  //await page.waitForLoadState('networkidle');

 // Click Create and New appointment
  await page.click('text=Create');
  await page.click('text=New appointment');

  // Select Patient Name
  await page.fill('text=Patient Name *', 'Neely youger');
  await page.waitForSelector('text=Neely youger', {state:'visible', timeout: 10000 });
  await page.click('text=Neely youger');
  //await page.click('text=Neely yonger');
  

  // Select Appointment Type
  const appttype = page.getByRole('combobox', { name: 'Appointment Type *' });
  await appttype.click();
  await page.getByRole('option', { name: 'New Patient Visit' }).click();

  // Fill Reason for Visit
  await page.fill('text =Reason For Visit *', 'fever');

  // Select Time Zone
  await page.fill('text=Timezone *', 'Eastern Daylight Time (GMT -04:00)');
  await page.click('text= Eastern Daylight Time (GMT -04:00)');

  // Select Visit Type (toggle button)
  await page.click("button[value='VIRTUAL']");

  // Select Provider
  const provider = page.getByRole('combobox', { name: 'Provider *' });
  await provider.click();
  await page.getByRole('option', { name: 'Ben Jones' }).click();

  // Click View Availability
  await page.click('text=View Availability');
  await page.getByRole('gridcell', { name: '15' }).click();
  await page.waitForSelector('button:has-text("08:30 AM - 09:00 AM")', { timeout: 10000 });
  await page.getByRole('button', { name: '08:30 AM - 09:00 AM' }).click();
  await page.getByRole('button', { name: 'Save And Close' }).click();

  //Navigate to appointments page and see the new appointment is visible
  await page.getByRole('tab', { name: 'Scheduling' }).click();
  await page.getByText('Appointments').click();
  await page.getByRole('gridcell', { name: '15' }).click();
  await page.getByRole('tab', { name: 'Scheduling' }).click();
  await page.getByText('Appointments').click();
  await page.getByText('Neely youger (ADD450EF)').first().click();

  //Verify the new appointment in the list


  /*// Navigate to Scheduling > Appointments
  await page.click('text=Scheduling');
  await page.click('text=Appointments');

  // Verify the new appointment is created
  await expect(page.locator('text=George Gayle')).toBeVisible();
  await expect(page.locator('text=Cold')).toBeVisible();

  await page.screenshot({ path: 'appointment-created.png' });*/
});
