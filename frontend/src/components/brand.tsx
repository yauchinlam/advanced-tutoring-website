import { siteConfig } from '@/lib/site-config';
import { formatMessage } from '@/lib/format-message';
import type { NavigationCopy } from '@/lib/i18n';
import { pagePath, type Locale } from '@/lib/routes';

export function Brand({
  navbar = false,
  locale,
  copy,
}: {
  navbar?: boolean;
  locale: Locale;
  copy: Pick<NavigationCopy, 'brandHome' | 'subjects'>;
}) {
  return (
    <a
      className={`brand${navbar ? ' navbar-brand' : ''}`}
      href={pagePath(locale, 'index')}
      aria-label={formatMessage(copy.brandHome, {
        name: siteConfig.businessName,
      })}
    >
      <img
        className="brand-mark"
        src="/assets/apple-touch-icon.png?v=20261019-circle"
        width={38}
        height={38}
        alt=""
        aria-hidden="true"
      />
      <span>
        <span data-business="businessName">{siteConfig.businessName}</span>
        <small>{copy.subjects}</small>
      </span>
    </a>
  );
}
