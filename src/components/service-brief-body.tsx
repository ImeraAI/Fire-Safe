import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { electricalServices } from '@/content/electrical-safety';
import features from '@/content/service-features.json';
import { fireServices } from '@/content/fire-safety';
import { gasServices } from '@/content/gas-safety';
import { surveyServices } from '@/content/property-surveys';
import { getServiceBrief, type BriefBlock, type BriefCard, type BriefSection, type BriefText, type ServiceFamily } from '@/content/service-briefs';
import { pilot } from '@/content/landing';
import { Icon } from './icon';
import { LeadForm } from './lead-form';
import styles from './safety-service-page.module.css';
import copyStyles from './service-brief-body.module.css';

const featureImages: Record<string, { hero: string; second: string }> = features;
const cardMedia = new Map<string, { image: string; icon: string }>([
  ...fireServices.map(service => [`/fire-safety/${service.slug}`, {
    image: features[service.slug].hero, icon: service.icon,
  }] as const),
  ...electricalServices.map(service => [`/electrical-safety/${service.slug}`, {
    image: service.slug === 'commercial-eicr' || service.slug === 'pat-testing' ? featureImages[service.slug].second : featureImages[service.slug].hero,
    icon: service.icon,
  }] as const),
  ...gasServices.map(service => [`/gas-safety/${service.route}`, { image: service.photo, icon: service.icon }] as const),
  ...surveyServices.map(service => [`/property-surveys/${service.slug}`, { image: service.photo, icon: service.icon }] as const),
]);

const chooserTargets = {
  'Smoke and heat alarms': '/fire-safety/smoke-heat-alarms',
  'Extinguisher': '/fire-safety/fire-extinguisher-servicing',
  'Fire risk assessment': '/fire-safety/fire-risk-assessment',
  'Fire strategy report': '/fire-safety/fire-strategy-report',
  'Residential EICR': '/electrical-safety/residential-eicr',
  'Commercial EICR': '/electrical-safety/commercial-eicr',
  'PAT testing': '/electrical-safety/pat-testing',
  'Consumer unit replacement': '/electrical-safety/consumer-unit-replacement',
  'Gas safety check': '/gas-safety/gas-safety-checks',
  'Carbon monoxide alarm': '/gas-safety/carbon-monoxide-alarms',
  'Asbestos management survey': '/property-surveys/asbestos-management-survey',
  'Asbestos survey before the work': '/property-surveys/asbestos-management-survey',
  'Property safety management': '/property-surveys/property-safety-management',
} as Record<string, string>;

