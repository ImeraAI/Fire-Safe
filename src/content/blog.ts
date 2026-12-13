export const blogCategories = [
  { id: 'fire', label: 'Fire safety', guide: '/resources/safety-guides#fire' },
  { id: 'electrical', label: 'Electrical safety', guide: '/resources/safety-guides#electrical' },
  { id: 'gas', label: 'Gas safety', guide: '/resources/safety-guides#gas' },
  { id: 'surveys', label: 'Surveys', guide: '/resources/safety-guides#surveys' },
  { id: 'law', label: 'Law and updates', guide: '/resources/safety-guides#landlord-checklist' },
] as const;

export type BlogPostSummary = {
  title: string;
  href: string;
  category: (typeof blogCategories)[number]['id'];
  date: string;
  dateLabel: string;
  readTime: string;
  summary: string;
  image: string;
  featured?: boolean;
};

export const landlordRulesPost = {
  title: 'New Rules for Landlords in 2026 (UK): What Changes for Safety Certificates',
  href: '/blog/new-rules-for-landlords-2026',
  category: 'law',
  date: '2026-12-10',
  dateLabel: '10 December 2026',
  readTime: '8 min read',
  summary: 'What changed for private landlords in England, when London registration opens, and which safety records you still need.',
  image: '/images/services-offices.webp',
  featured: true,
} satisfies BlogPostSummary;

export const blogPosts: BlogPostSummary[] = [landlordRulesPost];
