'use client';

import { useRef, useState } from 'react';
import type { propertyFaqSections } from '@/content/property-faqs';
import { BriefLinks } from '../brief-links';
import { ResourceContents } from '../resource-contents';
import styles from './page.module.css';

const topics = [
  { label: 'Landlord law', sections: ['landlord-law'] },
  { label: 'Gas and CO alarms', sections: ['gas', 'carbon-monoxide'] },
  { label: 'Electrical', sections: ['electrical', 'commercial-eicr', 'pat-testing', 'consumer-units'] },
  { label: 'Fire', sections: ['fire', 'fire-doors', 'fire-alarms', 'extinguishers-and-lighting', 'fire-strategy'] },
  { label: 'Surveys', sections: ['surveys', 'property-management'] },
  { label: 'Costs and booking', sections: ['costs-and-booking', 'booking'] },
];

export function FaqDirectory({ sections }: { sections: typeof propertyFaqSections }) {
  const [query, setQuery] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const words = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const results = words.length ? sections.map(section => ({
    ...section,
    questions: section.questions.filter(({ question, answer }) => {
      const searchable = `${section.title} ${question} ${answer}`.toLowerCase();
      return words.every(word => searchable.includes(word));
    }),
  })).filter(section => section.questions.length) : sections;
  const count = results.reduce((total, section) => total + section.questions.length, 0);

  return (
    <div className={`container ${styles.directory}`}>
      <div className={styles.search} role="search" aria-label="Property safety FAQs">
        <label htmlFor="faq-search">Search the FAQs</label>
        <div className={styles.searchRow}>
          <input ref={searchInput} id="faq-search" type="search" placeholder="Try EICR or fire doors" value={query} onChange={event => setQuery(event.target.value)} />
          {query && <button type="button" onClick={() => { setQuery(''); searchInput.current?.focus(); }}>Clear search</button>}
        </div>
        <p aria-live="polite" aria-atomic="true">{count} {count === 1 ? 'question' : 'questions'}{words.length ? ' found' : ''}</p>
      </div>
      {results.length > 0 && <div className={styles.sidebar}>
        <ResourceContents heading="Jump to:" links={topics.flatMap(({ label, sections: topicSections }) => {
            const target = results.find(section => topicSections.includes(section.id));
            return target ? [[label, target.id] as const] : [];
          })} />
      </div>}
      <div className={styles.results}>
        {results.map(section => (
          <section id={section.id} data-resource-topic={topics.find(topic => topic.sections.includes(section.id))?.sections.find(id => results.some(result => result.id === id))} className={styles.topic} key={section.id} aria-labelledby={`${section.id}-heading`}>
            <h2 id={`${section.id}-heading`}>{section.title}</h2>
            {section.intro && <p><BriefLinks text={section.intro} /></p>}
            <div className={styles.accordion}>
              {section.questions.map(({ question, answer, links }) => (
                <details key={question}>
                  <summary><h3>{question}</h3></summary>
                  <div className={styles.answer}>
                    <p><BriefLinks text={answer} /></p>
                    {links && <ul>{links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
        {results.length === 0 && <div className={styles.empty}>
          <h2>No matching questions</h2>
          <p>Try a shorter search, such as “gas”, “EICR” or “asbestos”, or clear the search to see every topic.</p>
        </div>}
      </div>
    </div>
  );
}
