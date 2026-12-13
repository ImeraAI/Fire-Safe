import Image from 'next/image';
import Link from 'next/link';
import { electricalChooser, electricalHub, electricalServices } from '@/content/electrical-safety';
import { pilot } from '@/content/landing';
import features from '@/content/service-features.json';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import styles from './safety-service-page.module.css';

type Service = (typeof electricalServices)[number];
const hubPath = '/electrical-safety';
const servicePath = (slug: string) => `${hubPath}/${slug}`;

const cardImages: Record<string, string> = {
  'residential-eicr': features['residential-eicr'].hero,
  'commercial-eicr': features['commercial-eicr'].second,
  'pat-testing': features['pat-testing'].second,
  'consumer-unit-replacement': features['consumer-unit-replacement'].hero,
};

function QuoteLink() {
  return <a className="button button-dark" href="#request">Request a quote <Icon name="arrow" /></a>;
}

function HeroServiceFinder() {
  return (
    <SafetyServiceFinder items={[
      { title: 'EICR inspections', description: 'Electrical installation reports', icon: 'document', links: [
        { label: 'Residential EICR', href: servicePath('residential-eicr') },
        { label: 'Commercial EICR', href: servicePath('commercial-eicr') },
      ] },
      { title: 'PAT testing', description: 'Portable appliance testing', icon: 'plug', href: servicePath('pat-testing') },
      { title: 'Consumer units', description: 'Fuse board upgrades', icon: 'circuit', href: servicePath('consumer-unit-replacement') },
    ]} />
  );
}

function ElectricalHero({ service, inlineForm }: { service?: Service; inlineForm: boolean }) {
  const content = service ?? electricalHub;
  const photo = service ? cardImages[service.slug] : '/images/electrical-safety-card.webp';
  return (
    <section className={service ? styles.hero : `${styles.hero} ${styles.hubHero}`} aria-labelledby="electrical-heading">
      <Image className={styles.heroImage} src={photo} alt="" fill sizes="100vw" preload />
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          {service ? <><Link href={hubPath}>Electrical safety</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name}</span></> : <span aria-current="page">Electrical safety</span>}
        </nav>
        <div className={service ? (inlineForm ? styles.heroSplit : styles.heroSingle) : styles.hubHeroGrid}>
          <div className={styles.heroCopy}>
            {!service && <span className={styles.hubLabel}>Electrical safety</span>}
            <h1 id="electrical-heading">{content.heading}</h1>
            <p>{content.intro}</p>
            {service && <ul className={styles.heroChecklist}>
              {service.benefits.map(benefit => <li key={benefit}><span className="check-circle"><Icon name="check" /></span>{benefit}</li>)}
            </ul>}
            <div className={styles.heroActions}>
              <QuoteLink />
              <a className={service ? 'button button-glass' : styles.hubExplore} href={service ? '#what-you-receive' : '#category-services'}>
                <span>{service ? 'See what you receive' : 'Explore electrical services'}</span> <Icon name="arrow" />
              </a>
              {pilot.phone && <a className="button button-glass" href={`tel:${pilot.phone}`}><Icon name="phone" /> Call {pilot.phoneLabel}</a>}
            </div>
          </div>
          {inlineForm && <div className={styles.quotePanel} id="request"><LeadForm initialService={service?.slug} quote /></div>}
          {!service && <HeroServiceFinder />}
        </div>
      </div>
    </section>
  );
}

