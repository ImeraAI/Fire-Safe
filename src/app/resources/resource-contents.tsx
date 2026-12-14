'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/icon';
import styles from './resource-contents.module.css';

type Props = {
  links: ReadonlyArray<readonly [label: string, id: string]>;
  heading?: string;
  related?: { href: string; label: string };
  extra?: { href: string; label: string };
  panel?: boolean;
};

export function ResourceContents({ links, heading = 'On this page', related, extra, panel = true }: Props) {
  const firstTopic = links[0]?.[1];
  const [currentTopic, setCurrentTopic] = useState(firstTopic);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-resource-topic]'));
    let frame: number | null = null;
    let readingLine = 0;

    function updateTopic() {
      frame = null;
      let topic = firstTopic;
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        topic = section.dataset.resourceTopic ?? topic;
      }
      setCurrentTopic(topic);
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateTopic);
    }

    function updateReadingLine() {
      const { scrollPaddingTop } = window.getComputedStyle(document.documentElement);
      readingLine = (Number.parseFloat(scrollPaddingTop) || 0) + 2;
      scheduleUpdate();
    }

    updateReadingLine();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', updateReadingLine);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', updateReadingLine);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [firstTopic, links]);

  const contents = (
    <>
      <ul>
        {links.map(([label, id]) => (
          <li key={id}><a href={`#${id}`} aria-current={currentTopic === id ? 'location' : undefined}>{label}</a></li>
        ))}
      </ul>
      {related && <Link className={styles.relatedLink} href={related.href}>{related.label} <Icon name="arrow" /></Link>}
      {extra && <Link className={styles.relatedLink} href={extra.href}>{extra.label} <Icon name="arrow" /></Link>}
    </>
  );

  return (
    <aside className={panel ? `${styles.sidebar} ${styles.panel}` : styles.sidebar}>
      <nav aria-label={panel ? heading : undefined} aria-labelledby={panel ? undefined : 'resource-contents-heading'}>
        {panel ? <>
          <div className={styles.desktopContents}>
            <h2>{heading}</h2>
            {contents}
          </div>
          <details className={styles.mobileContents}>
            <summary>{heading}</summary>
            {contents}
          </details>
        </> : <>
          <h2 id="resource-contents-heading">{heading}</h2>
          {contents}
        </>}
      </nav>
    </aside>
  );
}
