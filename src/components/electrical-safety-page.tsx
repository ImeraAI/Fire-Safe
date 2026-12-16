import Image from 'next/image';
import Link from 'next/link';
import { electricalHub, electricalServices } from '@/content/electrical-safety';
import { pilot } from '@/content/landing';
import features from '@/content/service-features.json';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import { ServiceBriefBody } from './service-brief-body';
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

export function ElectricalSafetyPage({ service }: { service?: Service }) {
  const inlineForm = Boolean(service && service.slug !== 'consumer-unit-replacement');
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <ElectricalHero service={service} inlineForm={inlineForm} />
        <div className={service ? styles.trustBand : `${styles.trustBand} ${styles.hubTrustBand}`}><ElectricalTrust hub={!service} /></div>
        <ServiceBriefBody family="electrical-safety" slug={service?.slug} inlineForm={inlineForm} />
      </main>
      <Footer />
    </>
  );
}
