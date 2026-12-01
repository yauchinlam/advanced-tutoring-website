import type { MetadataRoute } from 'next';
import { indexablePages, locales, pagePath, siteOrigin } from '@/lib/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    indexablePages.map((page) => ({
      url: siteOrigin + pagePath(locale, page),
    })),
  );
}
