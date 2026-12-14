import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Header, Footer } from '@/components/landing-sections';
import { LeadForm } from '@/components/lead-form';
import { landlordRulesPost as post } from '@/content/blog';
import { articleByline, articleFaq, articleIntro, articleQuote, articleSections, articleSources } from '@/content/landlord-rules-article';
import { BriefLinks } from '../../resources/brief-links';
import { ResourceContents } from '../../resources/resource-contents';
import styles from '../../resources/blog/blog.module.css';

export const metadata: Metadata = {
  title: 'New Rules for Landlords 2026 (UK): Safety Certificate Changes',
  description: 'New rules for landlords 2026: what the Renters’ Rights Act changed, what hasn’t, EPC C by 2030, penalties and a landlord compliance checklist for England.',
  alternates: { canonical: post.href },
};

const guidance = {
  landlords: 'https://www.gov.uk/guidance/renters-rights-act-an-overview-for-landlords',
  roadmap: 'https://www.gov.uk/government/publications/renters-rights-act-2025-implementation-roadmap/implementing-the-renters-rights-act-2025-our-roadmap-for-reforming-the-private-rented-sector',
  epcFuture: 'https://www.gov.uk/government/consultations/improving-the-energy-performance-of-privately-rented-homes-2025-update/outcome/improving-the-energy-performance-of-privately-rented-homes-government-response-html',
};

const contents = [
  ['Key dates', 'key-dates'], ['What changed', 'new-rules'], ['Who is affected', 'who-is-affected'],
  ['Safety certificates', 'safety-certificates'], ['EPC rules', 'epc'], ['Penalties', 'penalties'],
  ['Landlord checklist', 'landlord-checklist'], ['London costs', 'london-costs'], ['Common mistakes', 'common-mistakes'],
  ['FAQs', 'article-faqs'], ['Arrange your checks', 'request'], ['Sources', 'sources'],
] as const;

const relatedResources = [
  { title: 'Safety Guides', description: 'Find the checks your property may need and when to renew them.', href: '/resources/safety-guides#landlord-checklist', icon: 'shield' },
  { title: 'Cost Guides', description: 'Compare indicative London prices and typical annual budgets.', href: '/resources/cost-guides', icon: 'document' },
  { title: 'Property Safety FAQs', description: 'Find answers about landlord duties, inspections and booking.', href: '/resources/faqs#landlord-law', icon: 'building' },
];

