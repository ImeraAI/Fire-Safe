import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer, PoweredByBackBeam } from '@/components/landing-sections';
import { LeadForm } from '@/components/lead-form';
import { Icon } from '@/components/icon';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact Us | Fire, Gas and Electrical Safety Quotes London',
  description: 'Contact London Fire Safety Group for a quote on fire, gas, electrical and survey checks across London. Scope and price confirmed before any work. Enquire online.',
  alternates: { canonical: '/contact' },
};

const steps = [
  'We read what you have sent and check the property type and the checks you need.',
  'The service, what is included and the price are confirmed before any work is booked.',
  'We connect you with an independent provider who covers your area and works with your type of property. Gas work goes to Gas Safe registered engineers.',
  'The provider carries out the work and issues the certificate or report. An enquiry is not a booking.',
];

const services = [
  ['Fire safety', '/fire-safety', 'shield', 'risk assessments, fire doors, alarms, extinguishers and emergency lighting'],
  ['Electrical safety', '/electrical-safety', 'bolt', 'EICR, PAT testing and consumer units'],
  ['Gas safety', '/gas-safety', 'flame', 'gas safety checks and carbon monoxide alarms'],
  ['Property surveys', '/property-surveys', 'building', 'asbestos surveys and property safety management'],
];

const questions = [
  ['How quickly will someone respond?', 'Our enquiry channel is available 24 hours a day, 7 days a week, and calls are answered immediately by our AI assistant, which passes a summary to our team. Once your enquiry is captured, we move it into our process as soon as possible. How soon a provider or appointment is available depends on the request and the provider’s capacity.'],
  ['Does it cost anything to make an enquiry?', 'No. There is no charge to enquire, and no payment is taken until the price is agreed and the work is booked.'],
  ['Can I mention certificates or reports I already have?', 'Yes. A previous gas safety record, EICR or fire risk assessment helps us work out what is due, and you can mention them in the message box.'],
  ['Can you help with an urgent call-out?', 'Yes. Our enquiry line takes urgent requests 24 hours a day, 7 days a week, and we arrange emergency call-outs through independent providers who cover your area. Availability and arrival times depend on the provider and your location, and answering a call immediately does not guarantee an emergency response. If there is a fire, a gas leak or a carbon monoxide alarm, call 999 or 0800 111 999 first, as set out at the top of this page.'],
  ['Will I speak to an AI assistant or a person?', 'Both. Our AI assistant answers inbound calls immediately and captures your details, and a member of our team then follows up with you.'],
];

function EmergencyNotice() {
  return (
    <aside className={styles.emergency} aria-labelledby="contact-emergency-heading">
      <div className={`container ${styles.emergencyInner}`}>
        <h2 id="contact-emergency-heading">In an emergency, do not use this form.</h2>
        <div className={styles.emergencyNumbers}>
          <span>Fire <a href="tel:999">999</a></span>
          <span>Gas or CO <a href="tel:0800111999">0800 111 999</a></span>
        </div>
        <details className={styles.emergencyDetails}>
          <summary>Emergency guidance</summary>
          <div className={styles.emergencyAdvice}>
            <p><strong>Fire:</strong> call <a href="tel:999">999</a>.</p>
            <p><strong>Gas leak:</strong> if you smell gas or think there is a leak, do not use switches or naked flames, open windows, leave the property and call the National Gas Emergency Service on <a href="tel:0800111999">0800 111 999</a>.</p>
            <p><strong>Carbon monoxide:</strong> if an alarm sounds, get into fresh air and call <a href="tel:0800111999">0800 111 999</a>. Seek medical help if you feel unwell.</p>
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
            <p>Tell us about your London property and the checks you need, and we will come back with the next step. Whether you are a landlord, an agent, a business owner or a homeowner, one enquiry can cover fire, gas, electrical and survey checks. Scope and price are agreed before any work is booked.</p>
          </div>
        </header>
        <EmergencyNotice />

        <div className={`container ${styles.layout}`}>
          <aside className={styles.contact} aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">Get in touch</h2>
            <a className={styles.email} href="mailto:info@backbeam.com"><Icon name="mail" /><span><small>Email:</small>{' '}<strong>info@backbeam.com</strong></span><Icon name="arrow" /></a>
            <div className={styles.details}>
              <p><strong>Enquiries:</strong> taken 24 hours a day, 7 days a week. Calls are answered immediately by our AI assistant, and a member of our team follows up.</p>
              <p><strong>Response:</strong> our AI assistant responds at any time, day or night, and once your enquiry is captured it moves into our process straight away.</p>
              <p><strong>Emergency call-outs:</strong> available 24 hours a day, 7 days a week. We arrange them through independent providers, so availability and arrival times depend on the provider and your location.</p>
              <address><strong>Registered office:</strong> Flat 4, Aspects, 1 Throwley Way, Sutton, Surrey, SM1 4FD, United Kingdom</address>
              <p><strong>Company:</strong> London Fire Safety Group is operated by BACKBEAM LTD, registered in England and Wales, company number 17096331.</p>
            </div>
            <PoweredByBackBeam />
          </aside>
          <div className={styles.form} id="request"><LeadForm detailsFor="contact" /></div>
        </div>

        <section className={`container ${styles.section}`} aria-labelledby="contact-steps">
          <h2 id="contact-steps">What happens after you enquire?</h2>
          <p>London Fire Safety Group connects landlords, agents, businesses and homeowners across London with independent providers for fire, gas, electrical and survey checks. <Link href="/about/">Read more about us</Link>.</p>
          <ol className={styles.steps}>{steps.map(step => <li key={step}><p>{step}</p></li>)}</ol>
        </section>

        <section className={`container ${styles.section}`} aria-labelledby="contact-services">
          <h2 id="contact-services">What can we help you with?</h2>
          <p>Pick the category that fits your property, or tell us about it and we will help you choose.</p>
          <ul className={styles.services}>{services.map(([title, href, icon, description]) => (
            <li key={href}><Link href={href}><Icon name={icon} /><span><strong>{title}:</strong>{' '}<span>{description}</span></span><Icon name="arrow" /></Link></li>
          ))}</ul>
          <p>For more on what landlords need, see our <Link href="/resources/safety-guides/">landlord safety certificates guide</Link>.</p>
        </section>

        <section className={`container ${styles.coverage}`} aria-labelledby="contact-coverage">
          <Icon name="location" />
          <div><h2 id="contact-coverage">London coverage</h2><p>We arrange safety checks across all 32 London boroughs and the City. Enter your postcode in the form and we confirm availability. Learn more <Link href="/about/">about the London Fire Safety Group</Link>.</p></div>
        </section>

        <section className={`container ${styles.section} ${styles.faq}`} aria-labelledby="contact-faqs">
          <h2 id="contact-faqs">Questions about your enquiry</h2>
          {questions.map(([question, answer], index) => (
            <details key={question} open={index === 0 ? true : undefined}><summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>
          ))}
          <details><summary>How will you use my details?<span className="faq-plus" aria-hidden="true">+</span></summary><p>We use it to answer your enquiry and arrange the checks you ask for, and we share relevant details with the provider being considered for the work. We do not sell customer data, and we keep a limited set of information for up to one year. Our <Link href="/privacy-policy/">privacy notice</Link> explains how we handle it.</p></details>
        </section>
      </main>
      <Footer />
    </>
  );
}
