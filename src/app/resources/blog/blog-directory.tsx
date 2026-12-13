'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/icon';
import { blogCategories, type BlogPostSummary } from '@/content/blog';
import styles from './blog.module.css';

const filters = [{ id: 'all', label: 'All' }, ...blogCategories] as const;

export function BlogDirectory({ posts }: { posts: BlogPostSummary[] }) {
  const [active, setActive] = useState<(typeof filters)[number]['id']>('all');
  const visiblePosts = active === 'all' ? posts : posts.filter(post => post.category === active);
  const category = blogCategories.find(item => item.id === active);

  return (
    <div className={`container ${styles.directory}`}>
      <div role="group" aria-label="Filter articles by topic" className={styles.filters}>
        {filters.map(filter => (
          <button type="button" key={filter.id} aria-pressed={active === filter.id} onClick={() => setActive(filter.id)}>{filter.label}</button>
        ))}
      </div>
      <p className={styles.srOnly} role="status">{visiblePosts.length} {visiblePosts.length === 1 ? 'article' : 'articles'} shown</p>
      {visiblePosts.length > 0 ? (
        <div className={styles.postList}>
          {visiblePosts.map(post => (
            <article className={styles.feature} key={post.href}>
              <div className={styles.featureImage}>
                <Image src={post.image} alt="" fill sizes="(max-width: 700px) 90vw, 48vw" />
              </div>
              <div className={styles.featureCopy}>
                {post.featured && <span className={styles.category}>Featured article</span>}
                <p className={styles.postMeta}>{blogCategories.find(item => item.id === post.category)?.label} <span aria-hidden="true">·</span> {post.readTime}</p>
                <h2><a href={post.href}>{post.title}</a></h2>
                <p>{post.summary}</p>
                <time dateTime={post.date}>{post.dateLabel}</time>
                <a className={styles.textLink} href={post.href}>Read the article <Icon name="arrow" /></a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>{category ? `No ${category.label.toLowerCase()} articles yet` : 'No articles yet'}</h2>
          <p>{category ? 'Find practical information in our Safety Guides.' : 'Browse the Safety Guides for practical information.'}</p>
          <Link className={styles.textLink} href={category?.guide ?? '/resources/safety-guides'}>Go to the safety guide <Icon name="arrow" /></Link>
        </div>
      )}
    </div>
  );
}
