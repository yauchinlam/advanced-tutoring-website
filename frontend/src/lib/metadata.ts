import type { Metadata, Viewport } from 'next';
import { getDictionary } from './i18n';
import { pagePath, siteOrigin, type Locale, type Page } from './routes';
import { siteConfig } from './site-config';
import images from './social-images.json';

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  icons: {
    icon: [
      { url: '/favicon.ico?v=20261019-circle', sizes: '16x16 32x32 48x48' },
    ],
    apple: [
      {
        url: '/assets/apple-touch-icon.png?v=20261019-circle',
        sizes: '180x180',
      },
    ],
  },
};

export const viewport: Viewport = { themeColor: '#751F30' };

export function pageMetadata(key: Page, locale: Locale): Metadata {
  const { metadata } = getDictionary(locale);
  const page = metadata[key];
  const shareImage = locale === 'es' ? images.spanish : images.home;
  const useSquare = locale === 'en' && key !== 'index';
  const image = useSquare ? images.default : shareImage;
  const en = siteOrigin + pagePath('en', key);
  const es = siteOrigin + pagePath('es', key);
  const canonical = locale === 'es' ? es : en;
  const title = `${page.socialTitle} | ${siteConfig.businessName}`;
  return {
    title,
    description: page.description,
    ...(key === 'book' ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical, languages: { en, es, 'x-default': en } },
    openGraph: {
      type: 'website',
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      alternateLocale: locale === 'es' ? 'en_US' : 'es_ES',
      siteName: siteConfig.businessName,
      title: page.socialTitle,
      description: page.description,
      url: canonical,
      images: [
        {
          url: image.image,
          secureUrl: image.image,
          width: image.width,
          height: image.height,
          alt: metadata.socialImageAlt,
          type: useSquare ? 'image/png' : 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.socialTitle,
      description: page.description,
      images: [
        {
          url: shareImage.image,
          alt: metadata.socialImageAlt,
        },
      ],
    },
  };
}
