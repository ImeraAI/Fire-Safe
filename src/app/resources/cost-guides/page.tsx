import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Footer, Header } from '@/components/landing-sections';
import { costFaqs, costSections } from '@/content/cost-guide';
import { ResourceContents } from '../resource-contents';
import styles from './page.module.css';

const title = 'Property Safety Costs in London: Landlord, Fire, Electrical and Gas Cost Guide';

export const metadata: Metadata = {
  title: 'Property Safety Costs in London: Landlord Cost Guide 2026',
  description: 'Typical London prices for gas safety, EICR, fire risk assessment, fire doors, alarms, PAT testing and asbestos surveys, with what affects each cost and how to save.',
  alternates: { canonical: '/resources/cost-guides' },
};

const jumpLinks = [
  ['At a glance', 'at-a-glance'],
  ['What affects the price', 'quote-factors'],
  ['Gas safety', 'gas'],
  ['Electrical safety', 'residential-eicr'],
  ['Fire safety', 'fire-risk-assessment'],
  ['Property surveys', 'asbestos'],
  ['Annual budgets', 'annual-costs'],
  ['Cost guide FAQs', 'faqs'],
  ['Sources', 'pricing-sources'],
] as const;

const sectionTopics: Record<string, string> = {
  'carbon-monoxide': 'gas',
  'commercial-eicr': 'residential-eicr',
  'consumer-unit': 'residential-eicr',
  'pat-testing': 'residential-eicr',
  'fire-doors': 'fire-risk-assessment',
  'fire-alarms': 'fire-risk-assessment',
  'smoke-alarms': 'fire-risk-assessment',
  'fire-extinguishers': 'fire-risk-assessment',
  'emergency-lighting': 'fire-risk-assessment',
  'fire-strategy': 'fire-risk-assessment',
  'save-on-costs': 'annual-costs',
  'confirm-price': 'annual-costs',
};

const pricingSources = [
  ['Less.co.uk gas safety price guide', 'https://less.co.uk/home-improvements/boilers/gas-safety-certificate-cost'],
  ['Electrical Testing London published prices', 'https://www.electricaltestinglondon.co.uk/prices'],
  ['Garrison FM published assessment prices', 'https://garrisonfm.co.uk/areas/london'],
];

const timingSources = [
  ['HSE landlord gas safety guidance', 'https://www.hse.gov.uk/gas/domestic/faqlandlord.htm'],
  ['HSE portable appliance testing guidance', 'https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm'],
  ['GOV.UK fire safety duties', 'https://www.gov.uk/government/publications/people-with-duties-under-fire-safety-laws/a-guide-for-persons-with-duties-under-fire-safety-legislation-accessible'],
  ['GOV.UK fire door guidance', 'https://www.gov.uk/government/publications/fire-safety-england-regulations-2022/fact-sheet-fire-doors-regulation-10'],
  ['HSE asbestos register guidance', 'https://www.hse.gov.uk/asbestos/duty/register-and-assess-risk.htm'],
];

type CostBlock = (typeof costSections)[number]['blocks'][number];

function CostTable({ table, label }: { table: Extract<CostBlock, { kind: 'table' }>; label: string }) {
  return (
    <div className={styles.tableFrame}>
      <table aria-label={label}>
        <thead><tr>{table.headings.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
        <tbody>
          {table.rows.map(([name, ...cells], index) => (
            <tr key={name}>
              <th scope="row">{table.targets ? <a href={`#${table.targets[index]}`}>{name}</a> : name}</th>
              {cells.map((cell, column) => <td key={table.headings[column + 1]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GuideBlock({ block, label }: { block: CostBlock; label: string }) {
  switch (block.kind) {
    case 'heading': return <h3>{block.text}</h3>;
    case 'paragraph': return <p>{block.text}</p>;
    case 'table': return <CostTable table={block} label={label} />;
    case 'list': return <ul className={styles.checklist}>{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
    case 'link': return (
      <p className={styles.related}>
        <Link href={block.href}>{block.label} <Icon name="arrow" /></Link>
      </p>
    );
  }
}

export default function CostGuidePage() {
  return (
    <>
      <Header />
      <main id="main">
        <header className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/">Home</Link><Link href="/resources">Resources</Link><span aria-current="page">Cost guide</span>
              </nav>
              <h1>{title}</h1>
              <p>Budget about £80 to £120 for a gas safety check, £130 to £350 for a landlord EICR and from about £300 for a fire risk assessment. Compare London prices, see what changes the cost and know what to look for in a quote.</p>
              <a className={styles.heroAction} href="#at-a-glance">Compare typical prices <Icon name="arrow" /></a>
            </div>
            <div className={styles.heroImage}>
              <Image src="/images/services-london.webp" alt="" fill preload sizes="(max-width: 700px) 92vw, (max-width: 1400px) 37vw, 490px" />
            </div>
          </div>
        </header>

        <div className={`container ${styles.layout}`}>
          <ResourceContents links={jumpLinks} related={{ label: 'Safety guides', href: '/resources/safety-guides' }} />
          <article className={styles.article}>
            {costSections.map(section => (
              <section id={section.id} key={section.id} data-resource-topic={sectionTopics[section.id] ?? section.id} className={section.id === 'confirm-price' ? styles.quote : styles.section}>
                <h2>{section.title}</h2>
                {section.id === 'at-a-glance' && <p className={styles.tableNote}>Indicative budgeting figures for London. Check the scope, VAT and minimum charges when you compare quotes.</p>}
                {section.blocks.map((block, index) => <GuideBlock key={index} block={block} label={section.title} />)}
                {section.id === 'at-a-glance' && <a className={styles.sourceJump} href="#pricing-sources">Price examples and timing guidance <Icon name="arrow" /></a>}
                {section.id === 'confirm-price' && <>
                  <Link className="button button-dark" href="/contact#request">Get a quote <Icon name="arrow" /></Link>
                  <p className={styles.previewNote}>The current enquiry form is a preview.</p>
                </>}
              </section>
            ))}
            <section id="faqs" data-resource-topic="faqs" className={styles.section}>
              <h2>Cost Guide FAQs</h2>
              <div className={styles.faqs}>
                {costFaqs.map(({ question, answer }) => (
                  <details key={question}>
                    <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                    <p>{answer}{question === 'Where can I find more answers?' && <> See our <Link href="/resources/faqs">general FAQs</Link> and <Link href="/resources/safety-guides">safety guides</Link>.</>}</p>
                  </details>
                ))}
              </div>
            </section>
            <section id="pricing-sources" data-resource-topic="pricing-sources" className={styles.section}>
              <h2>Sources and review dates</h2>
              <p>The figures are budgeting estimates. The price examples show how published quotes vary by provider, scope and VAT. Timing depends on the property, the installation and which duties apply.</p>
              <p>Selected prices and guidance checked <time dateTime="2026-12">December 2026</time>. Next planned review <time dateTime="2027-03">March 2027</time>.</p>
              <div className={styles.sources}>
                <div><h3>Published price examples</h3><ul>{pricingSources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></div>
                <div><h3>Official timing and duties</h3><ul>{timingSources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></div>
              </div>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
