import { ResourceContents } from '@/app/resources/resource-contents';
import { Icon } from './icon';
import { Header, Footer } from './landing-sections';
import policies from '@/content/legal.json';
import { pilot } from '@/content/landing';
import styles from './legal-page.module.css';

export function LegalPage({ policy }: { policy: keyof typeof policies }) {
  const content = policies[policy];
  return <><Header /><main id="main" className={'container ' + styles.main}><nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{content.title}</span></nav><header className={styles.header}><span className="eyebrow">LONDON FIRE SAFETY GROUP</span><h1>{content.title}</h1><p>{content.intro}</p><span className={styles.date}>Last updated: 9 December 2026</span></header><div className={styles.layout}><ResourceContents links={content.sections.map(([title], index) => [title, 'section-' + (index + 1)] as const)} related={{ href: '/contact', label: 'Contact us' }} /><article className={styles.article}>{content.sections.map(([title, body], index) => <section id={'section-' + (index + 1)} data-resource-topic={'section-' + (index + 1)} key={title}><h2>{index + 1}. {title}</h2><p>{body}</p></section>)}<aside className={styles.contact}><h2>Related information</h2><a href="/privacy-policy">Privacy policy</a><a href="/cookie-policy">Cookie policy</a><a href="/terms-and-conditions">Website terms</a><a href={pilot.backBeamPrivacyUrl}>BackBeam privacy policy <Icon name="arrow" /></a><a href="https://ico.org.uk/make-a-complaint/">Contact the UK privacy regulator <Icon name="arrow" /></a></aside></article></div></main><Footer /></>;
}
