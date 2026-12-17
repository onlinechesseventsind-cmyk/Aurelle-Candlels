// Captures viewport screenshots while scrolling a page, so scroll-triggered
// animations and lazy images are in their real settled state.
// Usage: node scripts/qa/scrollshots.mjs <route> <width> [outPrefix] [step] [maxShots]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const route = process.argv[2] || '/';
const width = Number(process.argv[3] || 1440);
const outPrefix = process.argv[4] || path.join(process.env.TEMP || '.', 'aurelle-qa', 'scroll', 'shot');
const step = Number(process.argv[5] || 880);
const maxShots = Number(process.argv[6] || 14);
const isMobile = width < 700;
const height = isMobile ? 844 : 900;

fs.mkdirSync(path.dirname(outPrefix), { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: isMobile, isMobile });
await context.addInitScript(() => {
  try {
    sessionStorage.setItem('aurelle-loader-seen', '1');
  } catch {}
});
const page = await context.newPage();
const errors = [];
page.on('pageerror', (err) => errors.push(err.message));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});

await page.goto((process.env.BASE || 'http://127.0.0.1:5173') + route, { waitUntil: 'networkidle', timeout: 45000 });
await page.waitForTimeout(1500);

const total = await page.evaluate(() => document.documentElement.scrollHeight);
const shots = Math.min(maxShots, Math.ceil(total / step));
console.log('height', total, 'shots', shots);

for (let i = 0; i < shots; i++) {
  const y = i * step;
  await page.evaluate((top) => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, top);
    root.style.scrollBehavior = prev;
  }, y);
  await page.waitForTimeout(1500);
  const file = `${outPrefix}-${String(i).padStart(2, '0')}.png`;
  await page.screenshot({ path: file });
  console.log('shot', i, 'y=', y, file);
}

if (errors.length) console.log('ERRORS:\n' + [...new Set(errors)].join('\n'));
await browser.close();
