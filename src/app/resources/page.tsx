import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '@/components/landing-sections';
import { Icon } from '@/components/icon';
import { landlordRulesPost } from '@/content/blog';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Property Safety Guides and Resources | London Fire Safety Group',
  description: 'Find guides to property safety costs, landlord duties, inspection records and common questions.',
};

const costGuides = [
  { title: 'Property safety costs in London', body: 'Compare indicative prices, renewal intervals and annual budgets for 14 property safety checks and services.', href: '/resources/cost-guides' },
  { title: 'Fire risk assessment costs', body: 'See how building use, layout and the assessment scope affect a quote.', href: '/resources/cost-guides#fire-risk-assessment' },
  { title: 'Residential EICR costs', body: 'Understand how the number of circuits, property size and access affect the price.', href: '/resources/cost-guides#residential-eicr' },
  { title: 'Gas safety check costs', body: 'Find out how appliance count, flue access and optional maintenance affect a quote.', href: '/resources/cost-guides#gas' },
  { title: 'Asbestos survey costs', body: 'See how survey scope, site access and laboratory work affect the price.', href: '/resources/cost-guides#asbestos' },
];

const safetyGuides = [
  { title: 'Property safety guides for London', body: 'Find the checks your property may need, when they are due and what paperwork you should receive.', href: '/resources/safety-guides' },
  { title: 'Fire safety duties and checks', body: 'Find out who has fire safety duties, when to review an assessment and which checks to consider.', href: '/resources/safety-guides#fire' },
  { title: 'Electrical safety for landlords', body: 'See what an EICR covers and what to do with the report.', href: '/resources/safety-guides#electrical' },
  { title: 'Gas safety and carbon monoxide', body: 'Understand landlord records, appliance checks and alarm requirements.', href: '/resources/safety-guides#gas' },
  { title: 'Managing asbestos and safety records', body: 'Check when the duty to manage applies and which records to keep.', href: '/resources/safety-guides#surveys' },
];

function GuideSection({ id, title, guides }: { id: string; title: string; guides: typeof costGuides }) {
  return (
    <section id={id} className={styles.group} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <ul className={styles.guides}>
        {guides.map(guide => (
          <li key={guide.href}>
            <Link href={guide.href}>
              <span><strong>{guide.title}</strong><span>{guide.body}</span></span>
              <Icon name="arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main id="main" className={`container ${styles.main}`}>
        <h1>Property safety resources</h1>
        <p>Find out what checks your property may need, what affects a quote and which records to keep.</p>
        <GuideSection id="cost-guides" title="Cost guides" guides={costGuides} />
        <GuideSection id="safety-guides" title="Safety guides" guides={safetyGuides} />
        <GuideSection id="faqs" title="FAQs" guides={[
          { title: 'Property safety FAQs', body: 'Search answers about London landlord duties, safety checks, costs and booking.', href: '/resources/faqs' },
        ]} />
        <GuideSection id="blog" title="Blog" guides={[
          { title: 'Property Safety Blog', body: 'Browse practical guidance and the latest updates to landlord rules.', href: '/resources/blog' },
          { title: landlordRulesPost.title, body: landlordRulesPost.summary, href: landlordRulesPost.href },
        ]} />
      </main>
      <Footer />
    </>
  );
}
