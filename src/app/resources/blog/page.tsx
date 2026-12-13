import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components/landing-sections';
import { blogPosts } from '@/content/blog';
import { BlogDirectory } from './blog-directory';
import styles from './blog.module.css';

export const metadata: Metadata = {
  title: 'Property Safety Blog | London Fire Safety Group',
  description: 'Updates and practical guidance on landlord law, fire, electrical and gas safety, and property surveys in London.',
  alternates: { canonical: '/resources/blog' },
};

export default function ResourcesBlog() {
  return (
    <>
      <Header />
      <main id="main">
        <header className={styles.hero}>
          <div className={`container ${styles.blogIntro}`}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              <Link href="/resources">Resources</Link><span aria-hidden="true">/</span>
              <span aria-current="page">Blog</span>
            </nav>
            <h1>Property Safety Blog</h1>
            <p>London property safety guidance and updates for landlords, managing agents, businesses and homeowners.</p>
          </div>
        </header>
        <BlogDirectory posts={blogPosts} />
      </main>
      <Footer />
    </>
  );
}
