'use client';

import { useEffect, useRef } from 'react';
import { pagePath, type Locale, type Page } from '@/lib/routes';

const names = { en: 'English', es: 'Español' } as const;

export function LanguageSwitcher({
  locale,
  page,
  label,
}: {
  locale: Locale;
  page: Page | '';
  label: string;
}) {
  const link = useRef<HTMLAnchorElement>(null);
  const alternate = locale === 'en' ? 'es' : 'en';
  const path = pagePath(alternate, page || 'index');

  useEffect(() => {
    if (!page) return;
    const updateHref = () => {
      if (link.current) {
        const { search, hash } = window.location;
        link.current.href = path + search + hash;
      }
    };
    updateHref();
    window.addEventListener('hashchange', updateHref);
    window.addEventListener('pageshow', updateHref);
    return () => {
      window.removeEventListener('hashchange', updateHref);
      window.removeEventListener('pageshow', updateHref);
    };
  }, [page, path]);

  return (
    <span className="language-switcher" role="group" aria-label={label}>
      {(['es', 'en'] as const).map((language) =>
        language === locale ? (
          <span
            key={language}
            aria-current="true"
            aria-label={names[language]}
            lang={language}
          >
            {language.toUpperCase()}
          </span>
        ) : (
          <a
            key={language}
            ref={link}
            href={path}
            hrefLang={language}
            aria-label={names[language]}
            lang={language}
          >
            {language.toUpperCase()}
          </a>
        ),
      )}
    </span>
  );
}
