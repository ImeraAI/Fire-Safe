import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CoverageSection } from '@/components/coverage-section';
import { Icon } from '@/components/icon';
import { Header, Footer, PoweredByBackBeam } from '@/components/landing-sections';
import { LeadForm } from '@/components/lead-form';
import { audiences } from '@/content/audiences';
import { audienceGuidance, certificateCards, enquirySteps, guideCards, homeFaqs, lawCards, reasons, serviceCards } from '@/content/home';
import { pilot } from '@/content/landing';
import { BriefLinks } from './resources/brief-links';
import styles from './home.module.css';

export const metadata: Metadata = {
  title: 'Landlord Safety Certificates London | Fire, Gas, Electrical',
  description: 'Landlord safety certificates and property safety services in London. Fire, gas and electrical checks. Price confirmed before any work.',
  alternates: { canonical: '/' },
};

const benefits = [
  'Checks for rented homes, HMOs and workplaces',
  'Certificates or reports for completed checks',
  'Price agreed before work is booked',
  'London enquiries by postcode',
  'No payment when you enquire',
];

function HomeHero() {
  return (
    <header className={styles.hero} id="home">
      <Image className={styles.heroImage} src="/images/london-fire-safety-hero-navy-red.png" alt="" fill preload sizes="100vw" />
      <div className={`container ${styles.heroContent}`}>
        <div className={styles.heroCopy}>
          <h1>Landlord Safety Certificates and Property Safety Services in London</h1>
          <p>Arrange gas safety records, electrical reports (EICRs), fire risk assessments and alarm checks through one enquiry. We help landlords, agents, businesses and homeowners find suitable professionals for each check.</p>
          <ul className={styles.benefits}>{benefits.map(benefit => <li key={benefit}><Icon name="check" />{benefit}</li>)}</ul>
          <div className={styles.heroActions}>
            <a className="button button-dark" href="#request">Get a Quote <Icon name="arrow" /></a>
            <a className={`button ${styles.secondary}`} href="#services">See our services <Icon name="arrow" /></a>
          </div>
        </div>
      </div>
    </header>
  );
}

