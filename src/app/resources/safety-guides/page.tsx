import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Footer, Header } from '@/components/landing-sections';
import {
  certificateCopy, inspectionChecks, inspectionNote, landlordChecklist, landlordNote, propertyChecks,
  safetyGuideGroups, safetyGuideSources, safetyIntro, safetyQuote, safetyReview,
} from '@/content/safety-guides';
import { BriefLinks } from '../brief-links';
import { ResourceContents } from '../resource-contents';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Property Safety Guides for London Landlords and Owners',
  description: 'Plain-English guides to landlord safety certificates and gas, electrical and fire safety checks in London: who needs each check, how often, and what you receive.',
  alternates: { canonical: '/resources/safety-guides' },
};

const jumpLinks = [
  ['Which checks do I need', 'property-checks'],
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
              <p><BriefLinks text={safetyIntro} /></p>
              <p><small>{safetyReview}</small></p>
              <a className={styles.heroAction} href="#property-checks">Find your property checks <Icon name="arrow" /></a>
            </div>
            <div className={styles.heroImage}>
              <Image src="/images/safety-first.webp" alt="Weathered orange steps marked ‘Safety First’" fill preload sizes="(max-width: 760px) 90vw, (max-width: 1400px) 38vw, 530px" />
            </div>
          </div>
        </header>

        <div className={`container ${styles.layout}`}>
          <ResourceContents links={jumpLinks} heading="Jump to:" related={{ href: '/resources/cost-guides', label: 'Compare typical costs' }} />
          <article className={styles.article}>
            <section id="property-checks" data-resource-topic="property-checks" className={styles.section}>
              <h2 id="property-checks-heading">Which Safety Checks Does My Property Need?</h2>
              <ComparisonTable {...propertyChecks} labelId="property-checks-heading" />
            </section>

            <section id="at-a-glance" data-resource-topic="at-a-glance" className={styles.section}>
              <h2 id="inspection-checks-heading">Safety Checks at a Glance</h2>
              <ComparisonTable {...inspectionChecks} labelId="inspection-checks-heading" stacked />
              <p><BriefLinks text={inspectionNote} /></p>
            </section>

            <section id="landlord-checklist" data-resource-topic="landlord-checklist" className={styles.section}>
              <h2>Landlord Safety Certificates: The Checklist for England</h2>
              <ul className={styles.checklist}>
                {landlordChecklist.map(([label, body]) => (
                  <li key={label}><Icon name="check" /><p><strong>{label}:</strong> {body}</p></li>
                ))}
              </ul>
              <p><BriefLinks text={landlordNote} links={{ 'property safety management': '/property-surveys/property-safety-management', 'FAQs page': '/resources/faqs#landlord-law' }} /></p>
            </section>

            {safetyGuideGroups.map(group => (
              <section id={group.id} data-resource-topic={group.id} className={styles.section} key={group.id}>
                <h2 className={styles.groupHeading}><Icon name={group.icon} />{group.title}</h2>
                <ul className={styles.guides}>
                  {group.guides.map(guide => (
                    <li key={guide.href}>
                      <h3>{guide.title}</h3>
                      <p><BriefLinks text={guide.body} /></p>
                    </li>
                  ))}
                </ul>
                <p><BriefLinks text={group.hubCopy} /></p>
              </section>
            ))}

            <section id="certificates" data-resource-topic="certificates" className={styles.section}>
              <h2>Keeping Your Certificates in Order</h2>
              <p>{certificateCopy}</p>
              <details className={styles.sources}>
                <summary>Official guidance for England <span className="faq-plus" aria-hidden="true">+</span></summary>
                <p>Selected guidance checked <time dateTime="2026-12">December 2026</time>.</p>
                <ul>{safetyGuideSources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
              </details>
            </section>

            <section id="arrange" data-resource-topic="arrange" className={styles.quote}>
              <h2>Arrange Your Safety Checks</h2>
              <p><BriefLinks text={safetyQuote} /></p>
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
