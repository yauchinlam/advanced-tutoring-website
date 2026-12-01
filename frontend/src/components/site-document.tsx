import type { ReactNode } from 'react';
import { Footer } from '@/components/footer';
import { getDictionary, type Locale } from '@/lib/i18n';
import '../app/bootstrap.scss';
import '../app/globals.css';

export function SiteDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const { common } = getDictionary(locale);
  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main">
          {common.skipLink}
        </a>
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
