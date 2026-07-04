import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Listen for console logs
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Wait for login or bypass if needed? The app checks localStorage
  await page.evaluate(() => {
    localStorage.setItem('agentforge_authenticated', 'true');
  });
  await page.reload({ waitUntil: 'networkidle0' });

  // Wait for the textarea and button
  await page.waitForSelector('textarea');
  await page.type('textarea', 'build a simple test app');
  
  // Wait for the Generate button
  // The button text is "Generate"
  const buttons = await page.$$('button');
  let generateBtn = null;
  for (const btn of buttons) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Generate')) {
      generateBtn = btn;
      break;
    }
  }
  
  if (generateBtn) {
    console.log('Clicking generate button...');
    await generateBtn.click();
    // wait for 2 seconds to see logs
    await new Promise(r => setTimeout(r, 2000));
  } else {
    console.log('Generate button not found');
  }

  await browser.close();
})();
