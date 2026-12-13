import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Footer, Header } from '@/components/landing-sections';
import { propertyFaqSections } from '@/content/property-faqs';
import { FaqDirectory } from './faq-directory';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Property Safety FAQs for London Landlords | London Fire Safety Group',
  description: 'Clear answers on landlord safety certificates, EICR, gas safety, fire risk assessments, fire doors, alarms and asbestos surveys in London, with typical costs.',
  alternates: { canonical: '/resources/faqs' },
};

export default function PropertyFaqPage() {
  return (
    <>
      <Header />
      <main id="main">
        <header className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/resources">Resources</Link><span aria-hidden="true">/</span>
                <span aria-current="page">FAQs</span>
              </nav>
              <h1>Property Safety FAQs for London Landlords, Agents and Owners</h1>
              <p>Find out which fire, electrical and gas checks or property surveys you may need, what they involve and how much to budget in London.</p>
              <div className={styles.heroLinks}>
                <Link href="/resources/cost-guides">Cost guides <Icon name="arrow" /></Link>
                <Link href="/resources/safety-guides">Safety guides <Icon name="arrow" /></Link>
              </div>
            </div>
            <div className={styles.heroImage}>
              <Image src="/images/services-building.webp" alt="" fill preload sizes="(max-width: 800px) 100vw, 35vw" />
            </div>
          </div>
        </header>
        <FaqDirectory sections={propertyFaqSections} />
        <section className={`container ${styles.quote}`} aria-labelledby="faq-quote-title">
          <div>
            <h2 id="faq-quote-title">Get a Quote for Your Property Safety Checks</h2>
            <p>When the service launches, tell us your postcode, building type and the checks you need. We’ll help you find suitable providers and agree the scope and price before any work starts. There’s no payment when you enquire.</p>
            <p className={styles.preview}>The current enquiry form is a preview.</p>
          </div>
          <Link className="button button-dark" href="/contact#request">Get a quote <Icon name="arrow" /></Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
