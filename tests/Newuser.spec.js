const { test, expect } = require('@playwright/test');

test('PracticeEasily - Add New User', async ({ page }) => {
  // Step 1: Login to application
  await page.goto('https://qa.practiceeasily.com/auth/login');
  await page.fill('input[name="username"]', 'bhavna.adhav+13@thinkitive.com');
  await page.fill('input[name="password"]', 'Pass@123');
  await page.click('button[type="submit"]');
  await page.waitForLoadState('networkidle');
  
  // Verify login success
  await expect(page).toHaveURL(/admin/);
  
  // Step 2: Navigate to Settings menu from top menu bar
  await page.click('p.MuiTypography-root:has-text("Settings")');
  await page.waitForLoadState('networkidle');
  
  // Step 3: Go to Users tab
  await page.click(':text("Users")');
  await page.waitForLoadState('networkidle');
  
  // Step 4: Click on Add User button
  await page.click('button:has-text("Add User")');
  await page.waitForLoadState('networkidle');
  
  // Step 5: Fill user details
  // Enter First Name
  await page.fill('input[name="firstName"]', 'Neelam');
  
  // Enter Last Name  
  await page.fill('input[name="lastName"]', 'Chavan');
  
  // Select Role
  await page.click('#mui-component-select-role');
  await page.waitForTimeout(1000);
  await page.click('li:has-text("Front office Admin")');
  
  // Enter Email ID
  await page.fill('input[name="emailId"]', 'neelam@mailinator.com');
  
  // Enter Contact Number
  await page.fill('input[type="tel"]', '+1 9082226160');
  
  // Step 6: Click Save
  await page.press('body', 'Escape'); // Close any open dialogs
  await page.waitForTimeout(500);
  await page.click('button:has-text("Save")');
  await page.waitForLoadState('networkidle');
  
  // Expected Result: Verify user was added successfully
  await expect(page).toHaveURL(/user/);
  
  console.log('✅ Test Passed: New user added successfully');
  console.log('User Details:');
  console.log('- Name: Neelam Chavan');
  console.log('- Role: Front office Admin');
  console.log('- Email: neelam@mailinator.com');
  console.log('- Contact: +1 9082226160');
});