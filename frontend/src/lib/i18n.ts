import english from './messages/en.json';
import spanish from './messages/es.json';
import type { Locale } from './routes';

export { pagePath, type Locale } from './routes';

type Dictionary = typeof english;
const dictionaries = { en: english, es: spanish } satisfies Record<
  Locale,
  Dictionary
>;
export type NavigationCopy = Dictionary['common'];
export type BookingCopy = Dictionary['booking'];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
