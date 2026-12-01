import { onlineBooking, tutoringLocations } from './booking-config';
import { bookingRates, bookingText } from './booking-copy';
import { formatMessage } from './format-message';
import { getDictionary, type Locale } from './i18n';
import { getBookingUrl } from './links';
import { siteConfig } from './site-config';

export function bookingRatesResponse(locale: Locale) {
  const { booking: copy } = getDictionary(locale);
  const sessions = [onlineBooking, ...tutoringLocations].map((option) => {
    const url = getBookingUrl(option.calendlyUrl);
    const { name, address } = bookingText(option, copy);
    const { regular, promotional } = bookingRates(option, copy, locale);
    return [
      name,
      formatMessage(copy.plainTextMeeting, { address }),
      regular,
      promotional,
      formatMessage(copy.plainTextCoupon, { code: option.coupon }),
      url
        ? formatMessage(copy.plainTextBooking, { url })
        : copy.plainTextUnavailable,
    ].join('\n');
  });

  const introduction = [
    formatMessage(copy.plainTextTitle, { name: siteConfig.businessName }),
    copy.plainTextDuration,
    copy.plainTextCouponIntro,
  ].join('\n');

  return new Response(`${[introduction, ...sessions].join('\n\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
