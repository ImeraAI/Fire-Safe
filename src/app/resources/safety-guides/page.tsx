import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Footer, Header } from '@/components/landing-sections';
import { inspectionChecks, landlordChecklist, propertyChecks, safetyGuideGroups, safetyGuideSources } from '@/content/safety-guides';
import { ResourceContents } from '../resource-contents';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Property Safety Guides for London Landlords and Owners',
  description: 'Plain-English guides to landlord safety certificates and gas, electrical and fire safety checks in London: who needs each check, how often, and what you receive.',
  alternates: { canonical: '/resources/safety-guides' },
};

const jumpLinks = [
  ['Which checks do I need?', 'property-checks'],
  ['At a glance', 'at-a-glance'],
  ['Landlord checklist', 'landlord-checklist'],
  ['Fire', 'fire'],
  ['Electrical', 'electrical'],
  ['Gas', 'gas'],
  ['Surveys and management', 'surveys'],
  ['Keeping certificates', 'certificates'],
  ['Arrange your checks', 'arrange'],
] as const;

function ComparisonTable({ headings, rows, labelId, stacked = false }: { headings: string[]; rows: string[][]; labelId: string; stacked?: boolean }) {
  return (
    <div className={styles.tableFrame}>
      <table className={stacked ? styles.stackedTable : styles.propertyTable} role="table" aria-labelledby={labelId}>
        <thead role="rowgroup"><tr role="row">{headings.map(heading => <th key={heading} scope="col" role="columnheader">{heading}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {rows.map(([name, ...cells]) => (
            <tr key={name} role="row">
              <th scope="row" role="rowheader">{name}</th>
              {cells.map((text, index) => (
                <td key={headings[index + 1]} role="cell">
                  {stacked && <span className={styles.fieldLabel} aria-hidden="true">{headings[index + 1]}</span>}
                  {text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SafetyGuidesPage() {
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
                <span aria-current="page">Safety guides</span>
              </nav>
              <h1>Property Safety Guides for London Landlords, Agents and Owners</h1>
              <p>Find out which fire, electrical and gas checks apply to your property, how often to arrange them and what records you’ll receive. This guide covers England.</p>
              <a className={styles.heroAction} href="#property-checks">Find your property checks <Icon name="arrow" /></a>
            </div>
            <div className={styles.heroImage}>
              <Image src="/images/safety-first.webp" alt="Weathered orange steps marked ‘Safety First’" fill preload sizes="(max-width: 760px) 90vw, (max-width: 1400px) 38vw, 530px" />
            </div>
          </div>
        </header>

        <div className={`container ${styles.layout}`}>
          <ResourceContents links={jumpLinks} related={{ href: '/resources/cost-guides', label: 'Compare typical costs' }} />
          <article className={styles.article}>
            <section id="property-checks" data-resource-topic="property-checks" className={styles.section}>
              <h2 id="property-checks-heading">Which Safety Checks Does My Property Need?</h2>
              <p>Start with how the property is used. Licence conditions, building layout and the people using it can affect what you need.</p>
              <ComparisonTable headings={['Property', 'Usual checks']} rows={propertyChecks} labelId="property-checks-heading" />
            </section>

            <section id="at-a-glance" data-resource-topic="at-a-glance" className={styles.section}>
              <h2 id="inspection-checks-heading">Safety Checks at a Glance</h2>
              <ComparisonTable headings={['Check', 'How often', 'Who carries it out', 'What you receive']} rows={inspectionChecks} labelId="inspection-checks-heading" stacked />
              <p><Link className={styles.textLink} href="/resources/cost-guides">See typical London prices <Icon name="arrow" /></Link></p>
            </section>

            <section id="landlord-checklist" data-resource-topic="landlord-checklist" className={styles.section}>
              <h2>Landlord Safety Certificates: The Checklist for England</h2>
              <ul className={styles.checklist}>
                {landlordChecklist.map(([label, body]) => (
                  <li key={label}><Icon name="check" /><div><strong>{label}</strong><p>{body}</p></div></li>
                ))}
              </ul>
              <p className={styles.links}>
                <Link className={styles.textLink} href="/property-surveys/property-safety-management">Property safety management <Icon name="arrow" /></Link>
                <Link className={styles.textLink} href="/resources/faqs#landlord-law">Landlord FAQs <Icon name="arrow" /></Link>
              </p>
            </section>

            {safetyGuideGroups.map(group => (
              <section id={group.id} data-resource-topic={group.id} className={styles.section} key={group.id}>
                <h2 className={styles.groupHeading}><Icon name={group.icon} />{group.title}</h2>
                <ul className={styles.guides}>
                  {group.guides.map(guide => (
                    <li key={guide.href}>
                      <h3>{guide.title}</h3>
                      <p>{guide.body}</p>
                      <Link className={styles.textLink} href={guide.href}>Explore {guide.title.toLowerCase()} <Icon name="arrow" /></Link>
                    </li>
                  ))}
                </ul>
                <p><Link className={styles.textLink} href={group.hub}>{group.hubLabel} <Icon name="arrow" /></Link></p>
              </section>
            ))}

            <section id="certificates" data-resource-topic="certificates" className={styles.section}>
              <h2>Keeping Your Certificates in Order</h2>
              <p>Keep one schedule per property and set reminders ahead of each renewal. Store the reports together, note any recommended or required follow-up work, and give tenants the documents they are due. Keep each gas safety record for at least two years. Before booking, ask the provider which record or report they will issue.</p>
              <details className={styles.sources}>
                <summary>Official guidance for England <span className="faq-plus" aria-hidden="true">+</span></summary>
                <p>Selected guidance checked <time dateTime="2026-12">December 2026</time>.</p>
                <ul>{safetyGuideSources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
              </details>
            </section>

            <section id="arrange" data-resource-topic="arrange" className={styles.quote}>
              <h2>Arrange Your Safety Checks</h2>
              <p>When the service launches, tell us your postcode, building type and the checks you need. We’ll help you find suitable providers and agree the scope and price before booking. The provider carries out the work and issues the record or report.</p>
              <div className={styles.links}>
                <Link className="button button-dark" href="/contact#request">Get a quote <Icon name="arrow" /></Link>
                <Link className={styles.textLink} href="/resources/cost-guides">Cost guides <Icon name="arrow" /></Link>
              </div>
              <p className={styles.preview}>The current enquiry form is a preview.</p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
