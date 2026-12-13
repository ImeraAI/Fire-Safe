import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer, PoweredByBackBeam } from '@/components/landing-sections';
import { LeadForm } from '@/components/lead-form';
import { Icon } from '@/components/icon';
import { pilot } from '@/content/landing';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact Us | Fire, Gas and Electrical Safety Quotes London',
  description: 'Contact London Fire Safety Group for a quote on fire, gas, electrical and survey checks across London. Scope and price confirmed before any work. Enquire online.',
  alternates: { canonical: '/contact' },
};

const contactEmail = pilot.email || 'info@backbeam.com';

const steps = [
  ['Review your property details', 'We check the property type and the checks you need.'],
  ['Confirm the scope and price', 'We explain what’s included and agree the price before any work is booked.'],
  ['Connect you with a provider', 'We look for an independent provider who covers your area and property type. Gas work goes to a Gas Safe registered engineer.'],
  ['Receive your record or report', 'The provider carries out the work and issues the relevant certificate or report. An enquiry is not a booking.'],
];

const services = [
  ['Fire safety', '/fire-safety', 'shield', 'Risk assessments, fire doors, alarms, extinguishers and emergency lighting.'],
  ['Electrical safety', '/electrical-safety', 'bolt', 'Residential and commercial EICRs, PAT testing and consumer units.'],
  ['Gas safety', '/gas-safety', 'flame', 'Gas safety checks and carbon monoxide alarms.'],
  ['Property surveys', '/property-surveys', 'building', 'Asbestos surveys and property safety management.'],
];

const questions = [
  ['How quickly will someone respond?', 'You can contact us by email. When the live phone service launches, we plan for our AI assistant to answer calls around the clock and pass the details to our team. Appointment times will depend on the provider and your postcode.'],
  ['Does it cost anything to make an enquiry?', 'There is no charge to enquire. We confirm the price before you agree to a booking.'],
  ['Can I mention certificates or reports I already have?', 'Yes. Note any existing gas safety records, EICRs or fire risk assessments in the message box. Their dates and findings can help identify what is due.'],
  ['Can you help with an urgent call-out?', 'The planned service will take urgent enquiries and may connect you with an independent provider. Availability and arrival times will depend on the provider and your location. For a fire, suspected gas leak or carbon monoxide alarm, follow the emergency guidance at the top of this page.'],
  ['Will I speak to an AI assistant or a person?', 'The planned phone service will use an AI assistant to gather the initial details, with a member of the team following up. The website preview does not trigger a call.'],
];

