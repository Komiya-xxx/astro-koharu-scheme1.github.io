import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium, devices, expect } from '@playwright/test';

const origin = (process.env.RESEARCH_TEST_ORIGIN || 'http://127.0.0.1:4321').replace(/\/$/, '');
const canonicalOrigin = (process.env.RESEARCH_TEST_CANONICAL || 'https://lab.yunforensic.top').replace(/\/$/, '');
const screenshots = process.env.RESEARCH_SCREENSHOT_DIR;

const memberSlugs = [
  'libing-yun',
  'qikai-wang',
  'yuhang-wu',
  'zeyang-zhang',
  'dianyi-zhou',
  'xiangwang-he',
  'xinyu-huang',
  'linfeng-li',
  'juntao-li',
  'yuntao-sun',
];
const paperSlugs = ['fmicb2026', 'gb2025', 'ijms2025', 'jgg2024', 'fsi2024', 'fcvm2022', 'cmj2022', 'fsir2021', 'jflm2021'];

async function capture(page, name) {
  if (!screenshots) return;
  await mkdir(screenshots, { recursive: true });
  await page.screenshot({ path: path.join(screenshots, `${name}.png`), animations: 'disabled', fullPage: true });
}

function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    reducedMotion: 'reduce',
    colorScheme: 'light',
  });
  const page = await desktop.newPage();
  const desktopErrors = watchErrors(page);
  const request = desktop.request;

  for (const route of [
    '/',
    '/about/',
    '/post/',
    '/people/',
    '/event/',
    '/publication/',
    ...memberSlugs.map((slug) => `/author/${slug}/`),
    ...paperSlugs.map((slug) => `/publication/journal/${slug}/`),
  ]) {
    const response = await request.get(`${origin}${route}`);
    expect(response.status(), route).toBe(200);
    const html = await response.text();
    expect(html).toContain('lang="en"');
    expect(html).toContain(`${canonicalOrigin}${route}`);
    expect(html).not.toMatch(/https:\/\/(?:koharu|blog)\.cosine\.ren|stats\.example\.com|doi\.org\/https:/);
  }

  for (const route of ['/post/getting-started/', '/posts/', '/friends/', '/music/', '/bangumi/', '/author/guanglin-he/']) {
    expect((await request.get(`${origin}${route}`)).status(), route).toBe(404);
  }

  await page.goto(`${origin}/`);
  await expect(page.getByRole('heading', { name: 'YunForensic Research Group' })).toBeVisible();
  await expect(page.locator('.research-records li')).toHaveCount(5);
  await expect(page.locator('.research-hero-image')).toHaveJSProperty('complete', true);
  expect(await page.locator('.research-hero-image').evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  await capture(page, 'research-home-desktop');

  const header = page.locator('#site-header');
  await header.getByRole('link', { name: 'Publications', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Publications', exact: true })).toBeVisible();
  await expect(page.locator('.research-record-title')).toHaveCount(9);
  await page
    .getByRole('link', { name: /Intestinal microbiome gone native/, exact: false })
    .first()
    .click();
  await expect(page.getByRole('heading', { name: /Intestinal microbiome gone native/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /DOI 10\.3389/ })).toHaveAttribute(
    'href',
    'https://doi.org/10.3389/fmicb.2026.1737792',
  );
  await expect(page.getByRole('link', { name: 'Linhua Deng' })).toHaveCount(0);
  await capture(page, 'research-publication-desktop');
  await page.getByRole('link', { name: 'Libing Yun', exact: true }).first().click();
  await expect(page.getByRole('heading', { name: 'Libing Yun' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Intestinal microbiome gone native/ })).toBeVisible();

  await page.goto(`${origin}/publication-type/paper-journal/`);
  await expect(page).toHaveURL(`${origin}/publication/`);
  await expect(header.locator('astro-island[component-url*="Navigator"]:not([ssr])')).toHaveCount(1);
  await expect(page.locator('astro-island[component-url*="SearchDialog"]:not([ssr])')).toHaveCount(1);
  await header.getByRole('button', { name: 'Search' }).click();
  const query = page.locator('#search-dialog-container .pf-searchbox-input');
  await expect(query).toBeVisible();
  await query.fill('Libing Yun');
  await expect(page.locator('#search-dialog-container .pf-searchbox-result').first()).toBeVisible({ timeout: 15000 });
  const matchingProfile = page.locator('#search-dialog-container a[href*="/author/libing-yun/"]').first();
  await expect(matchingProfile).toBeVisible();
  const searchResult = new URL(await matchingProfile.getAttribute('href'), origin);
  expect(searchResult.pathname).toBe(new URL(`${origin}/author/libing-yun/`).pathname);
  await page.keyboard.press('Escape');

  await header.getByRole('button', { name: 'Toggle theme' }).click();
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
  await capture(page, 'research-publications-dark');
  expect(desktopErrors).toEqual([]);
  await desktop.close();

  const mobile = await browser.newContext({ ...devices['Pixel 7'], reducedMotion: 'reduce', colorScheme: 'light' });
  const phone = await mobile.newPage();
  const mobileErrors = watchErrors(phone);
  await phone.goto(`${origin}/`);
  await expect(phone.getByRole('heading', { name: 'YunForensic Research Group' })).toBeVisible();
  expect(await phone.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(phone.viewportSize().width);
  await capture(phone, 'research-home-mobile');
  await phone.getByRole('button', { name: 'Open menu' }).click();
  const drawer = phone.getByRole('dialog', { name: 'Navigation menu' });
  await expect(drawer.getByRole('link', { name: 'Libing Yun' })).toBeVisible();
  await expect(drawer.locator('.home-avatar img')).toHaveJSProperty('complete', true);
  await drawer.getByRole('link', { name: 'People' }).click();
  await expect(phone.getByRole('heading', { name: 'Meet the Team' })).toBeVisible();
  await expect(phone.locator('.research-roster li')).toHaveCount(10);
  await expect.poll(() => phone.locator('.research-photo').evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  await capture(phone, 'research-people-mobile');
  await phone.getByRole('button', { name: 'Open menu' }).click();
  await drawer.getByRole('link', { name: 'News' }).click();
  await expect(phone.getByText('No news has been published yet.')).toBeVisible();
  await phone.getByRole('button', { name: 'Open menu' }).click();
  await drawer.getByRole('link', { name: 'Events' }).click();
  await expect(phone.getByText('No events are listed at the moment.')).toBeVisible();
  expect(mobileErrors).toEqual([]);
  await mobile.close();
  console.log('PASS 25 public URLs, 6 retired URLs, journal redirect, desktop and mobile browser flows');
} finally {
  await browser.close();
}
