import Image from 'next/image';
import Link from 'next/link';
import { fireHub, getFireService, type FireService } from '@/content/fire-safety';
import { pilot } from '@/content/landing';
import features from '@/content/service-features.json';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import { ServiceBriefBody } from './service-brief-body';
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

export function FireSafetyPage({ service }: { service?: FireService }) {
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <FireHero service={service} />
        <FireBenefits />
        <ServiceBriefBody family="fire-safety" slug={service?.slug} inlineForm={service?.inlineForm} />
      </main>
      <Footer />
    </>
  );
}
