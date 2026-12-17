// End-to-end smoke test of the key shopping flows (desktop + mobile).
// Usage: node scripts/qa/flows.mjs [baseUrl]
import { chromium } from 'playwright-core';
import path from 'node:path';

const baseUrl = process.argv[2] || 'http://127.0.0.1:5173';
const outDir = path.join(process.env.TEMP || '.', 'aurelle-qa', 'flows');

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
const problems = [];
const step = async (name, fn) => {
  try {
    await fn();
    results.push(`PASS  ${name}`);
  } catch (error) {
    const frame = String(error.stack || '')
      .split('\n')
      .find((line) => line.includes('flows.mjs'));
    results.push(`FAIL  ${name} — ${String(error.message).split('\n')[0]}${frame ? ` [${frame.trim()}]` : ''}`);
  }
};
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

/* ------------------------------ Desktop ------------------------------ */
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
page.on('console', (msg) => {
  if (msg.type() === 'error') problems.push(`[console] ${page.url()} — ${msg.text()}`);
});
page.on('pageerror', (err) => problems.push(`[pageerror] ${page.url()} — ${err.message}`));

await step('Loading screen shows once, then reveals home', async () => {
  await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });
  const seenFlagBefore = await page.evaluate(() => sessionStorage.getItem('aurelle-loader-seen'));
  assert(seenFlagBefore === null, 'loader flag should not be set before the loader completes');
  await page.waitForFunction(() => sessionStorage.getItem('aurelle-loader-seen') === '1', null, { timeout: 6000 });
  await page.waitForTimeout(900);
  const h1 = await page.locator('h1').first().innerText();
  assert(/Create Moments/i.test(h1), `unexpected hero heading: ${h1}`);
  const overflow = await page.evaluate(() => document.body.style.overflow);
  assert(overflow !== 'hidden', 'body scroll should be unlocked after loader');
});

await step('Collections dropdown opens on hover', async () => {
  await page.getByRole('button', { name: /Collections/i }).first().hover();
  await page.waitForTimeout(450);
  const visible = await page.getByRole('menuitem', { name: /Signature Scents/i }).first().isVisible().catch(() => false);
  const linkVisible = await page.locator('a[href="/shop?collection=signature"]:visible').count();
  assert(visible || linkVisible > 0, 'collections dropdown links not visible on hover');
  await page.mouse.move(20, 400);
});

await step('Search overlay searches and navigates to product', async () => {
  await page.getByRole('button', { name: 'Search products' }).click();
  await page.waitForTimeout(400);
  const input = page.getByRole('searchbox').or(page.locator('input[type="search"]:visible')).or(page.locator('input[placeholder*="Search"]:visible')).first();
  await input.fill('oud');
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(outDir, 'search-overlay.png') });
  const overlay = page.getByRole('dialog', { name: 'Search Aurelle' });
  const result = overlay.locator('a[href^="/product/"]').first();
  const count = await overlay.locator('a[href^="/product/"]').count();
  assert(count > 0, 'no search results shown for "oud"');
  const href = await result.getAttribute('href');
  await result.click();
  await page.waitForURL((url) => url.pathname.startsWith('/product/'), { timeout: 5000 });
  await page.waitForTimeout(700);
  assert(page.url().includes('oud'), `expected an oud product, got ${page.url()} (href ${href})`);
});

await step('Product page: variant + qty + add to bag opens cart drawer', async () => {
  await page.waitForTimeout(500);
  // Pick the largest variant if available
  const sizeButtons = page.locator('button:has-text("Grand")');
  if (await sizeButtons.count()) await sizeButtons.first().click();
  const qtyPlus = page.locator('button[aria-label*="Increase"], button[aria-label*="increase"]').first();
  if (await qtyPlus.count()) await qtyPlus.click();
  await page.screenshot({ path: path.join(outDir, 'product.png') });
  await page.locator('button:has-text("Add to Bag"):visible, button:has-text("Add to bag"):visible').first().click();
  await page.waitForTimeout(800);
  const drawer = page.getByRole('dialog', { name: 'Shopping bag' });
  await drawer.waitFor({ state: 'visible', timeout: 4000 });
  const drawerText = await drawer.innerText();
  assert(/Subtotal/i.test(drawerText), `cart drawer missing subtotal: ${drawerText.slice(0, 120)}`);
  await page.screenshot({ path: path.join(outDir, 'cart-drawer.png') });
  await drawer.getByRole('button', { name: 'Close shopping bag' }).click();
  await page.waitForTimeout(500);
});

