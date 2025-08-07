const { test, expect } = require('@playwright/test');
test('PracticeEasily Login Test', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://qa.practiceeasily.com/auth/login');
  
  // Wait for page to load
  await page.waitForLoadState('networkidle');
  
  // Fill login credentials
  await page.fill('input[name="username"]', 'bhavna.adhav+13@thinkitive.com');
  await page.fill('input[name="password"]', 'Pass@123');
  
  // Click login button
  await page.click('button[type="submit"]');
  
  // Wait for navigation after login
  await page.waitForLoadState('networkidle');
  
  // Verify successful login - check URL contains 'admin'
  await expect(page).toHaveURL(/admin/);
  
  // Additional verification - check page title
  await expect(page).toHaveTitle('Bright Care');
  
  console.log('✅ Login successful! Current URL:', await page.url());
});