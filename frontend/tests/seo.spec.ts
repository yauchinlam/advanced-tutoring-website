import { test, expect } from '@playwright/test';
import { onlineBooking, tutoringLocations } from '../src/lib/booking-config';

// Inspect build-time HTML, including booking metadata.
test.use({ javaScriptEnabled: false });

const origin = 'https://elitelambdatutoring.com';
const indexablePaths = ['/', '/about.html', '/rates-faq.html', '/support.html'];

test('shared stylesheets stay within the measured CSS budget', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const stylesheets = await page
    .locator('link[rel="stylesheet"]')
    .evaluateAll((elements) =>
      elements.map((element) => element.getAttribute('href')!),
    );
  expect(stylesheets.length).toBeGreaterThan(0);
  let bytes = 0;
  for (const href of new Set(stylesheets)) {
    const response = await request.get(href);
    expect(response.status()).toBe(200);
    bytes += (await response.body()).byteLength;
  }
  // The full Bootstrap import plus site styles previously exceeded 238 KiB.
  expect(bytes).toBeLessThan(160 * 1024);
});

test('brand images stay sharp without oversized downloads', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const images = page.locator('.brand-mark');
  await expect(images).toHaveCount(2);
  for (const image of await images.all()) {
    await expect(image).toHaveAttribute('width', '38');
    await expect(image).toHaveAttribute('height', '38');
    const response = await request.get((await image.getAttribute('src'))!);
    expect(response.status()).toBe(200);
    // Keep the shared mark below 50 KiB; the original 512px PNG was 218 KiB.
    expect((await response.body()).byteLength).toBeLessThan(50 * 1024);
    await expect
      .poll(() =>
        image.evaluate((element) => (element as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThanOrEqual(38 * 3);
  }
});

test('indexable pages have unique metadata and canonical internal links', async ({
  page,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of indexablePaths) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/.+ \| Elite Lambda Tutoring$/);
    const title = await page.title();
    expect(titles.has(title)).toBe(false);
    titles.add(title);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveCount(1);
    await expect(description).toHaveAttribute('content', /\S/);
    const content = (await description.getAttribute('content'))!;
    expect(descriptions.has(content)).toBe(false);
    descriptions.add(content);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      path === '/' ? /^https:\/\/elitelambdatutoring\.com\/?$/ : origin + path,
    );
    await expect(
      page.locator('meta[name="robots"][content*="noindex"]'),
    ).toHaveCount(0);
    await expect(page.locator('a[href="/index.html"]')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('main')).toContainText(/tutor/i);
  }
});

test('legacy homepage retains the preferred root canonical', async ({
  page,
}) => {
  await page.goto('/index.html');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /^https:\/\/elitelambdatutoring\.com\/?$/,
  );
  await expect(
    page.getByRole('link', { name: 'Elite Lambda Tutoring home' }).first(),
  ).toHaveAttribute('href', '/');
});

test('sitemap includes only canonical indexable pages and robots allows crawling', async ({
  page,
  request,
}) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(await robots.text()).not.toMatch(/Disallow:\s*\//i);
  const response = await page.goto('/sitemap.xml');
  expect(response?.status()).toBe(200);
  const urls = await page.locator('loc').allTextContents();
  expect(urls.sort()).toEqual(
    indexablePaths.map((path) => origin + path).sort(),
  );
  for (const url of urls) {
    await page.goto(new URL(url).pathname);
    await expect(
      page.locator('meta[name="robots"][content*="noindex"]'),
    ).toHaveCount(0);
  }
});

