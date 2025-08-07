const { test, expect } = require('@playwright/test');

test('PracticeEasily - Search and Edit User "Neelam Chavan"', async ({ page }) => {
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
  
  // Step 4: Click on search bar
  await page.click('input[placeholder*="Search User"]');
  
  // Step 5: Search for "Neelam Chavan"
  await page.fill('input[placeholder*="Search User"]', 'Neelam');
  await page.press('input[placeholder*="Search User"]', 'Enter');
  await page.waitForLoadState('networkidle');
  
  // Verify user is found
  //await expect(page.locator('text=Neelam')).toBeVisible();
  //await expect(page.locator('text=Chavan')).toBeVisible();
  
  // Step 6: For "Neelam Chavan" user click on kebab menu
  const userRow = page.locator('button[class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-mfslm7"]').click();//({ hasText: 'Neelam Chavan' });
  //await userRow.locator('button[aria-haspopup="true"]').click();
  console.log('clicked');
  // Step 7: Click on edit option
  await page.click('li:has-text("Edit")');
  await page.click('input[name="firstName"]');
  await page.fill('Pragg');
  
  // Enter Last Name  
  //await page.fill('input[name="lastName"]', 'Chavan');
  
  //await page.click('button:text("Save")');
  // Verify edit form is open
  //await expect(page.locator('input[name="firstName"]')).toBeVisible();
  
  // Step 8: Change first name to "Neelam1"
  //await page.fill('input[name="firstName"]', 'Neelam1');
  
  // Step 9: Click on save
  await page.click('button:has-text("Save")');
  await page. waitForTimeout(5000);
  await page.waitForLoadState('networkidle');
  
  // Step 10: Verify the first name is updated
  // Search for the updated user to verify the change
//   await page.fill('input[placeholder*="Search User"]', 'Neelam1');
//   await page.press('input[placeholder*="Search User"]', 'Enter');
//   await page.waitForLoadState('networkidle');
  
  // Expected Result: Verify "Neelam1" appears in the search results
//   await expect(page.locator('text=Neelam1')).toBeVisible();
//   await expect(page.locator('text=Chavan')).toBeVisible();
  
  // Additional verification: Check that the user row contains the updated name
  const updatedUserRow = page.locator('tr').filter({ hasText: 'Neelam1 Chavan' });
  await expect(updatedUserRow).toBeVisible();
  
  console.log('✅ Test Passed: First name successfully updated from "Neelam" to "Neelam1"');
  console.log('Expected Result Achieved: First name is updated');
});