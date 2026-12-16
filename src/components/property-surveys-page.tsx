import Image from 'next/image';
import Link from 'next/link';
import { surveyServices, surveysHub, type SurveyService } from '@/content/property-surveys';
import { pilot } from '@/content/landing';
import { Icon } from './icon';
import { Footer, Header } from './landing-sections';
import { LeadForm } from './lead-form';
import { SafetyServiceFinder } from './safety-service-finder';
import { ServiceBriefBody } from './service-brief-body';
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

export function PropertySurveysPage({ service }: { service?: SurveyService }) {
  return (
    <>
      <Header />
      <main id="main" className={styles.page}>
        <SurveyHero service={service} />
        <SurveyBenefits />
        <ServiceBriefBody family="property-surveys" slug={service?.slug} inlineForm={service?.inlineForm} />
      </main>
      <Footer />
    </>
  );
}
