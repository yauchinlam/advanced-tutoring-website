import { getDictionary, type Locale, pagePath } from '@/lib/i18n';
import { BookingRates } from '@/components/booking-rates';
import { SiteHeader } from '@/components/site-header';
import { TutoringBooking } from '@/components/tutoring-booking';

export function BookPage({ locale }: { locale: Locale }) {
  const { book: copy, booking } = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} current="book" />
      <main id="main">
        <section className="section" aria-labelledby="booking-title">
          <div className="container">
            <p className="eyebrow">{copy.bookWithCalendly}</p>
            <h1 id="booking-title">{copy.continueToBooking}</h1>
            <p className="intro">{copy.chooseOnlineTutoringNationwide}</p>
            <p>
              <a href="#booking-rates">{copy.compareAllTutoringRates}</a>
            </p>
            <noscript>
              <p>{copy.useTheBookingLinks}</p>
            </noscript>
            <TutoringBooking locale={locale} copy={booking} />
            <p>
              <a href={pagePath(locale, 'rates-faq')}>
                {copy.reviewRatesAndBooking}
              </a>
            </p>
          </div>
        </section>
        <BookingRates locale={locale} />
      </main>
    </>
  );
}
