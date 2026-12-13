import Image from 'next/image';
import Link from 'next/link';
import { gasChooser, gasHub, gasHubPath, gasRegisterGuide, gasServices, type GasFaq, type GasService, type GasTopic } from '@/content/gas-safety';
import { pilot } from '@/content/landing';
import { GasEmergency } from './gas-emergency';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import styles from './safety-service-page.module.css';
import gasStyles from './gas-safety-page.module.css';

const servicePath = (service: GasService) => `${gasHubPath}/${service.route}`;

function QuoteLink() {
  return <a className="button button-dark" href="#request">Request a quote <Icon name="arrow" /></a>;
}

function GasHero({ service }: { service?: GasService }) {
  const { heading, intro } = service ?? gasHub;
  const layout = service ? (service.inlineForm ? styles.heroSplit : styles.heroSingle) : styles.hubHeroGrid;
  return (
    <section className={service ? styles.hero : `${styles.hero} ${styles.hubHero}`} aria-labelledby="gas-heading">
      <Image className={styles.heroImage} src={service?.photo ?? '/images/services-meters.webp'} alt="" fill sizes="100vw" preload />
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          {service ? <><Link href={gasHubPath}>Gas safety</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name}</span></> : <span aria-current="page">Gas safety</span>}
        </nav>
        <div className={layout}>
          <div className={styles.heroCopy}>
            {!service && <span className={styles.hubLabel}>Gas safety</span>}
            <h1 id="gas-heading">{heading}</h1>
            <p>{intro}</p>
            {service && <ul className={styles.heroChecklist}>
              {service.benefits.map(benefit => <li key={benefit}><span className="check-circle"><Icon name="check" /></span>{benefit}</li>)}
            </ul>}
            <div className={styles.heroActions}>
              <QuoteLink />
              <a className={service ? 'button button-glass' : styles.hubExplore} href={service ? '#what-you-receive' : '#category-services'}>
                <span>{service ? 'See what you receive' : 'Explore gas safety services'}</span> <Icon name="arrow" />
              </a>
              {pilot.phone && <a className="button button-glass" href={`tel:${pilot.phone}`}><Icon name="phone" /> Call {pilot.phoneLabel}</a>}
            </div>
          </div>
          {service?.inlineForm && <div id="request" className={styles.quotePanel}><LeadForm initialService={service.slug} quote /></div>}
          {!service && <SafetyServiceFinder items={gasServices.map(item => ({
            title: item.name, description: item.label, icon: item.icon, href: servicePath(item),
          }))} />}
        </div>
      </div>
    </section>
  );
}

function GasBenefits() {
  return (
    <div className={`${styles.trustBand} ${styles.hubTrustBand}`}>
      <ul className={styles.hubBenefits} aria-label="Gas safety service information">
        {gasHub.benefits.map(({ title, description, icon }) => (
          <li key={title}><Icon name={icon} /><div><strong>{title}</strong><span>{description}</span></div></li>
        ))}
      </ul>
    </div>
  );
}

