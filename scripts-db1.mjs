import { chromium } from 'playwright';

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 1000 },
  userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
  locale: 'es-CO',
});
const page = await context.newPage();

await page.goto('https://direct-book.com/properties/hotellosvelerosdirect?locale=es&referrer=canvas&items[0][adults]=2&items[0][children]=0&items[0][infants]=0&currency=COP&checkInDate=2026-09-06&checkOutDate=2026-09-08&trackPage=yes', { waitUntil: 'networkidle', timeout: 30000 });

// Accept cookies
const acceptBtn = page.getByRole('button', { name: /Aceptar cookies/i }).first();
if (await acceptBtn.isVisible().catch(() => false)) { await acceptBtn.click(); await page.waitForTimeout(800); }

await page.screenshot({ path: '/tmp/directbook-audit/01-search-results.png', fullPage: true });

// Catalog all nav links
const navLinks = await page.evaluate(() => [...document.querySelectorAll('nav a, header a')].map(a => ({ text: a.textContent.trim(), href: a.href })));
console.log('NAV LINKS:', JSON.stringify(navLinks, null, 2));

// Catalog all buttons on the page
const buttons = await page.evaluate(() => [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(Boolean));
console.log('BUTTONS:', JSON.stringify([...new Set(buttons)], null, 2));

await browser.close();