function ArticleTable({ headings, rows, label }: { headings: string[]; rows: string[][]; label: string }) {
  return (
    <div className={styles.tableFrame}>
      <table aria-label={label}>
        <thead><tr>{headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
        <tbody>{rows.map(([label, ...cells]) => (
          <tr key={label}><th scope="row">{label}</th>{cells.map((value, index) => <td key={headings[index + 1]}>{value}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

type ArticleBlock = (typeof articleSections)[number]['blocks'][number];

const articleLinks = {
  'GOV.UK roadmap': guidance.roadmap,
  'GOV.UK overview for landlords': guidance.landlords,
  'government response': guidance.epcFuture,
};

function ArticleCopy({ block, label }: { block: ArticleBlock; label: string }) {
  switch (block.kind) {
    case 'heading':
      return <h3>{block.text}</h3>;
    case 'paragraph':
      return <p><BriefLinks text={block.text} links={articleLinks} /></p>;
    case 'list':
      return <ul>{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
    case 'table':
      return <ArticleTable headings={block.headings} rows={block.rows} label={label} />;
  }
}

function MidArticleCallout() {
  return (
    <aside className={styles.midCallout} aria-labelledby="mid-checks-heading">
      <h3 id="mid-checks-heading">Organise checks across your properties</h3>
      <p>Keep renewal dates, records and follow-up work in one schedule.</p>
      <div className={styles.links}>
        <Link className={styles.textLink} href="/property-surveys/property-safety-management">Property safety management <Icon name="arrow" /></Link>
        <a className={styles.textLink} href="#request">Request a quote <Icon name="arrow" /></a>
      </div>
    </aside>
  );
}

export default function LandlordRulesArticle() {
  return (
    <>
      <Header />
      <main id="main">
        <header className={styles.hero}>
          <div className={`container ${styles.articleHero}`}>
            <div>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/resources">Resources</Link><span aria-hidden="true">/</span>
                <Link href="/resources/blog">Blog</Link><span aria-hidden="true">/</span>
                <span aria-current="page">{post.title}</span>
              </nav>
              <h1>{post.title}</h1>
              <p className={styles.articleMeta}>
                <span>Law and updates</span><span>Published <time dateTime={post.date}>{post.dateLabel}</time></span><span>{post.readTime}</span>
              </p>
              <p className={styles.articleMeta}>{articleByline}</p>
            </div>
            <div className={styles.articleImage}>
              <Image src={post.image} alt="London skyline across the River Thames" fill preload sizes="(max-width: 700px) 90vw, (max-width: 1400px) 37vw, 480px" />
            </div>
          </div>
        </header>

        <div className={`container ${styles.articleLayout}`}>
          <ResourceContents links={contents} related={{ href: '/resources/blog', label: 'All blog articles' }} />
          <article className={styles.article}>
            {articleIntro.map(paragraph => <p className={styles.lead} key={paragraph}>{paragraph}</p>)}
            <aside className={styles.takeaways} aria-labelledby="takeaways-heading">
              <h2 id="takeaways-heading">Key takeaways</h2>
              <ul>
                <li>You still need a gas safety record every 12 months, an EICR at least every five years, working smoke and carbon monoxide alarms, and a valid EPC.</li>
                <li>Section 21 ended. Landlords can no longer evict without a reason and must use a legal ground for possession.</li>
                <li>A national private rented sector database will require landlords to register themselves and their properties, with a regional rollout from late 2026.</li>
                <li>The government has confirmed that privately rented homes in England and Wales must meet an EPC C-equivalent standard from 1 October 2030, for all tenancies.</li>
              </ul>
            </aside>

            {articleSections.map(({ id, title, blocks }) => (
              <section key={id} id={id} data-resource-topic={id}>
                <h2>{title}</h2>
                {blocks.map((block, index) => <ArticleCopy key={index} block={block} label={title} />)}
                {id === 'safety-certificates' && <MidArticleCallout />}
              </section>
            ))}

            <section id="article-faqs" data-resource-topic="article-faqs">
              <h2>{articleFaq.title}</h2>
              <div className={styles.faqs}>
                {articleFaq.questions.map(({ question, answer }) => (
                  <details key={question}>
                    <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
              <p><BriefLinks text={articleFaq.referral} /></p>
            </section>

            <aside className={styles.midCallout} aria-labelledby="article-credits">
              <h2 id="article-credits">Author and reviewer</h2>
              <p>{articleByline}</p>
            </aside>
          </article>
        </div>

        <section className={`container ${styles.relatedSection}`} aria-labelledby="related-reading">
          <h2 id="related-reading">Related reading</h2>
          <ul className={styles.relatedCards}>{relatedResources.map(resource => (
            <li key={resource.href}><Link href={resource.href}><Icon name={resource.icon} /><div><strong>{resource.title}</strong><p>{resource.description}</p></div><Icon name="arrow" /></Link></li>
          ))}</ul>
        </section>
        <section className={`container ${styles.relatedSection}`} aria-labelledby="related-services">
          <h2 id="related-services">Related services</h2>
          <div className={styles.links}>
            <Link className={styles.textLink} href="/gas-safety/gas-safety-checks">Gas safety checks <Icon name="arrow" /></Link>
            <Link className={styles.textLink} href="/electrical-safety/residential-eicr">Residential EICRs <Icon name="arrow" /></Link>
            <Link className={styles.textLink} href="/fire-safety/fire-risk-assessment">Fire risk assessments <Icon name="arrow" /></Link>
            <Link className={styles.textLink} href="/property-surveys/property-safety-management">Property safety management <Icon name="arrow" /></Link>
          </div>
        </section>
        <section className={`container ${styles.quote}`} id="request" data-resource-topic="request" aria-labelledby="landlord-quote-heading">
          <div>
            <h2 id="landlord-quote-heading">{articleQuote.title}</h2>
            <p><BriefLinks text={articleQuote.body} links={{ 'Get a quote': '#landlord-quote-form' }} /></p>
            <section className={styles.sources} id="sources" data-resource-topic="sources">
              <h3>{articleSources.title}</h3>
              <p>
                <a href={guidance.landlords}>{articleSources.labels[0]}</a>
                {' · '}
                <a href={guidance.roadmap}>{articleSources.labels[1]}</a>
                {' · '}
                <a href={guidance.epcFuture}>{articleSources.labels[2]}</a>
              </p>
            </section>
          </div>
          <div id="landlord-quote-form"><LeadForm quote /></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
