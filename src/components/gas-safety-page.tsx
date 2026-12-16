import Image from 'next/image';
import Link from 'next/link';
import { gasHub, gasHubPath, gasServices, type GasService } from '@/content/gas-safety';
import { pilot } from '@/content/landing';
import { GasEmergency } from './gas-emergency';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import { ServiceBriefBody } from './service-brief-body';
import styles from './safety-service-page.module.css';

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

export function GasSafetyPage({ service }: { service?: GasService }) {
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <GasEmergency />
        <GasHero service={service} />
        <GasBenefits />
        <ServiceBriefBody family="gas-safety" slug={service?.route} initialService={service?.slug} inlineForm={service?.inlineForm} />
      </main>
      <Footer />
    </>
  );
}