function BriefInline({ block }: { block: BriefText }) {
  const entries = (block.links ?? []).filter(link => link.label);
  if (pilot.phone && block.text.includes('[phone number]')) {
    entries.push({ label: '[phone number]', href: `tel:${pilot.phone}` });
  }
  if (!entries.length) return block.text;

  const destinations = new Map(entries.map(({ label, href }) => [label.toLowerCase(), href]));
  const match = new RegExp(`(${entries.map(({ label }) => label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return block.text.split(match).map((part, index) => {
    const href = index % 2 ? destinations.get(part.toLowerCase()) : undefined;
    return href ? <a href={href} key={index}>{part}</a> : <Fragment key={index}>{part}</Fragment>;
  });
}

function BriefBlockView({ block, chooser }: { block: BriefBlock; chooser?: boolean }) {
  switch (block.kind) {
    case 'subheading': {
      const text = block.href ? <a href={block.href}>{block.text}</a> : block.text;
      return block.level === 4 ? <h4>{text}</h4> : <h3>{text}</h3>;
    }
    case 'text': {
      const destination = block.links?.find(link => !link.label);
      return (
        <>
          <p>{destination ? <a href={destination.href}>{block.text}</a> : <BriefInline block={block} />}</p>
          {block.action && <a className={copyStyles.inlineAction} href={block.action.href}>{block.action.label} <Icon name="arrow" /></a>}
        </>
      );
    }
    case 'action':
      return <a className="button button-dark" href={block.href}>{block.text} <Icon name="arrow" /></a>;
    case 'list':
      return <ul>{block.items.map((item, index) => <li key={index}><BriefInline block={item} /></li>)}</ul>;
    case 'table':
      return (
        <div className={copyStyles.tableFrame}>
          <table className={copyStyles.table}>
            <thead><tr>{block.headings.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
            <tbody>{block.rows.map(([first, ...cells], row) => (
              <tr key={row}>
                <th scope="row">{first}</th>
                {cells.map((cell, index) => (
                  <td key={index}>
                    {chooser && chooserTargets[cell] ? <Link href={chooserTargets[cell]}>{cell}</Link> : cell}
                  </td>
                ))}
              </tr>
            ))}</tbody>
          </table>
        </div>
      );
  }
}

function BodyBlocks({ blocks, chooser }: { blocks: BriefBlock[]; chooser?: boolean }) {
  return <>{blocks.map((block, index) => <BriefBlockView key={index} block={block} chooser={chooser} />)}</>;
}

function ServiceCards({ cards }: { cards: BriefCard[] }) {
  const gridClass = cards.length === 2 ? `${styles.serviceGrid} ${styles.serviceGridNarrow}` : styles.serviceGrid;
  return (
    <div className={gridClass}>
      {cards.map(({ title, href, tag, blocks }) => {
        const media = href && cardMedia.get(href);
        const action = blocks.find((block): block is BriefText => block.kind === 'text' && Boolean(block.action))?.action;
        const content = (
          <>
            {media && <div className={styles.cardImage}>
              <Image src={media.image} alt="" fill sizes="(max-width: 560px) 92vw, (max-width: 1000px) 45vw, 410px" />
              {tag && <span>{tag}</span>}
            </div>}
            <div className={styles.cardBody}>
              <h3>{media && <Icon name={media.icon} />} {title}</h3>
              {blocks.map((block, index) => block.kind === 'text'
                ? <p key={index}>{block.text}</p>
                : <BriefBlockView key={index} block={block} />)}
              {action && <span className={styles.cardAction}>{action.label} <Icon name="arrow" /></span>}
            </div>
          </>
        );
        return href
          ? <Link key={title} className={styles.serviceCard} href={href}>{content}</Link>
          : <article key={title} className={styles.serviceCard}>{content}</article>;
      })}
    </div>
  );
}

function ReadSection({ section }: { section: BriefSection }) {
  const { id, title } = section;
  const intro = <div className={styles.sectionIntro}><h2>{title}</h2></div>;

  switch (section.kind) {
    case 'faq':
      return (
        <section className={styles.faqBand} id={id}>
          <div className={`section container ${styles.split}`}>
            {intro}
            <div className={styles.faqList}>
              {section.questions.map(({ question, answer }) => (
                <details key={question} name="service-questions">
                  <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                  <BriefBlockView block={answer} />
                </details>
              ))}
            </div>
          </div>
        </section>
      );
    case 'services':
    case 'related':
      return (
        <section className={`section container ${copyStyles.section}`} id={id}>
          {intro}
          {section.blocks.length > 0 && <div className={copyStyles.copy}><BodyBlocks blocks={section.blocks} /></div>}
          <ServiceCards cards={section.cards} />
        </section>
      );
    case 'chooser':
      return (
        <section className={styles.chooser} id={id}>
          <div className={`section container ${styles.split}`}>
            {intro}
            <div className={`${copyStyles.copy} ${copyStyles.dark}`}><BodyBlocks blocks={section.blocks} chooser /></div>
          </div>
        </section>
      );
    case 'deliverables':
    case 'process':
      return (
        <section className={`section container ${copyStyles.section} ${styles.split}`} id={id}>
          {intro}
          <div className={`${copyStyles.copy} ${copyStyles.highlight}`}><BodyBlocks blocks={section.blocks} /></div>
        </section>
      );
    default:
      return (
        <section className={`section container ${copyStyles.section} ${styles.split}`} id={id}>
          {intro}
          <div className={copyStyles.copy}><BodyBlocks blocks={section.blocks} /></div>
        </section>
      );
  }
}

export function ServiceBriefBody({ family, slug, initialService, inlineForm }: {
  family: ServiceFamily;
  slug?: string;
  initialService?: string;
  inlineForm?: boolean;
}) {
  const { sections, quote } = getServiceBrief(family, slug);
  return (
    <div className={copyStyles.body}>
      {sections.map(section => <ReadSection section={section} key={section.id} />)}
      <section className={styles.quoteBand} id={inlineForm ? undefined : 'request'}>
        <div className={`section container ${inlineForm ? styles.quoteClose : styles.split}`}>
          <div className={styles.sectionIntro}>
            <h2>{quote.title}</h2>
            <BodyBlocks blocks={quote.blocks} />
            <p><small>{quote.credit}</small></p>
          </div>
          {inlineForm ? (
            <div className={copyStyles.quoteLink}>
              <h3>{quote.formHeading}</h3>
              <a className="button button-dark" href="#request">{quote.button} <Icon name="arrow" /></a>
            </div>
          ) : (
            <div className={styles.quotePanel}>
              <LeadForm initialService={initialService ?? slug} quote serviceQuote={{ heading: quote.formHeading, button: quote.button }} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
