export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

export const indexablePages = [
  'index',
  'about',
  'rates-faq',
  'support',
] as const;
export type Page = (typeof indexablePages)[number] | 'book';

export const siteOrigin = 'https://elitelambdatutoring.com';

export function pagePath(locale: Locale, page: Page): string {
  const prefix = locale === 'es' ? '/es' : '';
  return page === 'index' ? prefix + '/' : `${prefix}/${page}.html`;
}

export function ratesTextPath(locale: Locale): string {
  return locale === 'es' ? '/es/booking-rates.txt' : '/booking-rates.txt';
}
