import { onlineBooking, tutoringLocations } from '@/lib/booking-config';
import { bookingRates, bookingText } from '@/lib/booking-copy';
import { formatMessage } from '@/lib/format-message';
import { getDictionary } from '@/lib/i18n';
import { getBookingUrl } from '@/lib/links';
import { pagePath, ratesTextPath, type Locale } from '@/lib/routes';

export function BookingRates({ locale }: { locale: Locale }) {
  const { booking: copy } = getDictionary(locale);
  return (
    <section
      className="section"
      id="booking-rates"
      aria-labelledby="booking-rates-title"
    >
      <div className="container">
        <h2 id="booking-rates-title">{copy.ratesHeading}</h2>
        <p>{copy.ratesIntro}</p>
        <ul className="list-unstyled row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {[onlineBooking, ...tutoringLocations].map((option) => {
            const url = getBookingUrl(option.calendlyUrl);
            const { name, address } = bookingText(option, copy);
            const { regular, promotional } = bookingRates(option, copy, locale);
            return (
              <li className="col" key={option.id}>
                <div className="booking-details h-100">
                  <h3>{name}</h3>
                  <p>{address}</p>
                  <p>
                    {regular}
                    <br />
                    <strong>{promotional}</strong>
                    <br />
                    {formatMessage(copy.coupon, { code: option.coupon })}
                  </p>
                  {url ? (
                    <a href={url}>
                      {option.coordinates
                        ? formatMessage(copy.bookIn, { location: name })
                        : copy.bookOnlineTutoring}
                    </a>
                  ) : (
                    <a href={pagePath(locale, 'support') + '#email-support'}>
                      {copy.contactToBook}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mb-0">
          <a href={ratesTextPath(locale)}>{copy.ratesTextLink}</a>
        </p>
      </div>
    </section>
  );
}
