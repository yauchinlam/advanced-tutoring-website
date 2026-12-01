import { getDictionary, type Locale } from '@/lib/i18n';
import { Closing } from '@/components/closing';
import { siteConfig } from '@/lib/site-config';
import { SiteHeader } from '@/components/site-header';

export function AboutPage({ locale }: { locale: Locale }) {
  const { about: copy } = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} current="about" />
      <main id="main">
        <section className="section page-intro" aria-labelledby="page-title">
          <div className="container">
            <p className="eyebrow">{copy.aboutYourTutor}</p>
            <h1 id="page-title">{copy.meetYauchinMLam}</h1>
            <p className="intro">{copy.getToKnowThe}</p>
          </div>
        </section>
        <section
          className="section credentials"
          id="credentials"
          aria-labelledby="credentials-title"
        >
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-5">
                <p className="eyebrow">{copy.academicProfile}</p>
                <img
                  className="tutor-headshot img-fluid"
                  src="/assets/yauchin-lam-headshot.jpg"
                  alt={copy.yauchinMLamMath}
                  width="400"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
                <h2 id="credentials-title">
                  {copy.meet}
                  <span data-business="publicName">
                    {siteConfig.publicName}
                  </span>
                  .
                </h2>
                <p className="profile-title" data-business="professionalTitle">
                  {copy.professionalTitle}
                </p>
                <p>{copy.aMathematicsGraduateOf}</p>
                <p>{copy.iEnjoyTheTheory}</p>
                <p>{copy.questionsAreEncouragedThere}</p>
              </div>
              <div className="col-lg-7">
                <dl className="profile-details mb-0">
                  <div>
                    <dt>{copy.mathematicsEducation}</dt>
                    <dd>{copy.bSInPure}</dd>
                  </div>
                  <div>
                    <dt>{copy.physicsBackground}</dt>
                    <dd>{copy.minorInPhysicsWith}</dd>
                  </div>
                  <div>
                    <dt>{copy.tutoringExperience}</dt>
                    <dd>{copy.approximatelyFourYearsOf}</dd>
                  </div>
                  <div>
                    <dt>{copy.teachingMentoring}</dt>
                    <dd>{copy.teachingAndTaExperience}</dd>
                  </div>
                  <div>
                    <dt>{copy.professionalApplication}</dt>
                    <dd>{copy.seniorSoftwareEngineerAnd}</dd>
                  </div>
                  <div>
                    <dt>{copy.serviceBackground}</dt>
                    <dd>{copy.uSNavyVeteran}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
        <Closing locale={locale} />
      </main>
    </>
  );
}
