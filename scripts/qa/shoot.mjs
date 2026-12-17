// QA helper: captures screenshots and checks for console errors / horizontal overflow.
// Usage: node scripts/qa/shoot.mjs [baseUrl] [outDir] [routesCsv] [widthsCsv]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const baseUrl = process.argv[2] || 'http://127.0.0.1:5173';
const outDir = process.argv[3] || path.join(process.env.TEMP || '.', 'aurelle-qa');
const routeFilter = process.argv[4] && process.argv[4] !== 'all' ? process.argv[4].split(',') : null;
const widths = (process.argv[5] || '1440,390').split(',').map(Number);
const fullPage = process.env.FULL === '1';

const routes = [
  ['home', '/'],
  ['shop', '/shop'],
  ['shop-signature', '/shop?collection=signature'],
  ['collections', '/collections'],
  ['product', '/product/vanilla-dreams-candle'],
  ['product-gift', '/product/the-aurelle-gift-box'],
  ['story', '/our-story'],
  ['journal', '/journal'],
  ['journal-post', '/journal/the-art-of-the-evening-ritual'],
  ['wishlist', '/wishlist'],
  ['checkout', '/checkout'],
  ['account', '/account'],
  ['contact', '/contact'],
  ['faqs', '/info/faqs'],
  ['shipping', '/info/shipping-policy'],
  ['not-found', '/does-not-exist'],
].filter(([name]) => !routeFilter || routeFilter.includes(name));

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const problems = [];

for (const width of widths) {
  const isMobile = width < 700;
  const context = await browser.newContext({
    viewport: { width, height: isMobile ? 844 : 900 },
    deviceScaleFactor: 1,
    hasTouch: isMobile,
    isMobile,
  });
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem('aurelle-loader-seen', '1');
    } catch {}
    localStorage.setItem('aurelle-shop-v1', JSON.stringify({
      state: {
        cart: [{ key: 'vanilla-dreams__classic', productId: 'vanilla-dreams', sizeId: 'classic', quantity: 1 }],
        wishlist: ['rose-serenity', 'midnight-oud'],
        orders: [],
        user: null,
        subscribers: [],
      },
      version: 1,
    }));
  });

  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(`[console:${width}] ${page.url()} — ${msg.text()}`);
  });
  page.on('pageerror', (err) => problems.push(`[pageerror:${width}] ${page.url()} — ${err.message}`));
  page.on('requestfailed', (req) => problems.push(`[requestfailed:${width}] ${req.url()} — ${req.failure()?.errorText}`));

  for (const [name, route] of routes) {
    await page.goto(baseUrl + route, { waitUntil: 'networkidle', timeout: 45000 }).catch((error) => {
      problems.push(`[goto:${width}] ${route} — ${error.message}`);
    });
    await page.waitForTimeout(900);

    // Scroll through the page to trigger lazy images and reveals, then return to top.
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      const max = Math.min(document.body.scrollHeight, 9000);
      for (let y = 0; y < max; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 90));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(700);

    // Force any remaining lazy images to load so full-page captures are accurate.
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        img.loading = 'eager';
      });
      await Promise.all(
        [...document.images].map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              }),
        ),
      );
    });
    await page.waitForTimeout(500);

    const metrics = await page.evaluate(() => {
      const broken = [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc || img.src);
      const doc = document.documentElement;
      const overflowing = [];
      if (doc.scrollWidth > window.innerWidth + 1) {
        const walker = document.querySelectorAll('body *');
        for (const el of walker) {
          const rect = el.getBoundingClientRect();
          if (rect.right > window.innerWidth + 2 && rect.width > 0) {
            const style = getComputedStyle(el);
            if (style.position === 'fixed') continue;
            overflowing.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} right=${Math.round(rect.right)}`);
          }
        }
      }
      return {
        scrollWidth: doc.scrollWidth,
        innerWidth: window.innerWidth,
        height: document.body.scrollHeight,
        overflowing: overflowing.slice(0, 6),
        broken: broken.slice(0, 5),
        title: document.title,
      };
    });

    if (metrics.broken.length > 0) {
      problems.push(`[broken-images:${width}] ${route} — ${metrics.broken.join(' | ')}`);
    }

    if (metrics.scrollWidth > metrics.innerWidth + 1) {
      problems.push(`[overflow:${width}] ${route} — scrollWidth ${metrics.scrollWidth} > ${metrics.innerWidth}; ${metrics.overflowing.join(' | ')}`);
    }

    const file = path.join(outDir, `${name}-${width}.png`);
    await page.screenshot({ path: file, fullPage });
    console.log(`${route} @${width}: title="${metrics.title}" height=${metrics.height} overflow=${metrics.scrollWidth - metrics.innerWidth}`);
  }

  await context.close();
}

await browser.close();

console.log('\n--- Problems ---');
console.log(problems.length ? [...new Set(problems)].join('\n') : 'none');
