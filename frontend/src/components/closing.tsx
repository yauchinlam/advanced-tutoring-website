import { getDictionary, type Locale } from '@/lib/i18n';
import { BookingLink } from './booking-link';

export function Closing({ locale }: { locale: Locale }) {
  const { closing: copy } = getDictionary(locale);
  return (
    <section
      className="container closing d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between gap-4"
      aria-labelledby="closing-title"
    >
      <div>
        <h2 id="closing-title">
          {copy.haveADifficultCourse}
          <br />
          {copy.orExamComingUp}
        </h2>
        <p>{copy.whetherYoureSeekingHelp}</p>
      </div>
      <BookingLink locale={locale} className="btn btn-primary button">
        {getDictionary(locale).common.primaryCta}{' '}
        <span aria-hidden="true">↗</span>
      </BookingLink>
    </section>
  );
}
