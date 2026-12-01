import type { BookingOption } from '@/lib/booking-config';
import { bookingRates, bookingText } from '@/lib/booking-copy';
import type { BookingCopy } from '@/lib/i18n';
import { getBookingUrl } from '@/lib/links';
import { pagePath, type Locale } from '@/lib/routes';
import { RichMessage } from './rich-message';

export function BookingDetails({
  option,
  copy,
  locale,
}: {
  option: BookingOption;
  copy: BookingCopy;
  locale: Locale;
}) {
  const url = getBookingUrl(option.calendlyUrl);
  const label = option.coordinates ? copy.bookThisLocation : copy.bookOnline;
  const { address, hub, name } = bookingText(option, copy);
  const { regular, promotional } = bookingRates(option, copy, locale);
  return (
    <article
      className="booking-details"
      aria-label={copy.detailsLabel}
      aria-live="polite"
    >
      <p className="eyebrow">{hub}</p>
      <h2>{name}</h2>
      <p>
        {option.coordinates && copy.publicLocation + ' '}
        {address}
      </p>
      <p>{copy.duration}</p>
      <p>
        {regular}
        <br />
        <strong>{promotional}</strong>
      </p>
      <p>
        <RichMessage
          message={copy.couponInstruction}
          values={{ code: <strong>{option.coupon}</strong> }}
        />
      </p>
      {url ? (
        <a className="btn btn-primary button" href={url}>
          {label}
        </a>
      ) : (
        <>
          <button
            className="btn btn-primary button"
            type="button"
            disabled
            aria-describedby="booking-unavailable"
          >
            {label}
          </button>
          <p id="booking-unavailable" className="mt-3">
            <RichMessage
              message={copy.unavailable}
              values={{
                support: (
                  <a href={pagePath(locale, 'support') + '#email-support'}>
                    {copy.emailSupport}
                  </a>
                ),
              }}
            />
          </p>
        </>
      )}
    </article>
  );
}