function ServiceSections() {
  return (
    <>
      <section id="services" className={`container ${styles.section}`} aria-labelledby="home-services-heading">
        <h2 id="home-services-heading">Fire, Electrical, Gas and Property Safety Services in London</h2>
        <p>Most London properties need more than one check. Choose the category that matches your property, or <a href="#request">ask about several at once</a>.</p>
        <ul className={styles.serviceGrid}>
          {serviceCards.map(card => (
            <li key={card.href} className={styles.serviceCard}>
              <div className={styles.servicePhoto}><Image src={card.image} alt="" fill sizes="(max-width: 540px) 92vw, (max-width: 980px) 45vw, 300px" /></div>
              <div className={styles.cardBody}>
                <Icon className={styles.cardIcon} name={card.icon} />
                <h3>{card.title}</h3><p>{card.body}</p>
                <Link className={styles.textLink} href={card.href}>{card.action} <Icon name="arrow" /></Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.soft} id="certificates" aria-labelledby="home-certificates-heading">
        <div className={`container ${styles.section}`}>
          <h2 id="home-certificates-heading">Safety Certificates and Reports for London Landlords and Owners</h2>
          <p>These checks end in a certificate or a written report, issued by the provider who carries out the work, and together they make up the landlord safety certificates most rented properties need. Each card opens the page with the details.</p>
          <ul className={styles.certificateGrid}>
            {certificateCards.map(card => (
              <li className={styles.infoCard} key={card.href}>
                <Icon className={styles.cardIcon} name={card.icon} />
                <h3>{card.title}</h3><p>{card.body}</p>
                <Link className={styles.textLink} href={card.href}>{card.action} <Icon name="arrow" /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function AudienceAndProcess() {
  return (
    <>
      <section id="how-it-works" aria-labelledby="home-process-heading">
        <div className={`container ${styles.section} ${styles.process}`}>
          <div className={styles.processIntro}>
            <h2 id="home-process-heading">How to Arrange Property Safety Checks in London in 4 Steps</h2>
            <p>Arranging safety checks should not mean chasing several companies. Start with the property, and we narrow the list down.</p>
            <a className={`button button-dark ${styles.processAction}`} href="#request">Start an enquiry <Icon name="arrow" /></a>
          </div>
          <div>
            <ol className={styles.processSteps} role="list">
              {enquirySteps.map(([title, body], index) => (
                <li key={title}>
                  <span className={styles.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.processNote}>
              <Icon name="document" />
              <p>An enquiry is not a booking. London Fire Safety Group connects you with providers. The provider carries out the work and issues the certificate or report.</p>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.soft} id="who-we-help" aria-labelledby="home-audiences-heading">
        <div className={`container ${styles.section}`}>
          <h2 id="home-audiences-heading">Safety Checks for Homeowners, Landlords, Agents and Businesses in London</h2>
          <p>A family home, a rented flat, a block of flats and an office carry different duties. Here is how we help each one.</p>
          <ul className={styles.audienceGrid}>{audiences.map(audience => {
            const guidance = audienceGuidance[audience.id];
            return <li className={styles.infoCard} key={audience.id}>
              <Icon className={styles.cardIcon} name={audience.icon} />
              <h3>{guidance.title}</h3><p>{guidance.body}</p>
              <a className={styles.textLink} href={`/contact?audience=${audience.id}&service=${audience.service}#request`}>{audience.cta} <Icon name="arrow" /></a>
            </li>;
          })}</ul>
        </div>
      </section>
    </>
  );
}

function GuidanceSections() {
  return (
    <>
      <section className={styles.why} id="why-us" aria-labelledby="home-why-heading">
        <div className={`container ${styles.whyGrid}`}>
          <div><h2 id="home-why-heading">Why Choose London Fire Safety Group for Property Compliance Services</h2><p>Fire, gas and electrical work is often split between separate companies, each with its own paperwork and renewal dates. London Fire Safety Group offers property compliance services built around one enquiry for every check a property needs.</p></div>
          <ul>{reasons.map(([title, body, icon]) => <li key={title}><Icon name={icon} /><div><h3>{title}</h3><p>{body}</p></div></li>)}</ul>
        </div>
      </section>
      <section className={`container ${styles.section}`} id="landlord-duties" aria-labelledby="home-law-heading">
        <h2 id="home-law-heading">Landlord Safety Certificates and the Law in England</h2>
        <p>Landlords in England have separate legal duties for gas, electrical and fire safety. These are the main rules. Duties depend on the property, so check current government guidance or take professional advice.</p>
        <ul className={styles.lawGrid}>{lawCards.map(card => (
          <li className={styles.infoCard} key={card.href}>
            <h3>{card.title}</h3>
            <p><BriefLinks text={card.body} links={{ 'gas safety checks page': '/gas-safety/gas-safety-checks', 'GOV.UK guidance for landlords': card.source }} /></p>
            <Link className={styles.textLink} href={card.href}>{card.label} <Icon name="arrow" /></Link>
            <a className={styles.sourceLink} href={card.source}>{card.sourceLabel}</a>
          </li>
        ))}</ul>
        <p>Each certificate has its own renewal date, so <Link href="/property-surveys/property-safety-management">keep them together and diarise the expiry dates</Link>.</p>
      </section>
      <section className={styles.soft} id="guides" aria-labelledby="home-guides-heading">
        <div className={`container ${styles.section}`}>
          <h2 id="home-guides-heading">Guides and Costs for London Landlords and Property Owners</h2>
          <ul className={styles.guideGrid}>{guideCards.map(card => (
            <li key={card.href}><Link href={card.href}><div><h3>{card.title}</h3><p>{card.body}</p></div><Icon name="arrow" /></Link></li>
          ))}</ul>
          <p><Link className={styles.textLink} href="/resources">See all guides and cost guides <Icon name="arrow" /></Link></p>
        </div>
      </section>
    </>
  );
}

function HomeFaqAndQuote() {
  return (
    <>
      <section className={`container ${styles.section} ${styles.faq}`} id="faqs" aria-labelledby="home-faq-heading">
        <div><h2 id="home-faq-heading">Property Safety Questions Answered</h2><Link className={styles.textLink} href="/resources/faqs">Browse all FAQs <Icon name="arrow" /></Link></div>
        <div className={styles.accordion}>
          {homeFaqs.map(({ question, answer, links }) => (
            <details key={question}>
              <summary><h3>{question}</h3><span className="faq-plus" aria-hidden="true">+</span></summary>
              <div className={styles.answer}><p><BriefLinks text={answer} links={{ "Gas Safe Register": "https://www.gassaferegister.co.uk/" }} /></p><ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></div>
            </details>
          ))}
        </div>
      </section>
      <section className={styles.quote} aria-labelledby="home-quote-heading">
        <div className={`container ${styles.quoteGrid}`}>
          <div>
            <h2 id="home-quote-heading">Get a Quote for Your Property Safety Checks</h2>
            <p>Tell us your postcode, building type and the checks you need. We help you arrange the right fire, gas and electrical checks with suitable professionals, and we confirm scope and price before any work starts. Prefer to talk? Call {pilot.phone ? <a href={`tel:${pilot.phone}`}>{pilot.phoneLabel}</a> : "[phone number]"}.</p>
            {!pilot.phone && <Link className={styles.textLink} href="/contact">Contact us by email <Icon name="arrow" /></Link>}
            <PoweredByBackBeam />
          </div>
          <div className={styles.quoteForm} id="request"><LeadForm detailsFor="home" /></div>
        </div>
      </section>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Header quoteHref="#request" />
      <main id="main">
        <HomeHero />
        <ul className={`container ${styles.trust}`} aria-label="Company and enquiry information">
          <li><Icon name="building" /><a href="https://find-and-update.company-information.service.gov.uk/company/17096331">BACKBEAM LTD · 17096331</a></li>
          <li><Icon name="location" /><Link href="/contact#contact-details-heading">Registered office in Sutton</Link></li>
          <li><Icon name="shield" />Gas work by Gas Safe registered engineers</li>
        </ul>
        <ServiceSections />
        <AudienceAndProcess />
        <GuidanceSections />
        <HomeFaqAndQuote />
        <CoverageSection />
      </main>
      <Footer />
    </>
  );
}
