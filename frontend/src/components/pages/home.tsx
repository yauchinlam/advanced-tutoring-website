import { getDictionary, type Locale, pagePath } from '@/lib/i18n';
import { OrganizationData } from '@/components/organization-data';
import { Closing } from '@/components/closing';
import { BookingLink } from '@/components/booking-link';
import { SiteHeader } from '@/components/site-header';

export function HomePage({ locale }: { locale: Locale }) {
  const { home: copy } = getDictionary(locale);
  return (
    <>
      <OrganizationData locale={locale} />
      <SiteHeader locale={locale} current="index" />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="hero-copy col-lg-6">
                <p className="eyebrow">{copy.highSchoolCollegeMathematics}</p>
                <h1 id="hero-title">
                  {copy.mathTutoring}
                  <br />
                  <span>{copy.physicsMadeClear}</span>
                </h1>
                <p>{copy.patientAdaptiveTutoringFor}</p>
                <p>{copy.fromAlgebraAndGeometry}</p>
                <p className="service-location" data-business="locationText">
                  {copy.serviceLocation}
                </p>
                <div className="actions d-flex flex-wrap gap-3">
                  <BookingLink
                    locale={locale}
                    className="btn btn-primary button"
                  >
                    <span data-business="primaryCta">
                      {getDictionary(locale).common.primaryCta}
                    </span>{' '}
                    <span aria-hidden="true">↗</span>
                  </BookingLink>
                  <a
                    className="btn btn-outline-secondary button secondary"
                    href="#expertise"
                  >
                    {copy.exploreSubjects}
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="notebook" aria-hidden="true">
                  <div className="notebook-label">
                    <span>{copy.theLanguageOfUnderstanding}</span>
                    <span>{copy.notebookNotes}</span>
                  </div>
                  <div className="equation">
                    ∫<sub>a</sub>
                    <sup>b</sup>
                    {' f′(x) dx = f(b) − f(a)'}
                  </div>
                  <div className="graph">
                    <span className="axis-x">x</span>
                    <span className="axis-y">y</span>
                  </div>
                  <p className="notebook-note">
                    {copy.conceptConnectionSolution}
                  </p>
                </div>
              </div>
            </div>
            <div
              className="trust-row d-flex flex-wrap"
              aria-label={copy.tutoringFeatures}
            >
              <span>{copy.individualInstruction}</span>
              <span>{copy.highSchoolCollege}</span>
              <span>{copy.onlineInPerson}</span>
              <span>{copy.structuredProblemSolving}</span>
            </div>
          </div>
        </section>
        <section className="audience" aria-labelledby="audience-title">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-4">
                <h2 id="audience-title">{copy.aDifferentExplanationCan}</h2>
              </div>
              <div className="col-lg-8">
                <p>{copy.whetherYoureAStudent}</p>
                <ul className="tags d-flex flex-wrap gap-2">
                  <li>{copy.highSchoolStudents}</li>
                  <li>{copy.honorsApStudents}</li>
                  <li>{copy.collegeUniversityStudents}</li>
                  <li>{copy.mathematicsPhysicsStudents}</li>
                  <li>{copy.engineeringStemStudents}</li>
                  <li>{copy.mathCourseworkForOther}</li>
                  <li>{copy.graduateStudentsCaseBy}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section
          className="section expertise"
          id="expertise"
          aria-labelledby="expertise-title"
        >
          <div className="container">
            <div className="section-top">
              <p className="eyebrow">{copy.coreExpertise}</p>
              <h2 id="expertise-title">
                {copy.rigorousSubjects}
                <br />
                {copy.clearExplanations}
              </h2>
              <p className="intro">{copy.buildTheFoundationsConnect}</p>
            </div>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              <div className="col">
                <article className="subject card h-100">
                  <span className="symbol" aria-hidden="true">
                    x
                  </span>
                  <h3>{copy.algebra}</h3>
                  <p>{copy.strengthenThePrerequisiteSkills}</p>
                  <ul className="topic-list">
                    <li>{copy.equationsInequalities}</li>
                    <li>{copy.functionsGraphs}</li>
                    <li>{copy.symbolicReasoning}</li>
                  </ul>
                </article>
              </div>
              <div className="col">
                <article className="subject card h-100">
                  <span className="symbol" aria-hidden="true">
                    △
                  </span>
                  <h3>{copy.geometry}</h3>
                  <p>{copy.connectDiagramsRelationshipsAnd}</p>
                  <ul className="topic-list">
                    <li>{copy.geometricRelationships}</li>
                    <li>{copy.coordinateGeometry}</li>
                    <li>{copy.proofReasoning}</li>
                  </ul>
                </article>
              </div>
              <div className="col">
                <article className="subject card h-100">
                  <span className="symbol" aria-hidden="true">
                    θ
                  </span>
                  <h3>{copy.trigonometry}</h3>
                  <p>{copy.understandTheRelationshipsBehind}</p>
                  <ul className="topic-list">
                    <li>{copy.anglesTheUnitCircle}</li>
                    <li>{copy.trigonometricFunctions}</li>
                    <li>{copy.identitiesEquations}</li>
                  </ul>
                </article>
              </div>
              <div className="col">
                <article className="subject card h-100">
                  <span className="symbol" aria-hidden="true">
                    ƒ
                  </span>
                  <h3>{copy.precalculus}</h3>
                  <p>{copy.buildAConnectedFoundation}</p>
                  <ul className="topic-list">
                    <li>{copy.functionsTransformations}</li>
                    <li>{copy.exponentialLogarithmicFunctions}</li>
                    <li>{copy.preparationForCalculus}</li>
                  </ul>
                </article>
              </div>
              <div className="col">
                <article className="subject card h-100">
                  <span className="symbol" aria-hidden="true">
                    ∫
                  </span>
                  <h3>{copy.calculus}</h3>
                  <p>{copy.connectRatesOfChange}</p>
                  <ul className="topic-list">
                    <li>{copy.calculusIIi}</li>
                    <li>{copy.calculusIiiMultivariableCalculus}</li>
                    <li>{copy.differentialEquations}</li>
                  </ul>
                </article>
              </div>
              <div className="col">
                <article className="subject card h-100">
                  <span className="symbol" aria-hidden="true">
                    P
                  </span>
                  <h3>{copy.statistics}</h3>
                  <p>{copy.developCarefulReasoningAbout}</p>
                  <ul className="topic-list">
                    <li>{copy.probabilityDistributions}</li>
                    <li>{copy.estimation}</li>
                    <li>{copy.hypothesisTesting}</li>
                  </ul>
                </article>
              </div>
              <div className="col">
                <article className="subject card h-100">
                  <span className="symbol" aria-hidden="true">
                    ψ
                  </span>
                  <h3>{copy.physics}</h3>
                  <p>{copy.connectMathematicalReasoningTo}</p>
                  <ul className="topic-list">
                    <li>{copy.mechanics}</li>
                    <li>{copy.electricityMagnetism}</li>
                    <li>{copy.oscillationsWaves}</li>
                  </ul>
                </article>
              </div>
              <div className="col">
                <aside className="subject-note h-100">
                  <p className="eyebrow">{copy.beyondTheCoreCourses}</p>
                  <h3>{copy.takingAdvancedCollegeMathematics}</h3>
                  <p>{copy.shareYourSyllabusAnd}</p>
                </aside>
              </div>
            </div>
          </div>
        </section>
        <section
          className="section"
          id="approach"
          aria-labelledby="approach-title"
        >
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-5">
                <p className="eyebrow">{copy.teachingApproach}</p>
                <h2 id="approach-title">
                  {copy.understandTheWhy}
                  <br />
                  {copy.thenSolveTheHow}
                </h2>
                <p className="intro">{copy.aUsefulSessionGoes}</p>
                <p className="principle">
                  {copy.successfulTutoringShouldEventually}
                </p>
              </div>
              <div className="col-lg-7">
                <ol className="steps mb-0">
                  <li>
                    <div>
                      <h3>{copy.identifyTheConceptualGap}</h3>
                      <p>{copy.startWithYourQuestions}</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <h3>{copy.rebuildTheUnderlyingConcept}</h3>
                      <p>{copy.repairMissingPrerequisitesBefore}</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <h3>{copy.workThroughRepresentativeProblems}</h3>
                      <p>{copy.connectTheoryToPractice}</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <h3>{copy.explainTheReasoningYourself}</h3>
                      <p>{copy.talkThroughTheSolution}</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <h3>{copy.developAnIndependentStrategy}</h3>
                      <p>{copy.identifyPatternsPracticeA}</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
        <section className="section" aria-labelledby="about-preview-title">
          <div className="container">
            <p className="eyebrow">{copy.meetYourTutor}</p>
            <h2 id="about-preview-title">{copy.aPatientGuideThrough}</h2>
            <p className="intro">{copy.learnAboutTheTeaching}</p>
            <a href={pagePath(locale, 'about')}>
              {copy.getToKnowYour}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <Closing locale={locale} />
      </main>
    </>
  );
}
