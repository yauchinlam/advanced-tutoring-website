import { getDictionary, type Locale, pagePath } from '@/lib/i18n';
import { BookingLink } from '@/components/booking-link';
import { ContactLink } from '@/components/contact-link';
import { SiteHeader } from '@/components/site-header';

export function SupportPage({ locale }: { locale: Locale }) {
  const { support: copy } = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} current="support" />
      <main id="main">
        <section className="section page-intro" aria-labelledby="page-title">
          <div className="container">
            <p className="eyebrow">{copy.support}</p>
            <h1 id="page-title">{copy.howCanWeHelp}</h1>
            <p className="intro">{copy.getHelpWithBooking}</p>
            <div className="actions">
              <a
                className="button secondary"
                href={pagePath(locale, 'rates-faq') + '#faq'}
              >
                {copy.browseTheFaq}
              </a>
              <a className="button secondary" href="#email-support">
                {copy.emailSupport}
              </a>
            </div>
          </div>
        </section>
        <section className="section" aria-labelledby="support-options-title">
          <div className="container">
            <h2 id="support-options-title">{copy.findTheRightNext}</h2>
            <div className="row row-cols-1 row-cols-md-2 g-4">
              <div className="col">
                <article className="subject h-100">
                  <h3>{copy.bookOrChangeA}</h3>
                  <p>{copy.bookANewSession}</p>
                  <p>
                    <BookingLink locale={locale}>
                      {copy.viewAvailableSessions}
                    </BookingLink>
                  </p>
                  <a href={pagePath(locale, 'rates-faq') + '#booking-payment'}>
                    {copy.reviewRatesAndBooking}
                  </a>
                </article>
              </div>
              <div className="col">
                <article className="subject h-100">
                  <h3>{copy.askAboutTutoring}</h3>
                  <p>{copy.forCourseQuestionsRecurring}</p>
                  <a href="#email-support">
                    {copy.contactSupportAboutTutoring}
                  </a>
                </article>
              </div>
              <div className="col">
                <article className="subject h-100">
                  <h3>{copy.prepareForYourSession}</h3>
                  <p>{copy.emailRelevantProblemSets}</p>
                  <a
                    href={
                      pagePath(locale, 'rates-faq') + '#session-preparation'
                    }
                  >
                    {copy.readThePreparationFaq}
                  </a>
                </article>
              </div>
              <div className="col">
                <article className="subject h-100">
                  <h3>{copy.paymentOrMeetingAccess}</h3>
                  <p>{copy.checkYourCalendlyConfirmation}</p>
                  <a href="#email-support">{copy.getHelpWithAn}</a>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section
          className="section support-email"
          id="email-support"
          aria-labelledby="email-support-title"
        >
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-6">
                <p className="eyebrow">{copy.getInTouch}</p>
                <h2 id="email-support-title">{copy.emailSupport2}</h2>
                <p className="intro">{copy.forQuestionsBeforeBooking}</p>
                <p className="support-address">
                  <ContactLink kind="email" />
                </p>
              </div>
              <div className="col-lg-6">
                <h3>{copy.whatToInclude}</h3>
                <ul className="support-details">
                  <li>{copy.yourNameAndThe}</li>
                  <li>{copy.theSessionDateTime}</li>
                  <li>{copy.aBriefDescriptionOf}</li>
                  <li>{copy.forATutoringInquiry}</li>
                </ul>
                <p>{copy.pleaseDoNotEmail}</p>
                <p>{copy.occasionalShortAcademicQuestions}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
