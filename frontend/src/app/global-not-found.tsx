import { LocalizedNotFound } from '@/components/localized-not-found';
import { locales, pagePath } from '@/lib/routes';
import { getDictionary } from '@/lib/i18n';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import './bootstrap.scss';
import './globals.css';

export default function GlobalNotFound() {
  const content = locales.map((locale) => {
    const { common } = getDictionary(locale);
    return (
      <div key={locale} lang={locale}>
        <a className="skip-link" href="#main">
          {common.skipLink}
        </a>
        <SiteHeader locale={locale} current="" />
        <main id="main" className="section">
          <div className="container">
            <h1>{common.notFoundTitle}</h1>
            <p>{common.notFoundBody}</p>
            <a href={pagePath(locale, 'index')}>{common.returnHome}</a>
          </div>
        </main>
        <Footer locale={locale} />
      </div>
    );
  });

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LocalizedNotFound english={content[0]} spanish={content[1]} />
      </body>
    </html>
  );
}
