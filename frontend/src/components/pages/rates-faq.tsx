import { bookingOptions } from '@/lib/booking-config';
import { formatRate } from '@/lib/booking-copy';
import { formatMessage } from '@/lib/format-message';
import { getDictionary, type Locale, pagePath } from '@/lib/i18n';
import { Closing } from '@/components/closing';
import { BookingLink } from '@/components/booking-link';
import { BookingRates } from '@/components/booking-rates';
import { FaqGroup, FaqItem } from '@/components/faq';
import { SiteHeader } from '@/components/site-header';

export function RatesFaqPage({ locale }: { locale: Locale }) {
  const { ratesFaq: copy } = getDictionary(locale);
  const { online, winchester } = bookingOptions;
  const rateSummary = formatMessage(copy.rateSummary, {
    onlineRate: formatRate(online.regularRate, locale),
    onlinePromo: formatRate(online.promotionalRate, locale),
    coupon: online.coupon,
    inPersonRate: formatRate(winchester.regularRate, locale),
    inPersonSavings: formatRate(
      winchester.regularRate - winchester.promotionalRate,
      locale,
    ),
  });
  return (
    <>
      <SiteHeader locale={locale} current="rates-faq" />
      <main id="main">
        <section className="section page-intro" aria-labelledby="page-title">
          <div className="container">
            <p className="eyebrow">{copy.sessionsPolicies}</p>
            <h1 id="page-title">{copy.ratesCommonQuestions}</h1>
            <p className="intro">{copy.knowWhatToExpect}</p>
          </div>
        </section>
        <section className="section" aria-labelledby="session-title">
          <div className="container">
            <p className="eyebrow">{copy.theSessionExperience}</p>
            <h2 id="session-title">{copy.aFocusedSpaceTo}</h2>
            <p className="intro">{copy.aFocused60Minute}</p>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 mt-3">
              <div className="col">
                <article className="session-item h-100">
                  <span className="session-icon" aria-hidden="true">
                    [ ↗ ]
                  </span>
                  <h3>{copy.aSharedWorkspace}</h3>
                  <p>{copy.onlineSessionsUseA}</p>
                </article>
              </div>
              <div className="col">
                <article className="session-item h-100">
                  <span className="session-icon" aria-hidden="true">
                    ƒ(x)
                  </span>
                  <h3>{copy.reasoningMadeVisible}</h3>
                  <p>{copy.problemWalkthroughsAndConceptual}</p>
                </article>
              </div>
              <div className="col">
                <article className="session-item h-100">
                  <span className="session-icon" aria-hidden="true">
                    ? → ✓
                  </span>
                  <h3>{copy.courseFocusedSupport}</h3>
                  <p>{copy.examReviewAndHomework}</p>
                </article>
              </div>
              <div className="col">
                <article className="session-item h-100">
                  <span className="session-icon" aria-hidden="true">
                    01 / 02
                  </span>
                  <h3>{copy.aPlanForPractice}</h3>
                  <p>{copy.optionalStudyPlanningNotes}</p>
                </article>
              </div>
            </div>

            <aside
              className="rates d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-4"
              aria-label={copy.sessionRates}
            >
              <div>
                <h3>{copy.sessionRates}</h3>
                <p data-business="rateText">{rateSummary}</p>
                <p>{copy.chooseYourFormatAnd}</p>
              </div>
              <BookingLink locale={locale}>
                {copy.viewBookingDetails}
                <span aria-hidden="true">↗</span>
              </BookingLink>
            </aside>
          </div>
        </section>
        <BookingRates locale={locale} />
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <p className="eyebrow">{copy.commonQuestions}</p>
            <h2 id="faq-title">{copy.beforeWeBegin}</h2>
            <p className="intro">{copy.findAnswersAboutGetting}</p>
            <nav className="actions mb-5" aria-label={copy.faqTopics}>
              <a href="#getting-started">{copy.gettingStarted}</a>
              <a href="#session-preparation">{copy.preparingForYourSession}</a>
              <a href="#booking-payment">{copy.bookingAndPayment}</a>
            </nav>
            <section className="faq-group" aria-labelledby="getting-started">
              <h3 id="getting-started">{copy.gettingStarted}</h3>
              <FaqGroup id="getting-started-accordion">
                <FaqItem id="faq-answer-1" question={copy.question1}>
                  <p>{copy.primarilyHighSchoolStudents}</p>
                </FaqItem>
                <FaqItem id="faq-answer-2" question={copy.question2}>
                  <p>{copy.algebraGeometryTrigonometryPrecalculus}</p>
                </FaqItem>
                <FaqItem id="faq-answer-3" question={copy.question3}>
                  <p>{copy.youDoNotNeed}</p>
                </FaqItem>
                <FaqItem id="faq-answer-4" question={copy.question4}>
                  <p>
                    {copy.onlineTutoringIsAvailable}
                    <a href={pagePath(locale, 'support')}>
                      {copy.contactSupport}
                    </a>
                    {copy.forHelpChoosingA}
                  </p>
                </FaqItem>
              </FaqGroup>
            </section>
            <section
              className="faq-group"
              aria-labelledby="session-preparation"
            >
              <h3 id="session-preparation">{copy.preparingForYourSession}</h3>
              <FaqGroup id="session-preparation-accordion">
                <FaqItem id="faq-answer-6" question={copy.question6}>
                  <p>
                    {copy.wheneverPossible}
                    <a href={pagePath(locale, 'support') + '#email-support'}>
                      {copy.email}
                    </a>
                    {copy.homeworkOrProblemSets}
                  </p>
                </FaqItem>
                <FaqItem id="faq-answer-7" question={copy.question7}>
                  <p>{copy.yesWeCanClarify}</p>
                </FaqItem>
                <FaqItem id="faq-answer-12" question={copy.question12}>
                  <p>{copy.notesOrPracticeMay}</p>
                </FaqItem>
              </FaqGroup>
            </section>
            <section className="faq-group" aria-labelledby="booking-payment">
              <h3 id="booking-payment">{copy.bookingAndPayment}</h3>
              <FaqGroup id="booking-payment-accordion">
                <FaqItem id="faq-answer-5" question={copy.question5}>
                  <p>
                    {copy.sessionsAre60Minutes}
                    <span data-business="rateText">{rateSummary}</span>
                    {copy.minimumBookingIsOne}
                  </p>
                </FaqItem>
                <FaqItem id="faq-answer-8" question={copy.question8}>
                  <p>{copy.pleaseGiveAtLeast}</p>
                </FaqItem>
                <FaqItem id="faq-answer-9" question={copy.question9}>
                  <p>{copy.iWillGenerallyProvide}</p>
                </FaqItem>
                <FaqItem id="faq-answer-10" question={copy.question10}>
                  <p>{copy.paymentIsDueAt}</p>
                </FaqItem>
                <FaqItem id="faq-answer-11" question={copy.question11}>
                  <p>
                    {copy.yesRecurringSessionsAre}
                    <a href={pagePath(locale, 'support') + '#email-support'}>
                      {copy.emailSupport}
                    </a>
                    {copy.toDiscussARegular}
                  </p>
                </FaqItem>
              </FaqGroup>
            </section>
            <aside className="rates" aria-labelledby="faq-help-title">
              <div>
                <h3 id="faq-help-title">{copy.stillNeedHelp}</h3>
                <p>{copy.questionsAboutBookingSession}</p>
              </div>
              <a href={pagePath(locale, 'support')}>{copy.contactSupport}</a>
            </aside>
          </div>
        </section>
        <Closing locale={locale} />
      </main>
    </>
  );
}
