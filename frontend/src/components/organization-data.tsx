import { siteConfig } from '@/lib/site-config';
import { getDictionary, type Locale } from '@/lib/i18n';
import { siteOrigin } from '@/lib/routes';

export function OrganizationData({ locale }: { locale: Locale }) {
  const url = siteOrigin + '/';
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${url}#organization`,
    name: siteConfig.businessName,
    url,
    logo: new URL('/assets/favicon.png', url).href,
    description: getDictionary(locale).metadata.index.description,
    email: siteConfig.email,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, '\\u003c'),
      }}
    />
  );
}
