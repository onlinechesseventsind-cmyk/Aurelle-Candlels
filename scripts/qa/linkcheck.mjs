// Crawls internal links from the key pages and verifies none land on the 404 page.
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://127.0.0.1:5173';
const seeds = [
  '/',
  '/shop',
  '/collections',
  '/product/vanilla-dreams-candle',
  '/product/the-aurelle-gift-box',
  '/our-story',
  '/journal',
  '/journal/the-art-of-the-evening-ritual',
  '/wishlist',
  '/account',
  '/contact',
  '/info/faqs',
  '/info/shipping-policy',
  '/info/returns-refunds',
  '/info/privacy-policy',
  '/info/terms-conditions',
];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => {
  try {
    sessionStorage.setItem('aurelle-loader-seen', '1');
  } catch {}
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

const links = new Set();
for (const seed of seeds) {
  await page.goto(base + seed, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const found = await page.evaluate(() =>
    [...document.querySelectorAll('a[href]')]
      .map((a) => a.getAttribute('href'))
      .filter((h) => h && h.startsWith('/') && !h.startsWith('//')),
  );
  for (const href of found) links.add(href.split('#')[0]);
}

let failures = 0;
for (const href of [...links].sort()) {
  if (!href) continue;
  await page.goto(base + href, { waitUntil: 'networkidle' });
  await page.waitForTimeout(350);
  const text = await page.locator('body').innerText();
  if (/Error 404|burned out/i.test(text)) {
    console.log('404 →', href);
    failures++;
  }
}
console.log(`Checked ${links.size} unique internal links from ${seeds.length} pages — 404s: ${failures}`);
if (errors.length) console.log('Page errors:', [...new Set(errors)].join(' | '));
await browser.close();
process.exitCode = failures ? 1 : 0;