await step('Cart persists across reload', async () => {
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('aurelle-shop-v1') || '{}'));
  assert(stored?.state?.cart?.length === 1, 'cart missing from localStorage after reload');
  assert(stored.state.cart[0].quantity >= 1, 'cart quantity invalid');
});

await step('Quick add from another product and cart drawer quantity controls', async () => {
  await page.goto(baseUrl + '/product/vanilla-dreams-candle', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.locator('button:has-text("Add to Bag"):visible, button:has-text("Add to bag"):visible').first().click();
  const drawer = page.getByRole('dialog', { name: 'Shopping bag' });
  await drawer.waitFor({ state: 'visible', timeout: 4000 });
  await page.waitForTimeout(500);
  const lineCount = await drawer.locator('ul > li').count();
  assert(lineCount >= 2, `expected 2 distinct lines in drawer, saw ${lineCount}`);
  // Increase quantity of the first line and confirm the badge updates.
  const beforeLabel = await page.locator('a[href="/wishlist"]').first().getAttribute('aria-label');
  assert(Boolean(beforeLabel), 'header sanity');
  const increase = drawer.getByRole('button', { name: 'Increase quantity' }).first();
  if (await increase.count()) {
    await increase.click();
    await page.waitForTimeout(500);
  }
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('aurelle-shop-v1') || '{}'));
  const totalQty = stored.state.cart.reduce((sum, line) => sum + line.quantity, 0);
  const bagLabel = await page.getByRole('button', { name: /Open shopping bag/ }).first().getAttribute('aria-label');
  assert(bagLabel.includes(`${totalQty} item`), `bag badge mismatch: "${bagLabel}" vs qty ${totalQty}`);
  await page.screenshot({ path: path.join(outDir, 'cart-drawer.png') });
});

await step('Checkout: validation, promo code, COD order, confirmation', async () => {
  const drawer = page.getByRole('dialog', { name: 'Shopping bag' });
  await drawer.locator('a[href="/checkout"]:visible, button:has-text("Checkout"):visible, button:has-text("Secure Checkout"):visible').first().click();
  await page.waitForURL((url) => url.pathname === '/checkout', { timeout: 5000 });
  await page.waitForTimeout(700);

  const checkoutSubmit = page.locator('form:has(#checkout-name) button[type="submit"]');
  // Submit empty to trigger validation
  await checkoutSubmit.scrollIntoViewIfNeeded();
  await checkoutSubmit.click();
  await page.waitForTimeout(500);
  const alertCount = await page.locator('[role="alert"]:visible').count();
  assert(alertCount > 0, 'expected validation messages on empty submit');

  await page.fill('#checkout-name', 'Ananya Mehta');
  await page.fill('#checkout-email', 'ananya@example.com');
  await page.fill('#checkout-phone', '9876543210');
  await page.fill('#checkout-address', '14 Rosewood Lane, Bandra West');
  await page.fill('#checkout-pincode', '400050');
  await page.fill('#checkout-city', 'Mumbai');
  const stateSelect = page.locator('#checkout-state');
  const tag = await stateSelect.evaluate((el) => el.tagName);
  if (tag === 'SELECT') await stateSelect.selectOption({ label: 'Maharashtra' }).catch(async () => stateSelect.selectOption('Maharashtra'));
  else await stateSelect.fill('Maharashtra');
  await page.fill('#checkout-giftnote', 'Wishing you a warm, glowing year ahead.');

  // Promo
  await page.fill('#checkout-promo', 'WARM10');
  await page.getByRole('button', { name: /^Apply$/i }).click();
  await page.waitForTimeout(600);
  const summaryText = await page.locator('aside[aria-label="Order summary"]').innerText();
  assert(/WARM10/.test(summaryText) && /Discount|Saved|−/.test(summaryText), `promo not applied: ${summaryText.slice(0, 200)}`);
  await page.screenshot({ path: path.join(outDir, 'checkout-filled.png'), fullPage: true });

  const razorpayDisabled = await page.locator('input[name="payment-method"][value="razorpay"]').isDisabled();
  assert(razorpayDisabled, 'Razorpay option should be disabled without env configuration');

  // Place COD order
  await checkoutSubmit.scrollIntoViewIfNeeded();
  await checkoutSubmit.click();
  await page.waitForURL((url) => url.pathname.startsWith('/order-confirmation/'), { timeout: 8000 });
  await page.waitForTimeout(1200);
  const body = await page.locator('main, body').first().innerText();
  assert(/Thank you, Ananya/i.test(body), 'confirmation heading missing');
  assert(/WARM10/.test(body), 'promo code missing from confirmation');
  assert(/Warm, glowing year|warm, glowing year/i.test(body), 'gift note missing from confirmation');
  await page.screenshot({ path: path.join(outDir, 'order-confirmation.png'), fullPage: false });
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('aurelle-shop-v1') || '{}'));
  assert(stored?.state?.orders?.length === 1, 'order not saved to store');
  assert(stored.state.cart.length === 0, 'cart should be cleared after order');
});

