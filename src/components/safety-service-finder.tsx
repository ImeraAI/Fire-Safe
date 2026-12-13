import Link from 'next/link';
import { Icon } from './icon';
import styles from './safety-service-page.module.css';

type ServiceLink = { label: string; href: string };
type FinderItem = {
  title: string;
  description: string;
  icon: string;
} & ({ href: string } | { links: ServiceLink[] });

export function SafetyServiceFinder({ items }: { items: FinderItem[] }) {
  return (
    <nav className={styles.heroFinder} aria-labelledby="hero-finder-title">
      <h2 id="hero-finder-title">Find your service</h2>
      <div className={styles.finderOptions}>
        {items.map(item => {
          const label = (
            <>
              <span className={styles.finderIcon}><Icon name={item.icon} /></span>
              <span className={styles.finderText}><strong>{item.title}</strong><span>{item.description}</span></span>
              <span className={styles.finderChevron} aria-hidden="true" />
            </>
          );
          return 'links' in item ? (
            <details className={styles.finderGroup} key={item.title}>
              <summary className={styles.finderRow}>{label}</summary>
              <div className={styles.finderSubLinks}>
                {item.links.map(link => <Link href={link.href} key={link.href}>{link.label} <Icon name="arrow" /></Link>)}
              </div>
            </details>
          ) : (
            <Link className={styles.finderRow} href={item.href} key={item.href}>{label}</Link>
          );
        })}
      </div>
    </nav>
  );
}
