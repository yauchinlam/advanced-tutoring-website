import { getDictionary } from '@/lib/i18n';
import type { Locale, Page } from '@/lib/routes';
import { Header } from './header';

export function SiteHeader({
  locale,
  current,
}: {
  locale: Locale;
  current: Page | '';
}) {
  return (
    <Header
      locale={locale}
      current={current}
      copy={getDictionary(locale).common}
    />
  );
}
