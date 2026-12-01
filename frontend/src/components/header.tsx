'use client';

import { useState } from 'react';
import type { NavigationCopy } from '@/lib/i18n';
import { pagePath, type Locale, type Page } from '@/lib/routes';
import { Brand } from './brand';
import { BookingLink } from './booking-link';
import { LanguageSwitcher } from './language-switcher';

const pages = [
  ['index', 'home'],
  ['about', 'about'],
  ['rates-faq', 'ratesFaq'],
  ['support', 'support'],
] as const;

export function Header({
  current,
  locale,
  copy,
}: {
  current: Page | '';
  locale: Locale;
  copy: NavigationCopy;
}) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav
        className="navbar navbar-expand-xl py-3"
        aria-label={copy.navigation}
      >
        <div className="container">
          <Brand navbar locale={locale} copy={copy} />
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="main-navigation"
            aria-expanded={open}
            aria-label={copy.toggleNavigation}
            onClick={() => setOpen(!open)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            className={`collapse navbar-collapse${open ? ' show' : ''}`}
            id="main-navigation"
          >
            <ul className="navbar-nav ms-auto flex-xl-wrap justify-content-xl-end align-items-xl-center gap-xl-2 pt-3 pt-xl-0">
              {pages.map(([slug, label]) => (
                <li className="nav-item" key={slug}>
                  <a
                    className={`nav-link${current === slug ? ' active' : ''}`}
                    href={pagePath(locale, slug)}
                    aria-current={current === slug ? 'page' : undefined}
                  >
                    {copy[label]}
                  </a>
                </li>
              ))}
              <li className="nav-item">
                <BookingLink
                  locale={locale}
                  className="nav-link"
                  aria-current={current === 'book' ? 'page' : undefined}
                >
                  {copy.book} <span aria-hidden="true">↗</span>
                </BookingLink>
              </li>
              <li className="nav-item">
                <LanguageSwitcher
                  locale={locale}
                  page={current}
                  label={copy.language}
                />
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
