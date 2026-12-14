import { Fragment } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Header, Footer, PoweredByBackBeam } from '@/components/landing-sections';
import { Icon } from '@/components/icon';
import { serviceCards } from '@/content/services';
import { ResourceContents } from '../resources/resource-contents';
import { about } from './copy';
import { ServiceCardStrip } from './service-card-strip';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: about.title,
  description: about.description,
  alternates: { canonical: '/about' },
};

const principleIcons = ['people', 'shield', 'building', 'phone'];
const serviceTopics = [
  ['Provider checks', 'provider-checks'],
  ['Who does the work', 'who-does-the-work'],
  ['Quality and complaints', 'quality-and-complaints'],
  ['Availability and response', 'availability'],
  ['Technology and AI', 'technology-and-ai'],
  ['Privacy', 'privacy'],
] as const;
const contents = [
  ['Who we are', 'who-we-are'],
  ['What we do', 'what-we-do'],
  ['How it works', 'how-it-works'],
  ...serviceTopics,
  ['Our principles', 'principles'],
  ['Our services', 'services'],
  ['Where we work', 'coverage'],
  ['FAQs', 'faqs'],
  ['Get in touch', 'get-in-touch'],
  ['Company information', 'company-information'],
] as const;
const serviceIds = ['fire-safety', 'electrical-safety', 'gas-safety', 'property-surveys'] as const;
const copyLinks: Record<string, string> = {
  'info@backbeam.com': 'mailto:info@backbeam.com',
  'privacy notice': '/privacy-policy',
  'our homepage': '/#request',
  '999': 'tel:999',
  '0800 111 999': 'tel:0800111999',
};

function LinkedCopy({ text }: { text: string }) {
  return text.split(/(info@backbeam\.com|privacy notice|our homepage|0800 111 999|\b999\b)/).map((part, index) => (
    copyLinks[part] ? <a href={copyLinks[part]} key={index}>{part}</a> : <Fragment key={index}>{part}</Fragment>
  ));
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className={`container ${styles.hero}`}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">About us</span></nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className="eyebrow">{about.eyebrow}</span>
              <h1>{about.heading}</h1>
              <p>{about.intro}</p>
              <a className="button button-dark" href="/contact#request">Get a Quote <Icon name="arrow" /></a>
              <PoweredByBackBeam />
            </div>
            <figure className={styles.heroPhoto}>
              <Image src="/images/london-fire-safety-hero-navy-red.png" alt="Fire safety professional handling a hose beside a London Fire Safety Group vehicle" fill sizes="(max-width: 760px) 100vw, 50vw" preload />
            </figure>
          </div>
        </section>
        <p className={`container ${styles.trackRecord}`}>{about.trust}</p>

        <div className={`container ${styles.layout}`}>
          <ResourceContents links={contents} related={{ label: 'Contact us', href: '/contact' }} panel />
          <div className={styles.body}>
            <section id="who-we-are" data-resource-topic="who-we-are" className={styles.story}>
              <h2>Who We Are</h2>
              <div>
                {about.who.map(text => <p key={text}>{text}</p>)}
                <h3>Why We Exist</h3>
                <p>{about.why}</p>
              </div>
            </section>

            <section id="what-we-do" data-resource-topic="what-we-do" className={styles.story}>
              <h2>What We Do and What We Don’t</h2>
              <div>
                <h3>What We Do</h3>
                <ul>{about.whatWeDo.map(text => <li key={text}>{text}</li>)}</ul>
                <h3>What We Don’t Do</h3>
                <p>{about.whatWeDontDo}</p>
              </div>
            </section>

            <section id="how-it-works" data-resource-topic="how-it-works" className={styles.story}>
              <h2>How We Arrange Your Safety Checks</h2>
              <ol>{about.steps.map(text => <li key={text}>{text}</li>)}</ol>
            </section>

            {about.serviceInformation.map(([title, paragraphs], index) => {
              const [, id] = serviceTopics[index];
              return (
                <section id={id} data-resource-topic={id} className={styles.story} key={id}>
                  <h2>{title}</h2>
                  <div>{paragraphs.map(text => <p key={text}><LinkedCopy text={text} /></p>)}</div>
                </section>
              );
            })}

            <section id="principles" data-resource-topic="principles" className={`${styles.story} ${styles.principles}`} aria-labelledby="about-principles-title">
              <h2 id="about-principles-title">Our Principles</h2>
              <div className={styles.principleGrid}>
                {about.principles.map(([title, body], index) => (
                  <article className={styles.principle} key={title}>
                    <div className={styles.principleMarker} aria-hidden="true">
                      <Icon name={principleIcons[index]} />
                    </div>
                    <div><h3>{title}</h3><p>{body}</p></div>
                  </article>
                ))}
              </div>
            </section>

            <section id="services" data-resource-topic="services" className={styles.story} aria-labelledby="about-services-title">
              <h2 id="about-services-title">Our Services</h2>
              <p className={styles.swipeHint}>Swipe to see all {serviceIds.length} categories <Icon name="arrow" /></p>
              <ServiceCardStrip>
                {about.services.map(([title, description], index) => {
                  const id = serviceIds[index];
                  const card = serviceCards[id];
                  return (
                    <li key={id}>
                      <a className={styles.serviceCard} data-service={id} href={'/' + id} aria-labelledby={`about-${id}-title`} aria-describedby={`about-${id}-details`}>
                        <div className={styles.servicePreview}>
                          <div className={styles.servicePhoto}>
                            <Image src={card.image} alt="" fill sizes="(max-width: 500px) 84vw, (max-width: 760px) 420px, (max-width: 900px) 45vw, (max-width: 1150px) 38vw, 240px" />
                          </div>
                          <div className={styles.serviceCopy}>
                            <span className={styles.serviceBadge}><Icon name={card.icon} /></span>
                            <h3 id={`about-${id}-title`}>{title}:</h3>
                            <div className={styles.serviceSummary}>
                              <p id={`about-${id}-details`}>{description}</p>
                              <span className={styles.serviceArrow}><Icon name="arrow" /></span>
                            </div>
                          </div>
                        </div>
                        <div className={styles.serviceDetails} aria-hidden="true">
                          <strong className={styles.serviceTitle}>{title}:</strong>
                          <p>{description}</p>
                          <span className={styles.serviceArrow}><Icon name="arrow" /></span>
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ServiceCardStrip>
            </section>

            <section id="coverage" data-resource-topic="coverage" className={styles.story}>
              <h2>Where We Work</h2>
              <p><LinkedCopy text={about.coverage} /></p>
            </section>

            <section id="faqs" data-resource-topic="faqs" className={styles.story} aria-labelledby="about-faq-heading">
              <h2 id="about-faq-heading">Questions About London Fire Safety Group</h2>
              <div className={styles.faq}>
                {about.faqs.map(([question, answer]) => (
                  <details key={question}>
                    <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                    <p><LinkedCopy text={answer} /></p>
                  </details>
                ))}
              </div>
            </section>

            <section id="get-in-touch" data-resource-topic="get-in-touch" className={`${styles.story} ${styles.contact}`} aria-labelledby="about-contact-heading">
              <h2 id="about-contact-heading">Get in Touch</h2>
              <div>
                {about.contact.map(text => <p key={text}><LinkedCopy text={text} /></p>)}
                <a className="button button-dark" href="/contact#request">Get a Quote <Icon name="arrow" /></a>
              </div>
            </section>

            <section id="company-information" data-resource-topic="company-information" className={styles.story}>
              <h2>Company Information</h2>
              <div>
                <dl className={styles.company}>{about.company.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}</dl>
                <p>{about.companySummary}</p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
