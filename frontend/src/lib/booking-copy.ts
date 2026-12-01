import type { BookingOption } from './booking-config';
import { formatMessage } from './format-message';
import type { BookingCopy } from './i18n';
import type { Locale } from './routes';

export function bookingText(option: BookingOption, copy: BookingCopy) {
  if (option.id === 'online') {
    return {
      name: copy.onlineTitle,
      address: copy.onlineAddress,
      hub: copy.onlineHub,
    };
  }
  return {
    name: option.displayName,
    address: option.address,
    hub: copy[`${option.id}Hub`],
  };
}

const spanishUsd = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'code',
  maximumFractionDigits: 0,
});

export function formatRate(amount: number, locale: Locale) {
  return locale === 'es' ? spanishUsd.format(amount) : `$${amount}`;
}

export function bookingRates(
  option: BookingOption,
  copy: BookingCopy,
  locale: Locale,
) {
  return {
    regular: formatMessage(copy.regularRate, {
      rate: formatRate(option.regularRate, locale),
    }),
    promotional: formatMessage(copy.promotionalRate, {
      rate: formatRate(option.promotionalRate, locale),
    }),
  };
}
