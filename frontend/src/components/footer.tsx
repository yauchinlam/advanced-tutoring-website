import { ContactLink } from '@/components/contact-link';
import { siteConfig } from '@/lib/site-config';
import { getDictionary, pagePath, type Locale } from '@/lib/i18n';
import { Brand } from './brand';
import { SocialLinks } from './social-links';

export function Footer({ locale }: { locale: Locale }) {
  const { common } = getDictionary(locale);
  return (
    <footer>
      <div className="container">
        <div className="footer-top d-flex flex-wrap justify-content-between align-items-center gap-4">
          <Brand locale={locale} copy={common} />
          <div className="footer-contact d-flex flex-wrap gap-3">
            <a href={pagePath(locale, 'support')}>{common.support}</a>
            <a href={pagePath(locale, 'rates-faq') + '#faq'}>{common.faq}</a>
            <ContactLink kind="email" />
            <ContactLink kind="phone" />
          </div>
        </div>
        <SocialLinks label={common.social} />
        <div className="footer-bottom d-flex flex-wrap justify-content-between gap-4">
          <p>
            {'© '}
            <span data-business="copyrightYear">
              {siteConfig.copyrightYear}
            </span>{' '}
            <span data-business="businessName">{siteConfig.businessName}</span>.{' '}
            {common.rights}
          </p>
          <p>{common.footerBooking}</p>
        </div>
      </div>
    </footer>
  );
}
