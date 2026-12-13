import Image from 'next/image';
import Link from 'next/link';
import { surveyChooser, surveyServices, surveysHub, type SurveyService, type SurveyTopic } from '@/content/property-surveys';
import { pilot } from '@/content/landing';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import styles from './safety-service-page.module.css';

const hubPath = '/property-surveys';
const servicePath = (service: SurveyService) => `${hubPath}/${service.slug}`;

function QuoteLink() {
  return <a className="button button-dark" href="#request">Request a quote <Icon name="arrow" /></a>;
}

function SurveyHero({ service }: { service?: SurveyService }) {
  const { heading, intro } = service ?? surveysHub;
  const layout = service ? (service.inlineForm ? styles.heroSplit : styles.heroSingle) : styles.hubHeroGrid;
  return (
    <section className={service ? styles.hero : `${styles.hero} ${styles.hubHero}`} aria-labelledby="surveys-heading">
      <Image className={styles.heroImage} src={service?.photo ?? '/images/property-surveys-card-updated.webp'} alt="" fill sizes="100vw" preload />
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          {service ? <><Link href={hubPath}>Property surveys</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name}</span></> : <span aria-current="page">Property surveys</span>}
        </nav>
        <div className={layout}>
          <div className={styles.heroCopy}>
            {!service && <span className={styles.hubLabel}>Property surveys</span>}
            <h1 id="surveys-heading">{heading}</h1>
            <p>{intro}</p>
            {service && <ul className={styles.heroChecklist}>
              {service.benefits.map(benefit => <li key={benefit}><span className="check-circle"><Icon name="check" /></span>{benefit}</li>)}
            </ul>}
            <div className={styles.heroActions}>
              <QuoteLink />
              <a className={service ? 'button button-glass' : styles.hubExplore} href={service ? '#what-you-receive' : '#category-services'}>
                <span>{service ? 'See what you receive' : 'Explore property services'}</span> <Icon name="arrow" />
              </a>
              {pilot.phone && <a className="button button-glass" href={`tel:${pilot.phone}`}><Icon name="phone" /> Call {pilot.phoneLabel}</a>}
            </div>
          </div>
          {service?.inlineForm && <div id="request" className={styles.quotePanel}><LeadForm initialService={service.slug} quote /></div>}
          {!service && <SafetyServiceFinder items={surveyServices.map(item => ({
            title: item.name, description: item.label, icon: item.icon, href: servicePath(item),
          }))} />}
        </div>
      </div>
    </section>
  );
}

function SurveyBenefits() {
  return (
    <div className={`${styles.trustBand} ${styles.hubTrustBand}`}>
      <ul className={styles.hubBenefits} aria-label="Property survey service information">
        {surveysHub.benefits.map(({ title, description, icon }) => (
          <li key={title}><Icon name={icon} /><div><strong>{title}</strong><span>{description}</span></div></li>
        ))}
      </ul>
    </div>
  );
}