function ElectricalTrust({ hub }: { hub: boolean }) {
  if (hub) {
    return (
      <ul className={styles.hubBenefits} aria-label="Electrical service information">
        {electricalHub.benefits.map(({ icon, title, description }) => (
          <li key={title}>
            <Icon name={icon} />
            <div><strong>{title}</strong><span>{description}</span></div>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={'container ' + styles.trust} aria-label="Electrical service information">
      <li><Icon name="location" /> London properties</li>
      <li><Icon name="building" /> Homes and businesses</li>
      <li><Icon name="check" /> Quote agreed before the visit</li>
    </ul>
  );
}

function ServiceCards({ services }: { services: Service[] }) {
  return (
    <div className={styles.serviceGrid}>
      {services.map(service => (
        <Link className={styles.serviceCard} key={service.slug} id={service.slug} href={servicePath(service.slug)}>
          <div className={styles.cardImage}>
            <Image src={cardImages[service.slug]} alt="" fill sizes="(max-width: 560px) calc(100vw - 36px), (max-width: 1000px) 45vw, 410px" />
            <span>{service.deliverable}</span>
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

function ServiceChooser() {
  return (
    <section className={styles.chooser} id="choose-a-service">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>Which electrical service does your property need?</h2>
          <p>Choose what sounds like your situation to see the recommended starting point.</p>
          <QuoteLink />
        </div>
        <div className={styles.chooserOptions}>
          {electricalChooser.map(({ prompt, slug, answer }, index) => (
            <details key={slug} name="electrical-service-chooser" open={index === 0}>
              <summary>{prompt}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <div className={styles.chooserAnswer}>
                <p>{answer}</p>
                <Link href={servicePath(slug)}>See recommended service <Icon name="arrow" /></Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ElectricalFaq({ service }: { service?: Service }) {
  return (
    <section className={styles.faqBand} id="questions">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? `${service.name} questions, answered` : 'Electrical safety questions, answered'}</h2>
          <p>Find out what to expect before you arrange a visit.</p>
        </div>
        <div className={styles.faqList}>
          {(service ?? electricalHub).faqs.map(({ question, answer }) => (
            <details key={question} name="electrical-questions">
              <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteSection({ service, inlineForm }: { service?: Service; inlineForm: boolean }) {
  return (
    <section className={styles.quoteBand} id={inlineForm ? undefined : 'request'}>
      <div className={`section container ${inlineForm ? styles.quoteClose : styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? `${service.name} quote` : 'Request an electrical safety quote'}</h2>
          <p>Have your London postcode, property type and any previous reports handy. The provider confirms the scope, price and timing before work is arranged.</p>
          {pilot.phone && <p><a className={styles.contactLink} href={`tel:${pilot.phone}`}>Call {pilot.phoneLabel}</a></p>}
        </div>
        {inlineForm ? <QuoteLink /> : <div className={styles.quotePanel}><LeadForm initialService={service?.slug} quote /></div>}
      </div>
    </section>
  );
}

function HubContent() {
  return (
    <>
      <section className="section container" id="category-services">
        <div className={styles.sectionIntro}>
          <h2>Electrical safety inspections and upgrades</h2>
          <p>Compare the checks and paperwork available for your property.</p>
        </div>
        <ServiceCards services={electricalServices} />
      </section>
      <ServiceChooser />
      <section className="section container" id="how-electrical-enquiries-work">
        <div className={styles.sectionIntro}>
          <h2>How to arrange an electrical safety visit</h2>
        </div>
        <ol className={styles.topicGrid}>
          <li><span className={styles.topicIcon}><Icon name="location" /></span><h3>Tell us about the property</h3><p>Share your postcode, how the property is used and the work you have in mind.</p></li>
          <li><span className={styles.topicIcon}><Icon name="check" /></span><h3>Agree the scope and price</h3><p>Confirm what is included, what access the provider needs and when the work can take place.</p></li>
          <li><span className={styles.topicIcon}><Icon name="shield" /></span><h3>Get the agreed paperwork</h3><p>After the visit, your provider issues the report, test record or installation certificate for the work carried out.</p></li>
        </ol>
      </section>
      <ElectricalFaq />
      <section className="section container" aria-labelledby="related-electrical-hub">
        <div className={styles.sectionIntro}><h2 id="related-electrical-hub">Other property safety services</h2></div>
        <div className={styles.relatedLinks}>
          <Link href="/fire-safety"><Icon name="flame" /> Fire safety <Icon name="arrow" /></Link>
          <Link href="/gas-safety"><Icon name="shield" /> Gas safety <Icon name="arrow" /></Link>
          <Link href="/property-surveys"><Icon name="building" /> Property surveys <Icon name="arrow" /></Link>
        </div>
      </section>
    </>
  );
}

function DetailContent({ service }: { service: Service }) {
  return (
    <>
      <section className="section container" id="what-you-receive">
        <div className={styles.sectionIntro}>
          <h2>What you receive</h2>
          <p>Know what to expect and what to keep in your property records.</p>
        </div>
        <div className={styles.topicGrid}>
          {service.deliverables.map(({ title, body, source }) => (
            <article key={title}>
              <span className={styles.topicIcon}><Icon name="check" /></span>
              <h3>{title}</h3><p>{body}</p>
              {source && <a href={source.href}>{source.label}</a>}
            </article>
          ))}
        </div>
      </section>
      <section className={styles.detailBand} id="before-the-visit">
        <div className={`section container ${styles.split}`}>
          <div className={styles.sectionIntro}>
            <h2>What to know before the visit</h2>
            <p>Plan access, understand the scope and prepare the details that affect your quote.</p>
            <QuoteLink />
          </div>
          <div className={styles.detailTopics}>
            {service.topics.map(({ title, body, source }) => (
              <article key={title}><h3>{title}</h3><p>{body}</p>{source && <a href={source.href}>{source.label}</a>}</article>
            ))}
          </div>
        </div>
      </section>
      <ElectricalFaq service={service} />
      <section className="section container" aria-labelledby="related-electrical-services">
        <div className={`${styles.sectionIntro} ${styles.relatedIntro}`}>
          <h2 id="related-electrical-services">Other electrical safety services</h2>
          <Link className="text-link" href={hubPath}>See all electrical services <Icon name="arrow" /></Link>
        </div>
        <ServiceCards services={electricalServices.filter(item => item.slug !== service.slug)} />
      </section>
    </>
  );
}

export function ElectricalSafetyPage({ service }: { service?: Service }) {
  const inlineForm = Boolean(service && service.slug !== 'consumer-unit-replacement');
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <ElectricalHero service={service} inlineForm={inlineForm} />
        <div className={service ? styles.trustBand : `${styles.trustBand} ${styles.hubTrustBand}`}><ElectricalTrust hub={!service} /></div>
        {service ? <DetailContent service={service} /> : <HubContent />}
        <QuoteSection service={service} inlineForm={inlineForm} />
      </main>
      <Footer />
    </>
  );
}
