const { test, expect } = require('@playwright/test');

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