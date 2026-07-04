import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Listen for console logs
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  
  await page.goto('http://localhost:3002', { waitUntil: 'networkidle' });
  
  // Authenticate
  await page.evaluate(() => {
    localStorage.setItem('agentforge_authenticated', 'true');
  });
  await page.reload({ waitUntil: 'networkidle' });

  // Wait for the textarea
  await page.waitForSelector('textarea');
  await page.type('textarea', 'build a simple test app');
  
  console.log('Clicking generate button...');
  // Find the button with text "Generate"
  await page.click('button:has-text("Generate")');
  
  // Wait for 3 seconds to let logs print
  await page.waitForTimeout(3002);

  await browser.close();
})();
