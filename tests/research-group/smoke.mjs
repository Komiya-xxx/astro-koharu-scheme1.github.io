import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium, devices, expect } from '@playwright/test';

const origin = (process.env.RESEARCH_TEST_ORIGIN || 'http://127.0.0.1:4321').replace(/\/$/, '');
const canonicalOrigin = (process.env.RESEARCH_TEST_CANONICAL || 'https://lab.yunforensic.top').replace(/\/$/, '');
const screenshots = process.env.RESEARCH_SCREENSHOT_DIR;
const homeCards = JSON.parse(await readFile(new URL('../../config/home-cards.json', import.meta.url), 'utf8'));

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

async function checkHomeCards(page, columns) {
  const cards = page.getByRole('region', { name: 'Highlighted Papers' }).getByRole('list').getByRole('listitem');
  await expect(cards).toHaveCount(homeCards.length);
  const firstRowCount = await cards.evaluateAll((items) => {
    const tops = items.map((item) => item.getBoundingClientRect().top);
    return tops.filter((top) => top === tops[0]).length;
  });
  expect(firstRowCount).toBe(Math.min(columns, homeCards.length));

  for (const [index, card] of homeCards.entries()) {
    const item = cards.nth(index);
    if (card.title && card.href) {
      const href = card.href.startsWith('/') ? new URL(origin).pathname.replace(/\/$/, '') + card.href : card.href;
      if (card.publicationSlug) {
        const trigger = item.getByRole('button', { name: card.title, exact: true });
        await expect(trigger.getByText('Click for details', { exact: false })).toBeVisible();
        await trigger.click();
        const details = page.getByRole('dialog');
        await expect(details.getByRole('heading', { level: 3 })).toBeVisible();
        await expect(details.getByRole('link', { name: /Read paper/ })).toHaveAttribute('href', href);
        await details.getByRole('button', { name: 'Close paper details' }).click();
        await expect(details).toBeHidden();
        await expect(trigger).toBeFocused();
      } else {
        await expect(item.getByRole('link', { name: card.title, exact: true })).toHaveAttribute('href', href);
      }
    }
    if (card.credit) await expect(item.locator('.home-card-credit')).toHaveText(card.credit);
    if (card.image) {
      const image = item.locator('.home-card-media img');
      await expect(image).toBeVisible();
      await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
      await expect(image).toHaveCSS('object-fit', 'contain');
      const bounds = await image.boundingBox();
      const frame = await item.locator('.home-card-media').boundingBox();
      expect(bounds.x).toBeCloseTo(frame.x);
      expect(bounds.y).toBeCloseTo(frame.y);
      expect(bounds.width).toBeCloseTo(frame.width);
      expect(bounds.height).toBeCloseTo(frame.height);
    }
    if (!card.title && !card.image && !card.href) {
      await expect(item).toHaveText('Image pending');
      await expect(item.getByRole('link')).toHaveCount(0);
    }
  }
}

