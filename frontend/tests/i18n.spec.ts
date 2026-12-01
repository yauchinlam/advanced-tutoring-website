import { expect, test } from '@playwright/test';

const origin = 'https://elitelambdatutoring.com';
const spanishShareImage = '/assets/social-preview-es.jpg';
const pages = [
  ['/', 'Clases de matemáticas.'],
  ['/about.html', 'Conoce a Yauchin M. Lam'],
  ['/rates-faq.html', 'Tarifas y preguntas frecuentes.'],
  ['/support.html', '¿Cómo podemos ayudarte?'],
  ['/book.html', 'Continúa con la reserva.'],
] as const;

function canonical(prefix: string, path: string) {
  const pathname = prefix + path;
  return pathname === '/' ? origin : origin + pathname;
}

test('Spanish pages are fully exported with reciprocal metadata and fit the viewport', async ({
  page,
}) => {
  for (const [path, heading] of pages) {
    for (const [locale, prefix] of [
      ['en', ''],
      ['es', '/es'],
    ] as const) {
      const response = await page.goto(prefix + path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        canonical(prefix, path),
      );
      for (const [language, alternate] of [
        ['en', ''],
        ['es', '/es'],
        ['x-default', ''],
      ]) {
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${language}"]`),
        ).toHaveAttribute('href', canonical(alternate, path));
      }
    }
    await expect(
      page.getByRole('heading', { level: 1, name: heading }),
    ).toBeVisible();
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      'es_ES',
    );
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
      'content',
      /clases individuales/i,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      origin + spanishShareImage,
    );
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      'content',
      origin + spanishShareImage,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));
  }
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex, follow/,
  );
  await page.goto('/es/about.html');
  await expect(
    page.getByRole('img', {
      name: 'Yauchin M. Lam, profesor de matemáticas y física',
    }),
  ).toBeVisible();
});

test('the Spanish share card is publicly served as a JPEG', async ({
  request,
}) => {
  const image = await request.get(spanishShareImage);
  expect(image.ok()).toBeTruthy();
  expect(image.headers()['content-type']).toBe('image/jpeg');
  expect((await image.body()).subarray(0, 3)).toEqual(
    Buffer.from([0xff, 0xd8, 0xff]),
  );
});

test('language switcher keeps the page, query, and FAQ anchor in both directions', async ({
  page,
}) => {
  await page.goto('/rates-faq.html?source=nav#booking-payment');
  const toggle = page.getByRole('button', { name: 'Toggle navigation' });
  if (await toggle.isVisible()) await toggle.click();
  const spanish = page.getByRole('link', { name: 'Español' });
  await expect(spanish).toHaveAttribute('hreflang', 'es');
  await spanish.focus();
  await spanish.press('Enter');
  await expect(page).toHaveURL(
    /\/es\/rates-faq\.html\?source=nav#booking-payment$/,
  );
  const localizedToggle = page.getByRole('button', {
    name: 'Abrir o cerrar el menú',
  });
  if (await localizedToggle.isVisible()) await localizedToggle.click();
  await expect(
    page.getByRole('group', { name: 'Idioma' }).locator('[aria-current]'),
  ).toHaveText('ES');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(
    /\/rates-faq\.html\?source=nav#booking-payment$/,
  );
  expect(new URL(page.url()).pathname).toBe('/rates-faq.html');
});

test('Spanish booking controls, location details, and rates are localized', async ({
  page,
  request,
}) => {
  await page.route('https://maps.geoapify.com/**', (route) => route.abort());
  await page.goto('/es/book.html');
  await expect(page.getByRole('radio', { name: 'En línea' })).toBeChecked();
  const details = page.getByRole('article', {
    name: 'Opción de reserva seleccionada',
  });
  await expect(details).toContainText(/Tarifa promocional: 50\sUSD\/hora/);
  await expect(details).toContainText('ELTONLINE40');
  await page.getByRole('radio', { name: 'Presencial' }).check();
  await page.getByLabel('Elige un lugar público').selectOption('hanover');
  await expect(
    details.getByRole('heading', { name: 'Hanover, MD' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', {
      name: 'Ver Hanover, MD en Google Maps (se abre en una pestaña nueva)',
    }),
  ).toBeVisible();
  await expect(
    details.getByRole('link', { name: 'Reservar en este lugar' }),
  ).toHaveAttribute('href', /calendly\.com\/.+\/in-person-tutoring-hanover-md/);
  const rates = await request.get('/es/booking-rates.txt');
  expect(rates.ok()).toBeTruthy();
  expect(await rates.text()).toContain('Cupón de Calendly: ELTONLINE40');
});

test('a missing Spanish URL shows the Spanish 404 and a route back home', async ({
  page,
}) => {
  const response = await page.goto('/es/does-not-exist.html');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(
    page.getByRole('link', { name: 'Volver al inicio' }),
  ).toHaveAttribute('href', '/es/');
});