function EmergencyNotice() {
  return (
    <aside className={styles.emergency} aria-labelledby="contact-emergency-heading">
      <div className={`container ${styles.emergencyInner}`}>
        <h2 id="contact-emergency-heading">In an emergency, call for help</h2>
        <div className={styles.emergencyNumbers}>
          <span>Fire <a href="tel:999">999</a></span>
          <span>Gas or CO <a href="tel:0800111999">0800 111 999</a></span>
        </div>
        <details className={styles.emergencyDetails}>
          <summary>Emergency guidance</summary>
          <div className={styles.emergencyAdvice}>
            <p>Use the emergency numbers for immediate help. The quote form is for routine enquiries.</p>
            <p><strong>Fire.</strong> Get out, stay out and call <a href="tel:999">999</a>.</p>
            <p><strong>Suspected gas leak.</strong> Avoid electrical switches and flames. If it’s safe, open doors and windows on your way out. Call the National Gas Emergency Service on <a href="tel:0800111999">0800 111 999</a> from outside and wait for the all-clear before returning. <a href="https://cadentgas.com/smell-gas">Cadent guidance</a>.</p>
            <p><strong>Carbon monoxide.</strong> Get outside and wait for advice before going back in. Call <a href="tel:0800111999">0800 111 999</a> from outside if you suspect a gas appliance is leaking carbon monoxide. Call <a href="tel:111">NHS 111</a> if you have symptoms, or <a href="tel:999">999</a> for severe symptoms such as difficulty breathing. <a href="https://www.nhs.uk/conditions/carbon-monoxide-poisoning/">NHS guidance</a>.</p>
          </div>
        </details>
      </div>
    </aside>
  );
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        <header className={styles.hero}>
          <div className="container">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact us</span></nav>
            <h1>Contact us for a London property safety quote</h1>
            <p>Tell us about your property and the checks you need. One enquiry can cover fire, gas, electrical and survey checks. We agree the scope and price before any work is booked.</p>
          </div>
        </header>
        <EmergencyNotice />

        <div className={`container ${styles.layout}`}>
          <aside className={styles.contact} aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">Get in touch</h2>
            <a className={styles.email} href={`mailto:${contactEmail}`}><Icon name="mail" /><span><small>Email us</small><strong>{contactEmail}</strong></span><Icon name="arrow" /></a>
            {pilot.phone && <a className={styles.email} href={`tel:${pilot.phone}`}><Icon name="phone" /><span><small>Call us</small><strong>{pilot.phoneLabel}</strong></span><Icon name="arrow" /></a>}
            <div className={styles.details}>
              <h3>Enquiries and call-outs</h3>
              <p>Our planned phone service will accept enquiries 24 hours a day, seven days a week. An AI assistant will take the details and pass them to our team. Any urgent call-out will depend on an available independent provider in your area.</p>
              <h3>Registered office</h3>
              <address>Flat 4, Aspects, 1 Throwley Way<br />Sutton, Surrey, SM1 4FD<br />United Kingdom</address>
              <p>London Fire Safety Group is operated by <a href="https://find-and-update.company-information.service.gov.uk/company/17096331">BACKBEAM LTD</a>, registered in England and Wales, company number 17096331.</p>
            </div>
            <PoweredByBackBeam />
          </aside>
          <div className={styles.form} id="request"><LeadForm detailsFor="contact" /></div>
        </div>

        <section className={`container ${styles.section}`} aria-labelledby="contact-steps">
          <h2 id="contact-steps">What happens after you enquire?</h2>
          <p>London Fire Safety Group connects landlords, agents, businesses and homeowners with independent safety providers. <Link href="/about">Read more about us</Link>.</p>
          <ol className={styles.steps}>{steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </section>

        <section className={`container ${styles.section}`} aria-labelledby="contact-services">
          <h2 id="contact-services">What can we help you with?</h2>
          <p>Choose a service category or tell us about your property if you’re unsure.</p>
          <ul className={styles.services}>{services.map(([title, href, icon, description]) => (
            <li key={href}><Link href={href}><Icon name={icon} /><span><strong>{title}</strong><span>{description}</span></span><Icon name="arrow" /></Link></li>
          ))}</ul>
          <p><Link href="/resources/safety-guides#landlord-checklist">Landlord safety certificates guide</Link></p>
        </section>

        <section className={`container ${styles.coverage}`} aria-labelledby="contact-coverage">
          <Icon name="location" />
          <div><h2 id="contact-coverage">London coverage</h2><p>Our planned service covers all 32 London boroughs and the City. Provider availability depends on the service and postcode. <Link href="/#coverage-heading">See the London coverage list</Link>.</p></div>
        </section>

        <section className={`container ${styles.section} ${styles.faq}`} aria-labelledby="contact-faqs">
          <h2 id="contact-faqs">Questions about your enquiry</h2>
          {questions.map(([question, answer]) => (
            <details key={question}><summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>
          ))}
          <details><summary>How will you use my details?<span className="faq-plus" aria-hidden="true">+</span></summary><p>The preview form keeps details in your browser. We use information you send by email to respond to your enquiry. The <Link href="/privacy-policy">privacy notice</Link> explains how we handle your information and your rights.</p></details>
        </section>
      </main>
      <Footer />
    </>
  );
}