async function checkCardHover(page) {
  const [first, second] = await page
    .getByRole('region', { name: 'Highlighted Papers' })
    .getByRole('list')
    .locator('.home-card:is(button, a)')
    .all();
  const width = (card) => card.evaluate((element) => element.getBoundingClientRect().width);
  const preview = first.locator('.home-card-media');
  const initialWidth = await width(preview);
  const adjacentWidth = await width(second);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await first.hover();
  await expect.poll(() => width(preview)).toBeGreaterThan(initialWidth * 1.02);
  expect(await width(second)).toBe(adjacentWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);

  await page.mouse.move(1, 1);
  await expect(preview).toHaveCSS('transform', 'none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await first.hover();
  await expect(preview).toHaveCSS('transform', 'none');
  await expect(first).toHaveCSS('border-top-color', 'rgb(180, 16, 10)');
  await page.mouse.move(1, 1);

  await first.focus();
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await expect(second).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  const details = page.getByRole('dialog');
  await expect(details).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(details).toBeHidden();
  await expect(second).toBeFocused();
}

async function checkTopics(page, touch = false) {
  const topics = page.getByRole('region', { name: 'Research Areas' });
  const heart = topics.locator('summary').filter({ hasText: 'Forensic Cardiopathology' });
  const microbes = topics.locator('summary').filter({ hasText: 'Forensic Microbiology' });
  const heartText = topics.getByText(/241 matched pairs/);
  const microbeText = topics.getByText(/55 samples from 18 cases/);
  await expect(heartText).toBeHidden();
  await expect(microbeText).toBeHidden();

  if (touch) {
    await heart.tap();
    await expect(heartText).toBeVisible();
    await microbes.tap();
    await expect(heartText).toBeHidden();
    await expect(microbeText).toBeVisible();
    await microbes.tap();
    await expect(microbeText).toBeHidden();
    return;
  }

  await heart.hover();
  await expect(heartText).toBeVisible();
  await heartText.hover();
  await expect(heartText).toBeVisible();
  await microbes.hover();
  await expect(heartText).toBeHidden();
  await expect(microbeText).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(microbeText).toBeHidden();
  await page.mouse.move(1, 1);
  await heart.focus();
  await page.keyboard.press('Enter');
  await expect(heartText).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(heartText).toBeHidden();
}

async function checkPublicationsJump(page, useKeyboard = false) {
  const link = page.getByRole('link', { name: 'More publications', exact: true });
  await expect(link).toHaveAttribute('href', '#latest-heading');
  const geometry = await link.evaluate((element) => {
    const anchor = element.parentElement.getBoundingClientRect();
    const cards = document.querySelector('.home-cover').getBoundingClientRect();
    const areas = document.querySelector('.research-areas').getBoundingClientRect();
    const arrow = element.getBoundingClientRect();
    return {
      gap: areas.top - cards.bottom,
      anchorHeight: anchor.height,
      hitSize: Math.min(arrow.width, arrow.height),
    };
  });
  expect(geometry.gap).toBeCloseTo(0, 1);
  expect(geometry.anchorHeight).toBe(0);
  expect(geometry.hitSize).toBeGreaterThanOrEqual(44);
  if (useKeyboard) {
    await link.focus();
    await page.keyboard.press('Enter');
  } else {
    await link.tap();
  }
  await expect(page).toHaveURL(/#latest-heading$/);
  const heading = page.getByRole('heading', { name: 'Latest Publications', exact: true });
  await expect(heading).toBeInViewport();
  await expect
    .poll(() =>
      heading.evaluate((element) => {
        const header = document.querySelector('#site-header');
        return element.getBoundingClientRect().top - (header?.getBoundingClientRect().bottom ?? 0);
      }),
    )
    .toBeGreaterThanOrEqual(0);
}

async function checkPublicationThumbnails(page) {
  const images = page.locator('.research-records .record-figure img');
  await expect(images).toHaveCount(5);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((node) => node.complete && node.naturalWidth > 0)).toBe(true);
    expect(await image.getAttribute('alt')).toBeTruthy();
  }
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
  await checkHomeCards(page, 4);
  await checkTopics(page);
  await capture(page, 'research-home-desktop');
  await checkCardHover(page);
  await checkPublicationsJump(page, true);
  await checkPublicationThumbnails(page);
  await page.goto(`${origin}/`);

  const header = page.locator('#site-header');
  await header.getByRole('link', { name: 'Publications', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Publications', exact: true })).toBeVisible();
  await expect(page.locator('.research-record-title')).toHaveCount(9);
  await expect(page.locator('.research-records .record-figure')).toHaveCount(0);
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
  await checkHomeCards(phone, 2);
  expect(await phone.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(phone.viewportSize().width);
  await capture(phone, 'research-home-mobile');
  await checkTopics(phone, true);
  await checkPublicationsJump(phone);
  await checkPublicationThumbnails(phone);
  await phone.evaluate(() => window.scrollTo(0, 0));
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
  await phone.goto(`${origin}/`);
  const paperCard = phone.getByRole('region', { name: 'Highlighted Papers' }).getByRole('button').first();
  await paperCard.tap();
  const paperDialog = phone.getByRole('dialog');
  await expect(paperDialog).toBeVisible();
  const readPaper = paperDialog.getByRole('link', { name: /Read paper/ });
  const href = await readPaper.getAttribute('href');
  await phone.route(href, (route) => route.fulfill({ body: 'Paper destination' }), { times: 1 });
  await readPaper.tap();
  await expect(phone).toHaveURL(href);
  await mobile.close();
  console.log('PASS 25 public URLs, 6 retired URLs, journal redirect, and desktop and mobile homepage cards');
} finally {
  await browser.close();
}