test('booking page preserves noindex and links to the static rates', async ({
  page,
}) => {
  await page.goto('/book.html');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex/,
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /follow/,
  );
  await expect(
    page
      .getByRole('article', { name: 'Selected booking option' })
      .getByRole('heading', { name: 'Online tutoring' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Compare all tutoring rates' }),
  ).toHaveAttribute('href', '#booking-rates');
  await expect(
    page.getByRole('link', { name: 'Review rates and booking policies' }),
  ).toBeVisible();
});

for (const path of ['/book.html', '/rates-faq.html']) {
  test(`${path} shows all booking rates and Calendly links without JavaScript`, async ({
    page,
  }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const rates = page.getByRole('region', { name: 'Tutoring rates by location' });
    await expect(rates.getByRole('listitem')).toHaveCount(5);
    await expect(
      rates.getByRole('link', { name: 'View tutoring rates as plain text' }),
    ).toHaveAttribute('href', '/booking-rates.txt');
    await expect(rates).toContainText('Each session lasts 60 minutes.');
    for (const option of [onlineBooking, ...tutoringLocations]) {
      const item = rates.getByRole('listitem').filter({
        has: page.getByRole('heading', { name: option.displayName, exact: true }),
      });
      await expect(item).toBeVisible();
      await expect(item).toContainText(option.address);
      await expect(item).toContainText(
        `Regular rate: $${option.regularRate}/hour`,
      );
      await expect(item).toContainText(
        `Promotional rate: $${option.promotionalRate}/hour`,
      );
      await expect(item).toContainText(`Coupon: ${option.coupon}`);
      await expect(item.getByRole('link')).toHaveAttribute(
        'href',
        option.calendlyUrl,
      );
    }
  });
}

test('public plain-text pricing is readable in a single crawler request', async ({
  request,
}) => {
  const response = await request.get('/booking-rates.txt', {
    headers: {
      Accept: 'text/plain',
      'User-Agent': 'OAI-SearchBot/1.0',
    },
  });

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^text\/plain\b/);
  const [intro, ...sessions] = (await response.text()).trim().split('\n\n');
  expect(intro).toContain('Sessions are 60 minutes. All prices are in USD.');
  expect(sessions).toHaveLength(5);
  for (const option of [onlineBooking, ...tutoringLocations]) {
    const lines = sessions
      .find((session) => session.startsWith(`${option.displayName}\n`))
      ?.split('\n');
    expect(lines).toEqual([
      option.displayName,
      `Meeting location: ${option.address}`,
      `Regular rate: $${option.regularRate}/hour`,
      `Promotional rate: $${option.promotionalRate}/hour`,
      `Calendly coupon: ${option.coupon}`,
      `Book on Calendly: ${option.calendlyUrl}`,
    ]);
  }
});

test('online offer matches Calendly across public pricing pages', async ({
  page,
  request,
}) => {
  for (const path of ['/book.html', '/rates-faq.html']) {
    await page.goto(path);
    const online = page
      .getByRole('region', { name: 'Tutoring rates by location' })
      .getByRole('listitem')
      .filter({
        has: page.getByRole('heading', { name: 'Online tutoring', exact: true }),
      });
    await expect(online).toContainText('Regular rate: $90/hour');
    await expect(online).toContainText('Promotional rate: $50/hour');
    await expect(online).toContainText('Coupon: ELTONLINE40');
    await expect(page.getByRole('main')).not.toContainText('ELTONLINE15');
  }
  const rates = await request.get('/booking-rates.txt');
  const online = (await rates.text())
    .split('\n\n')
    .find((entry) => entry.startsWith('Online tutoring\n'));
  expect(online).toContain('Regular rate: $90/hour');
  expect(online).toContain('Promotional rate: $50/hour');
  expect(online).toContain('Calendly coupon: ELTONLINE40');
});

test('homepage contains public Organization data in static HTML', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const script = page.locator('script[type="application/ld+json"]');
  await expect(script).toHaveCount(1);
  const data = JSON.parse((await script.textContent())!);
  expect(data).toMatchObject({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'Elite Lambda Tutoring',
    url: `${origin}/`,
    email: 'support@elitelambdatutoring.com',
  });
  await expect(page.locator('footer')).toContainText(data.name);
  await expect(
    page.getByRole('link', { name: data.email, exact: true }),
  ).toHaveAttribute('href', `mailto:${data.email}`);
  expect(data).not.toHaveProperty('address');
  expect(data).not.toHaveProperty('aggregateRating');
  const logo = await request.get(new URL(data.logo).pathname);
  expect(logo.status()).toBe(200);
  expect(logo.headers()['content-type']).toContain('image/');
});
