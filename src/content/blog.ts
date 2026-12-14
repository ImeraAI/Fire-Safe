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
  summary: 'New rules for landlords 2026: what the Renters’ Rights Act changed, what hasn’t, EPC C by 2030, penalties and a landlord compliance checklist for England.',
  image: '/images/services-offices.webp',
  featured: true,
} satisfies BlogPostSummary;

export const blogPosts: BlogPostSummary[] = [landlordRulesPost];
