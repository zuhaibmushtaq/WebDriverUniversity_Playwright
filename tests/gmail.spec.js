import {test, expect} from '@playwright/test';

test ('launch gmail', async ({page}) => {

    await page.goto('https://webdriveruniversity.com/index.html');

    await expect(page).toHaveTitle('Automation & AI Testing Courses by Gianni Bruno | WebDriver University');
});

test ('Verify Master Programs', async ({page}) =>{

    await page.goto('https://webdriveruniversity.com/index.html');
    await page.getByText('Master Generative AI for Software Testing').click();

    await expect(page).toHaveURL(/master-generative-ai-for-software-testing-manual-to-auto/);

    await page.goBack();

    await page.getByText('API Testing with Postman').click();

    await expect (page).toHaveURL(/the-api-master-class-testing-in-detail-using-postman/);

    await page.goBack();
});


test ('Verify Contact Us Form Redirection', async ({page}) => {


  await page.goto('https://webdriveruniversity.com/index.html');

  // Wait for new tab to open
   const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("a[id='contact-us'] h1").click()
    ]);
  await newPage.waitForLoadState('domcontentloaded');

  await expect(newPage).toHaveURL(
    'https://webdriveruniversity.com/Contact-Us/contactus.html'
  );

});


test ('Verify Login Portal Redirection', async ({page}) => {


  await page.goto('https://webdriveruniversity.com/index.html');

  // Wait for new tab to open
   const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("a[id='login-portal'] h1").click()
    ]);
  await newPage.waitForLoadState('domcontentloaded');

  await expect(newPage).toHaveURL(
    'https://webdriveruniversity.com/Login-Portal/index.html'
  );

});

test ('Verify Contact Us Form Submission', async ({page}) => {

    await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html');
    await page.getByPlaceholder('First Name').fill('Zuhaib');
    await page.getByPlaceholder('Last Name').fill('Mushtaq');
    await page.getByPlaceholder('Email Address').fill('zuhaibmushtaq@gmail.com');
    await page.getByPlaceholder('Comments').fill('Hello, this is a test comment.');
    await page.getByText('SUBMIT').click();

    await expect(page.locator('h1')).toHaveText('Thank You for your Message!');
});