await step('Unknown order id shows friendly fallback', async () => {
  await page.goto(baseUrl + '/order-confirmation/AUR-NOPE00', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const text = await page.locator('body').innerText();
  assert(/couldn’t find|We couldn't find/i.test(text), 'fallback copy missing for unknown order');
});

await step('Account: sign in shows dashboard with order history', async () => {
  await page.goto(baseUrl + '/account', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  // Checkout auto-creates a local account from the order details, so the
  // dashboard may already be visible. Otherwise sign in explicitly.
  if (await page.locator('#account-email').count()) {
    await page.locator('#account-email').fill('ananya@example.com');
    await page.locator('button[type="submit"]:has-text("Sign In")').click();
    await page.waitForTimeout(900);
  }
  const text = await page.locator('body').innerText();
  assert(/Hello, Ananya/i.test(text), 'greeting missing after sign-in');
  assert(/Your Orders/i.test(text) && /AUR-/.test(text), 'orders not listed in account');
  await page.screenshot({ path: path.join(outDir, 'account-dashboard.png'), fullPage: false });
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('aurelle-shop-v1') || '{}'));
  assert(stored?.state?.user?.email === 'ananya@example.com', 'user not persisted');
});

await step('Wishlist toggle from shop grid, then wishlist page', async () => {
  await page.goto(baseUrl + '/shop', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const heart = page.getByRole('button', { name: /Add .* to wishlist/i }).first();
  const label = await heart.getAttribute('aria-label');
  const name = label.replace(/^Add /, '').replace(/ to wishlist$/, '');
  await heart.click();
  await page.waitForTimeout(700);
  const after = await page.getByRole('button', { name: new RegExp(`Remove ${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} from wishlist`, 'i') }).count();
  assert(after > 0, 'heart did not switch to wishlisted state');
  const headerWishlist = await page.locator('a[href="/wishlist"]').first().getAttribute('aria-label');
  assert(/Wishlist, [1-9]/.test(headerWishlist || ''), `wishlist badge not updated: ${headerWishlist}`);
  await page.goto(baseUrl + '/wishlist', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const text = await page.locator('body').innerText();
  assert(text.includes(name), `wishlist page missing ${name}`);
  await page.screenshot({ path: path.join(outDir, 'wishlist.png'), fullPage: false });
});

await step('Shop: search, sort, collection filter update URL', async () => {
  await page.goto(baseUrl + '/shop', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  const search = page.locator('input[aria-label="Search products"]:visible').first();
  await search.fill('vanilla');
  await page.waitForTimeout(1100);
  assert(page.url().includes('q=vanilla'), `search not reflected in URL: ${page.url()}`);
  let text = await page.locator('main, body').first().innerText();
  assert(/Vanilla Dreams/i.test(text), 'search results missing Vanilla Dreams');
  assert((await page.locator('article').count()) <= 16, 'card count sanity');
  const gallery = page.locator('div.grid article');
  const cards = await gallery.count();
  assert(cards >= 1 && cards <= 8, `expected a narrowed card set for "vanilla", got ${cards}`);
  await search.fill('');
  await page.waitForTimeout(1100);
  const sort = page.locator('#shop-sort');
  await sort.selectOption('price-asc');
  await page.waitForTimeout(900);
  assert(page.url().includes('sort=price-asc'), `sort not reflected in URL: ${page.url()}`);
  const prices = await page.evaluate(() =>
    [...document.querySelectorAll('div.grid article')].map((card) => {
      const match = card.innerText.match(/₹([\d,]+)/);
      return match ? Number(match[1].replace(/,/g, '')) : null;
    }),
  );
  const valid = prices.filter((p) => p !== null);
  const sorted = valid.every((p, i) => i === 0 || valid[i - 1] <= p);
  assert(valid.length >= 4 && sorted, `prices not ascending: ${valid.join(', ')}`);

  // Apply a collection from the desktop sidebar and confirm the URL reflects it.
  const sidebar = page.locator('aside[aria-label="Product filters"]');
  await sidebar.getByRole('button', { name: /Signature Scents/ }).click();
  await page.waitForTimeout(900);
  assert(page.url().includes('collection=signature'), `collection not in URL: ${page.url()}`);
  const filteredCount = await page.locator('div.grid article').count();
  assert(filteredCount >= 1 && filteredCount <= 4, `expected signature collection only, saw ${filteredCount}`);
  // Reset filters via the chip
  await page.locator('button:has-text("Signature Scents")').first().click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(outDir, 'shop-filtered.png'), fullPage: false });
});

await step('Newsletter validation + success', async () => {
  await page.goto(baseUrl + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const emailInput = page.locator('footer input[type="email"], input[placeholder*="email" i]').last();
  await emailInput.scrollIntoViewIfNeeded();
  await emailInput.fill('not-an-email');
  const form = emailInput.locator('xpath=ancestor::form');
  await form.locator('button[type="submit"]').click();
  await page.waitForTimeout(500);
  const errorText = await form.innerText();
  assert(/look quite right|valid email/i.test(errorText), `newsletter invalid email error missing: ${errorText.slice(0, 120)}`);
  await emailInput.fill('reader@example.com');
  await form.locator('button[type="submit"]').click();
  await page.waitForTimeout(700);
  const successText = await form.innerText();
  assert(/thank|welcome|subscribed|list/i.test(successText), `newsletter success message missing: ${successText.slice(0, 120)}`);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('aurelle-shop-v1') || '{}'));
  assert(stored?.state?.subscribers?.includes('reader@example.com'), 'subscriber not stored');
});

await step('Footer links resolve (no 404) for all routes', async () => {
  const hrefs = await page.evaluate(() =>
    [...new Set([...document.querySelectorAll('footer a[href^="/"]')].map((a) => a.getAttribute('href')))],
  );
  for (const href of hrefs) {
    await page.goto(baseUrl + href, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(350);
    const text = await page.locator('body').innerText();
    assert(!/Error 404|burned out/i.test(text) || href === '/none', `footer link ${href} hit 404`);
  }
});

if (process.env.DESKTOP_ONLY !== '1') {
  /* ------------------------------ Mobile ------------------------------ */
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
  });
  await mobile.addInitScript(() => {
    try {
      sessionStorage.setItem('aurelle-loader-seen', '1');
    } catch {}
  });
  const m = await mobile.newPage();
  m.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(`[console:mobile] ${m.url()} — ${msg.text()}`);
  });
  m.on('pageerror', (err) => problems.push(`[pageerror:mobile] ${m.url()} — ${err.message}`));

  await step('Mobile: menu opens, navigates, closes', async () => {
    await m.goto(baseUrl + '/', { waitUntil: 'networkidle' });
    await m.waitForTimeout(900);
    await m.getByRole('button', { name: 'Open menu' }).click();
    const menu = m.getByRole('dialog', { name: 'Site menu' });
    await menu.waitFor({ state: 'visible', timeout: 3000 });
    await m.waitForTimeout(500);
    await m.screenshot({ path: path.join(outDir, 'mobile-menu.png') });
    await menu.locator('a[href="/shop"]').first().click();
    await m.waitForURL((url) => url.pathname === '/shop', { timeout: 5000 });
    await m.waitForTimeout(700);
    const menuVisible = await menu.isVisible().catch(() => false);
    assert(!menuVisible, 'mobile menu should close after navigating');
  });

  await step('Mobile: shop filters drawer opens and applies collection', async () => {
    await m.getByRole('button', { name: /^Filters/ }).click();
    const dialog = m.getByRole('dialog', { name: 'Filter products' });
    await dialog.waitFor({ state: 'visible', timeout: 3000 });
    await m.waitForTimeout(600);
    await m.screenshot({ path: path.join(outDir, 'mobile-filters.png') });
    await dialog.getByRole('button', { name: /Signature Scents/i }).click();
    await m.waitForTimeout(800);
    assert(/collection=signature/.test(m.url()), `collection not reflected in URL: ${m.url()}`);
    await dialog.getByRole('button', { name: 'Close filters' }).click();
    await m.waitForTimeout(600);
    assert(!(await dialog.isVisible().catch(() => false)), 'filters drawer should close');
  });

  await step('Mobile: price slider on filters narrows results', async () => {
    await m.getByRole('button', { name: /^Filters/ }).click();
    const dialog = m.getByRole('dialog', { name: 'Filter products' });
    await dialog.waitFor({ state: 'visible', timeout: 3000 });
    await m.waitForTimeout(500);
    const slider = dialog.locator('input[type="range"]');
    await slider.evaluate((el) => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(el, '900');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await m.waitForTimeout(800);
    const summary = await m.locator('body').innerText();
    assert(/Under ₹900/.test(summary), 'price chip/filter summary not updated');
    await dialog.getByRole('button', { name: /Show \d+ Candle/ }).click();
    await m.waitForTimeout(600);
    await m.screenshot({ path: path.join(outDir, 'mobile-shop-filtered.png') });
  });

  await step('Mobile: product sticky add-to-bag and checkout link reachable', async () => {
    await m.goto(baseUrl + '/product/rose-serenity', { waitUntil: 'networkidle' });
    await m.waitForTimeout(900);
    const add = m.locator('button:has-text("Add to Bag"):visible').last();
    await add.click();
    const drawer = m.getByRole('dialog', { name: 'Shopping bag' });
    await drawer.waitFor({ state: 'visible', timeout: 4000 });
    await m.waitForTimeout(600);
    await m.screenshot({ path: path.join(outDir, 'mobile-cart.png') });
    const checkoutLink = drawer.locator('a[href="/checkout"]:visible, button:has-text("Checkout"):visible').first();
    await checkoutLink.click();
    await m.waitForURL((url) => url.pathname === '/checkout', { timeout: 5000 });
    await m.waitForTimeout(900);
    const overflow = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(overflow <= 1, `checkout page overflows horizontally by ${overflow}px on mobile`);
    await m.screenshot({ path: path.join(outDir, 'mobile-checkout.png'), fullPage: false });
  });

  await step('Mobile: contact form validation + success state', async () => {
    await m.goto(baseUrl + '/contact', { waitUntil: 'networkidle' });
    await m.waitForTimeout(900);
    const contactSubmit = m.locator('form:has(#contact-name) button[type="submit"]');
    await contactSubmit.scrollIntoViewIfNeeded();
    await contactSubmit.click();
    await m.waitForTimeout(500);
    assert((await m.locator('[role="alert"]:visible').count()) >= 3, 'contact validation errors missing');
    await m.fill('#contact-name', 'Rohan Kapoor');
    await m.fill('#contact-email', 'rohan@example.com');
    await m.selectOption('#contact-subject', { index: 1 });
    await m.fill('#contact-message', 'I would love a recommendation for a woody candle as a wedding gift.');
    await contactSubmit.click();
    await m.waitForTimeout(900);
    const text = await m.locator('body').innerText();
    assert(/Thank you, Rohan/i.test(text), 'contact success state missing');
    await m.screenshot({ path: path.join(outDir, 'mobile-contact-success.png') });
  });

  await step('Mobile: account create + sign out', async () => {
    await m.goto(baseUrl + '/account', { waitUntil: 'networkidle' });
    await m.waitForTimeout(900);
    await m.getByRole('tab', { name: 'Create Account' }).click();
    await m.waitForTimeout(500);
    await m.fill('#account-name', 'Rohan Kapoor');
    await m.fill('#account-email', 'rohan@example.com');
    await m.locator('button[type="submit"]:has-text("Create My Account")').click();
    await m.waitForTimeout(1000);
    let text = await m.locator('body').innerText();
    assert(/Hello, Rohan/i.test(text), 'account create greeting missing');
    await m.screenshot({ path: path.join(outDir, 'mobile-account.png') });
    await m.getByRole('button', { name: 'Sign Out' }).click();
    await m.waitForTimeout(900);
    text = await m.locator('body').innerText();
    assert(/Welcome/i.test(text) && !/Hello, Rohan/i.test(text), 'sign out did not return to auth view');
  });

  await mobile.close();
}

await desktop.close();
await browser.close();

console.log(results.join('\n'));
console.log('\n--- Problems ---');
console.log(problems.length ? [...new Set(problems)].join('\n') : 'none');
const failed = results.filter((line) => line.startsWith('FAIL'));
process.exitCode = failed.length ? 1 : 0;
