import Image from 'next/image';
import Link from 'next/link';
import { fireChooser, fireHub, fireServices, getFireService, type FireFaq, type FireService, type FireTopic } from '@/content/fire-safety';
import { pilot } from '@/content/landing';
import features from '@/content/service-features.json';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import styles from './safety-service-page.module.css';

const hubPath = '/fire-safety';
const servicePath = (slug: string) => `${hubPath}/${slug}`;

function serviceLinks(slugs: FireService['related']) {
  return slugs.flatMap(slug => {
    const service = getFireService(slug);
    return service ? [{ label: service.name, href: servicePath(slug) }] : [];
  });
}

const finderItems = [
  { title: 'Assessments & reports', description: 'Fire risk and strategy reports', icon: 'document',
    links: serviceLinks(['fire-risk-assessment', 'fire-strategy-report']) },
  { title: 'Alarms & lighting', description: 'Installation, testing and maintenance', icon: 'bolt',
    links: serviceLinks(['fire-alarm-installation-testing', 'emergency-lighting', 'smoke-heat-alarms']) },
  { title: 'Doors & extinguishers', description: 'Inspections and equipment servicing', icon: 'shield',
    links: serviceLinks(['fire-door-inspection', 'fire-extinguisher-servicing']) },
];

function QuoteLink() {
  return <a className="button button-dark" href="#request">Request a quote <Icon name="arrow" /></a>;
}

function FireHero({ service }: { service?: FireService }) {
  const { heading, intro } = service ?? fireHub;
  const image = service ? features[service.slug].hero : '/images/fire-safety-card.webp';
  const layout = service ? (service.inlineForm ? styles.heroSplit : styles.heroSingle) : styles.hubHeroGrid;
  return (
    <section className={service ? styles.hero : `${styles.hero} ${styles.hubHero}`} aria-labelledby="fire-heading">
      <Image className={styles.heroImage} src={image} alt="" fill sizes="100vw" preload />
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          {service ? (
            <><Link href={hubPath}>Fire safety</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name}</span></>
          ) : <span aria-current="page">Fire safety</span>}
        </nav>
        <div className={layout}>
          <div className={styles.heroCopy}>
            {!service && <span className={styles.hubLabel}>Fire safety</span>}
            <h1 id="fire-heading">{heading}</h1>
            <p>{intro}</p>
            {service && <ul className={styles.heroChecklist}>
              {service.benefits.map(benefit => <li key={benefit}><span className="check-circle"><Icon name="check" /></span>{benefit}</li>)}
            </ul>}
            <div className={styles.heroActions}>
              <QuoteLink />
              <a className={service ? 'button button-glass' : styles.hubExplore} href={service ? '#what-you-receive' : '#category-services'}>
                <span>{service ? 'See what you receive' : 'Explore fire safety services'}</span> <Icon name="arrow" />
              </a>
              {pilot.phone && <a className="button button-glass" href={`tel:${pilot.phone}`}><Icon name="phone" /> Call {pilot.phoneLabel}</a>}
            </div>
          </div>
          {service?.inlineForm && <div className={styles.quotePanel} id="request"><LeadForm initialService={service.slug} quote /></div>}
          {!service && <SafetyServiceFinder items={finderItems} />}
        </div>
      </div>
    </section>
  );
}