function GasCards({ services }: { services: GasService[] }) {
  return (
    <div className={`${styles.serviceGrid} ${gasStyles.services}`}>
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

function GasChooser() {
  return (
    <section className={styles.chooser} id="choose-a-service">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>Which gas safety service does your property need?</h2>
          <p>Find the right starting point for your home or rental property.</p>
          <QuoteLink />
        </div>
        <div className={styles.chooserOptions}>
          {gasChooser.map(({ title, body, service }, index) => (
            <details key={title} name="gas-service-chooser" open={index === 0}>
              <summary>{title}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <div className={styles.chooserAnswer}><p>{body}</p><Link href={servicePath(service)}>Explore {service.name.toLowerCase()} <Icon name="arrow" /></Link></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function GasTopics({ topics, highlight = false }: { topics: GasTopic[]; highlight?: boolean }) {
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

function GasGuide({ service }: { service?: GasService }) {
  return (
    <section className={styles.detailBand} id="before-the-visit">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? 'What to know before you book' : 'Gas safety duties, checks and costs'}</h2>
          <p>Know what to arrange, what the provider needs from you and what paperwork to keep.</p>
          {service?.slug !== 'carbon-monoxide-alarms' && <a className="text-link" href={gasRegisterGuide.href}>{gasRegisterGuide.label} <Icon name="arrow" /></a>}
        </div>
        <GasTopics topics={service?.topics ?? gasHub.topics} />
      </div>
    </section>
  );
}

function GasFaq({ service }: { service?: GasService }) {
  const questions: GasFaq[] = service?.faqs ?? gasHub.faqs;
  return (
    <section className={styles.faqBand} id="questions">
      <div className={`section container ${styles.split}`}>
        <div className={styles.sectionIntro}><h2>{service ? `${service.name} questions, answered` : 'Gas safety questions, answered'}</h2></div>
        <div className={styles.faqList}>
          {questions.map(({ question, answer, source }) => (
            <details key={question} name="gas-safety-questions">
              <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
              <p>{answer}{source && <> <a className={gasStyles.sourceLink} href={source.href}>{source.label}</a></>}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function GasQuote({ service }: { service?: GasService }) {
  return (
    <section className={styles.quoteBand} id={service?.inlineForm ? undefined : 'request'}>
      <div className={`section container ${service?.inlineForm ? styles.quoteClose : styles.split}`}>
        <div className={styles.sectionIntro}>
          <h2>{service ? `Request a quote for ${service.name.toLowerCase()}` : 'Request a gas safety quote'}</h2>
          <p>Have your London postcode, property type and a list of appliances or alarms handy. The provider confirms the scope, price and timing before the visit.</p>
        </div>
        {service?.inlineForm ? <QuoteLink /> : <div className={styles.quotePanel}><LeadForm initialService={service?.slug} quote /></div>}
      </div>
    </section>
  );
}

function GasHubContent() {
  return (
    <>
      <section className="section container" id="category-services">
        <div className={styles.sectionIntro}><h2>Our gas safety services</h2><p>Compare gas appliance checks and carbon monoxide alarm services for your property.</p></div>
        <GasCards services={gasServices} />
      </section>
      <GasChooser />
      <GasGuide />
      <section className="section container" id="how-gas-enquiries-work">
        <div className={styles.sectionIntro}><h2>How to arrange a gas safety visit</h2></div>
        <GasTopics highlight topics={[
          { title: 'Tell us about the property', body: 'Share the postcode, building use and the appliances or alarms you need checked.' },
          { title: 'Agree the work and price', body: 'Confirm what the visit covers, when access is available and what record you need.' },
          { title: 'Keep the record', body: 'The engineer or installer carries out the agreed work and supplies the paperwork for your records.' },
        ]} />
      </section>
      <GasFaq />
      <RelatedPropertyServices />
    </>
  );
}

function RelatedPropertyServices() {
  return (
    <section className="section container" aria-labelledby="related-property-services">
      <div className={styles.sectionIntro}><h2 id="related-property-services">Other property safety services</h2></div>
      <div className={styles.relatedLinks}>
        <Link href="/fire-safety"><Icon name="flame" /> Fire safety <Icon name="arrow" /></Link>
        <Link href="/electrical-safety"><Icon name="bolt" /> Electrical safety <Icon name="arrow" /></Link>
        <Link href="/property-surveys"><Icon name="building" /> Property surveys <Icon name="arrow" /></Link>
      </div>
    </section>
  );
}

function GasDetailContent({ service }: { service: GasService }) {
  return (
    <>
      <section className="section container" id="what-you-receive">
        <div className={styles.sectionIntro}><h2>What you receive</h2><p>Know what the visit covers and what to keep with your property records.</p></div>
        <GasTopics topics={service.deliverables} highlight />
      </section>
      <GasGuide service={service} />
      <GasFaq service={service} />
      <section className="section container" aria-labelledby="related-gas-services">
        <div className={`${styles.sectionIntro} ${styles.relatedIntro}`}>
          <h2 id="related-gas-services">Related gas safety service</h2>
          <Link className="text-link" href={gasHubPath}>See all gas safety services <Icon name="arrow" /></Link>
        </div>
        <GasCards services={gasServices.filter(item => item.slug !== service.slug)} />
      </section>
    </>
  );
}

export function GasSafetyPage({ service }: { service?: GasService }) {
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <GasEmergency />
        <GasHero service={service} />
        <GasBenefits />
        {service ? <GasDetailContent service={service} /> : <GasHubContent />}
        <GasQuote service={service} />
      </main>
      <Footer />
    </>
  );
}