function SurveyCards({ services }: { services: SurveyService[] }) {
  return (
    <div className={`${styles.serviceGrid} ${styles.serviceGridNarrow}`}>
      {services.map(service => (
        <Link className={styles.serviceCard} key={service.slug} id={service.slug} href={servicePath(service)}>
          <div className={styles.cardImage}>
            <Image src={service.photo} alt="" fill sizes="(max-width: 560px) calc(100vw - 36px), (max-width: 900px) 46vw, 440px" />
            <span>{service.label}</span>
          </div>
          <div className={styles.cardBody}>
            <h3><Icon name={service.icon} /> {service.name}</h3>
            <p>{service.summary}</p>
            <span className={styles.cardAction} aria-hidden="true">Explore service <Icon name="arrow" /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function SurveyChooser() {
  return (
    <section className={styles.chooser} id="choose-a-service">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>Which service does your property need?</h2>
          <p>Choose the situation that best fits your building or portfolio.</p>
          <QuoteLink />
        </div>
        <div className={styles.chooserOptions}>
          {surveyChooser.map(({ title, body, service }, index) => (
            <details key={title} name="property-survey-chooser" open={index === 0}>
              <summary>{title}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <div className={styles.chooserAnswer}><p>{body}</p><Link href={servicePath(service)}>Explore {service.name.toLowerCase()} <Icon name="arrow" /></Link></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function SurveyTopics({ topics, highlight = false }: { topics: SurveyTopic[]; highlight?: boolean }) {
  return (
    <div className={highlight ? styles.topicGrid : styles.detailTopics}>
      {topics.map(({ title, body, source }) => (
        <article key={title}>
          {highlight && <span className={styles.topicIcon}><Icon name="check" /></span>}
          <h3>{title}</h3><p>{body}</p>
          {source && <a href={source.href}>{source.label}</a>}
        </article>
      ))}
    </div>
  );
}

function SurveyGuide({ service }: { service?: SurveyService }) {
  return (
    <section className={styles.detailBand} id="before-the-visit">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? 'What to know before you book' : 'Asbestos duties, safety reviews and costs'}</h2>
          <p>Understand what to arrange, what records to share and what affects your quote.</p>
          <QuoteLink />
        </div>
        <SurveyTopics topics={service?.topics ?? surveysHub.topics} />
      </div>
    </section>
  );
}

function SurveyFaq({ service }: { service?: SurveyService }) {
  return (
    <section className={styles.faqBand} id="questions">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}><h2>{service ? `${service.name} questions, answered` : 'Property survey questions, answered'}</h2></div>
        <div className={styles.faqList}>
          {(service?.faqs ?? surveysHub.faqs).map(({ question, answer }) => (
            <details key={question} name="property-survey-questions">
              <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function SurveyQuote({ service }: { service?: SurveyService }) {
  return (
    <section className={styles.quoteBand} id={service?.inlineForm ? undefined : 'request'}>
      <div className={`section container ${service?.inlineForm ? styles.quoteClose : styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? `Request a quote for ${service.name.toLowerCase()}` : 'Request a property survey quote'}</h2>
          <p>Have your London postcode, building type and any existing reports handy. Mention planned works, the number of properties or any priority deadlines.</p>
        </div>
        {service?.inlineForm ? <QuoteLink /> : <div className={styles.quotePanel}><LeadForm initialService={service?.slug} quote /></div>}
      </div>
    </section>
  );
}

function RelatedChecks({ service }: { service?: SurveyService }) {
  const asbestos = service?.slug === 'asbestos-management-survey';
  const links = service ? [
    { label: 'Fire risk assessment', href: '/fire-safety/fire-risk-assessment', icon: 'flame' },
    { label: asbestos ? 'Commercial EICR' : 'Residential EICR', href: asbestos ? '/electrical-safety/commercial-eicr' : '/electrical-safety/residential-eicr', icon: 'bolt' },
    { label: 'Gas safety checks', href: '/gas-safety/gas-safety-checks', icon: 'shield' },
  ] : [
    { label: 'Fire safety', href: '/fire-safety', icon: 'flame' },
    { label: 'Electrical safety', href: '/electrical-safety', icon: 'bolt' },
    { label: 'Gas safety', href: '/gas-safety', icon: 'shield' },
  ];

  return (
    <section className="section container" aria-labelledby="related-survey-checks">
      <div className={`${styles.sectionIntro} ${styles.relatedIntro}`}>
        <h2 id="related-survey-checks">Related property safety services</h2>
        {service && <Link className="text-link" href={hubPath}>See all property survey services <Icon name="arrow" /></Link>}
      </div>
      <div className={styles.relatedLinks}>
        {links.map(({ label, href, icon }) => <Link key={href} href={href}><Icon name={icon} /> {label} <Icon name="arrow" /></Link>)}
      </div>
    </section>
  );
}

export function PropertySurveysPage({ service }: { service?: SurveyService }) {
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <SurveyHero service={service} />
        <SurveyBenefits />
        {service ? (
          <section className="section container" id="what-you-receive">
            <div className={styles.sectionIntro}><h2>What you receive</h2><p>Know which documents and next steps to agree with the provider.</p></div>
            <SurveyTopics topics={service.deliverables} highlight />
          </section>
        ) : (
          <>
            <section className="section container" id="category-services">
              <div className={styles.sectionIntro}><h2>Asbestos management surveys and property safety management</h2><p>Choose a specialist survey or coordinate checks and renewal dates across your properties.</p></div>
              <SurveyCards services={surveyServices} />
            </section>
            <SurveyChooser />
          </>
        )}
        <SurveyGuide service={service} />
        {!service && <section className="section container" id="how-survey-enquiries-work">
          <div className={styles.sectionIntro}><h2>How to arrange a survey or safety plan</h2></div>
          <SurveyTopics highlight topics={[
            { title: 'Tell us about the property', body: 'Share its postcode, use and approximate age, together with any survey, register or safety checks you already have.' },
            { title: 'Agree the scope and price', body: 'Confirm what areas, checks and documents are included, and share any access restrictions or planned works.' },
            { title: 'Get the agreed records', body: 'The provider carries out the work and shares the report, register information or renewal schedule you agreed.' },
          ]} />
        </section>}
        <SurveyFaq service={service} />
        {service && <section className="section container" aria-labelledby="related-survey-service">
          <div className={styles.sectionIntro}><h2 id="related-survey-service">Also available</h2></div>
          <SurveyCards services={surveyServices.filter(item => item.slug !== service.slug)} />
        </section>}
        <RelatedChecks service={service} />
        <SurveyQuote service={service} />
      </main>
      <Footer />
    </>
  );
}