function FireBenefits() {
  return (
    <div className={`${styles.trustBand} ${styles.hubTrustBand}`}>
      <ul className={styles.hubBenefits} aria-label="Fire safety service information">
        {fireHub.benefits.map(benefit => (
          <li key={benefit.title}>
            <Icon name={benefit.icon} />
            <div><strong>{benefit.title}</strong><span>{benefit.description}</span></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FireCards({ services }: { services: FireService[] }) {
  return (
    <div className={styles.serviceGrid}>
      {services.map(service => (
        <Link className={styles.serviceCard} id={service.slug} key={service.slug} href={servicePath(service.slug)}>
          <div className={styles.cardImage}>
            <Image src={features[service.slug].hero} alt="" fill sizes="(max-width: 560px) calc(100vw - 36px), (max-width: 1000px) 45vw, 410px" />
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

function TopicCards({ topics, highlight = false }: { topics: FireTopic[]; highlight?: boolean }) {
  return (
    <div className={highlight ? styles.topicGrid : styles.detailTopics}>
      {topics.map(({ title, body, source }) => (
        <article key={title}>
          {highlight && <span className={styles.topicIcon}><Icon name="check" /></span>}
          <h3>{title}</h3>
          <p>{body}</p>
          {source && <a href={source.href}>{source.label}</a>}
        </article>
      ))}
    </div>
  );
}

function FireChooser() {
  return (
    <section className={styles.chooser} id="choose-a-service">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>Which fire safety service does your property need?</h2>
          <p>Choose the type of property you look after to see where to start.</p>
          <QuoteLink />
        </div>
        <div className={styles.chooserOptions}>
          {fireChooser.map(({ title, body, services }, index) => (
            <details key={title} name="fire-service-chooser" open={index === 0}>
              <summary>{title}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <div className={styles.chooserAnswer}>
                <p>{body}</p>
                <ul className={styles.fireChooserLinks}>
                  {serviceLinks(services).map(link => <li key={link.href}><Link href={link.href}>{link.label} <Icon name="arrow" /></Link></li>)}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FireTopics({ service }: { service?: FireService }) {
  return (
    <section className={styles.detailBand} id="before-the-visit">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? 'What to know before you book' : 'Fire safety duties, checks and costs'}</h2>
          <p>{service ? 'Use these details to plan the work and compare quotes.' : 'Understand your responsibilities and what to discuss with a provider.'}</p>
          <QuoteLink />
        </div>
        <TopicCards topics={service?.topics ?? fireHub.topics} />
      </div>
    </section>
  );
}

function FireFaq({ service }: { service?: FireService }) {
  const questions: FireFaq[] = service?.faqs ?? fireHub.faqs;
  return (
    <section className={styles.faqBand} id="questions">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? `${service.name} questions, answered` : 'Fire safety questions, answered'}</h2>
          <p>Find out what to expect before arranging the work.</p>
        </div>
        <div className={styles.faqList}>
          {questions.map(({ question, answer }) => (
            <details key={question} name="fire-safety-questions">
              <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FireQuote({ service }: { service?: FireService }) {
  return (
    <section className={styles.quoteBand} id={service?.inlineForm ? undefined : 'request'}>
      <div className={`section container ${service?.inlineForm ? styles.quoteClose : styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? `${service.name} quote` : 'Request a fire protection quote'}</h2>
          <p>Have your London postcode, building type and any existing reports handy. The provider confirms the scope, price and timing before the work is booked.</p>
        </div>
        {service?.inlineForm ? <QuoteLink /> : <div className={styles.quotePanel}><LeadForm initialService={service?.slug} quote /></div>}
      </div>
    </section>
  );
}

function FireHubContent() {
  return (
    <>
      <section className="section container" id="category-services">
        <div className={styles.sectionIntro}>
          <h2>Fire protection services for London properties</h2>
          <p>Explore assessments, inspections, alarms and equipment servicing.</p>
        </div>
        <FireCards services={fireServices} />
      </section>
      <FireChooser />
      <FireTopics />
      <section className="section container" id="how-fire-enquiries-work">
        <div className={styles.sectionIntro}><h2>How to arrange a fire safety visit</h2></div>
        <TopicCards highlight topics={[
          { title: 'Tell us about the property', body: 'Share the postcode, building use, services you need and any existing reports.' },
          { title: 'Agree the scope and price', body: 'Confirm what is included, which areas need access and when the provider can attend.' },
          { title: 'Keep the agreed paperwork', body: 'Your provider carries out the agreed work and issues the report, service record or installation paperwork.' },
        ]} />
      </section>
      <FireFaq />
      <section className="section container" aria-labelledby="related-fire-hub">
        <div className={styles.sectionIntro}><h2 id="related-fire-hub">Other property safety services</h2></div>
        <div className={styles.relatedLinks}>
          <Link href="/electrical-safety"><Icon name="bolt" /> Electrical safety <Icon name="arrow" /></Link>
          <Link href="/gas-safety"><Icon name="shield" /> Gas safety <Icon name="arrow" /></Link>
          <Link href="/property-surveys"><Icon name="building" /> Property surveys <Icon name="arrow" /></Link>
        </div>
      </section>
    </>
  );
}

function FireDetailContent({ service }: { service: FireService }) {
  const related = service.related.map(getFireService).filter((item): item is FireService => Boolean(item));
  return (
    <>
      <section className="section container" id="what-you-receive">
        <div className={styles.sectionIntro}><h2>What you receive</h2><p>Know what is included and what to keep with your building records.</p></div>
        <TopicCards topics={service.deliverables} highlight />
      </section>
      <FireTopics service={service} />
      <FireFaq service={service} />
      <section className="section container" aria-labelledby="related-fire-services">
        <div className={`${styles.sectionIntro} ${styles.relatedIntro}`}>
          <h2 id="related-fire-services">Other fire safety services</h2>
          <Link className="text-link" href={hubPath}>See all fire safety services <Icon name="arrow" /></Link>
        </div>
        <FireCards services={related} />
      </section>
    </>
  );
}

export function FireSafetyPage({ service }: { service?: FireService }) {
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <FireHero service={service} />
        <FireBenefits />
        {service ? <FireDetailContent service={service} /> : <FireHubContent />}
        <FireQuote service={service} />
      </main>
      <Footer />
    </>
  );
}
