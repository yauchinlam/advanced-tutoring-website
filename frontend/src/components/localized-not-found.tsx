'use client';

import { useEffect, useSyncExternalStore, type ReactNode } from 'react';

const subscribe = () => () => {};
const defaultLocale = () => 'en';
const pathLocale = () =>
  /^\/es(?:\/|$)/.test(window.location.pathname) ? 'es' : 'en';

export function LocalizedNotFound({
  english,
  spanish,
}: {
  english: ReactNode;
  spanish: ReactNode;
}) {
  const locale = useSyncExternalStore(subscribe, pathLocale, defaultLocale);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return locale === 'es' ? spanish : english;
}
