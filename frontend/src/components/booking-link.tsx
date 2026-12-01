import type { ComponentProps } from 'react';
import { pagePath, type Locale } from '@/lib/routes';

export function BookingLink({
  locale,
  ...props
}: Omit<ComponentProps<'a'>, 'href'> & { locale: Locale }) {
  return <a {...props} href={pagePath(locale, 'book')} />;
}
