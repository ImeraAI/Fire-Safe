import electrical from './electrical-safety.json';
import fire from './fire-safety.json';
import gas from './gas-safety.json';
import surveys from './property-surveys.json';

type Destination = { label: string; href: string };

export type BriefText = {
  kind: 'text';
  text: string;
  links?: Destination[];
  action?: Destination;
};

export type BriefBlock =
  | BriefText
  | { kind: 'subheading'; text: string; level: number; href?: string }
  | { kind: 'action'; text: string; href: string }
  | { kind: 'list'; items: BriefText[] }
  | { kind: 'table'; headings: string[]; rows: string[][] };

export type BriefCard = {
  title: string;
  tag?: string;
  href?: string;
  blocks: BriefBlock[];
};

type ReadingSection = { id: string; title: string; blocks: BriefBlock[] };

export type BriefSection =
  | (ReadingSection & { kind?: 'chooser' | 'deliverables' | 'process' })
  | (ReadingSection & { kind: 'services' | 'related'; cards: BriefCard[] })
  | { id: string; title: string; kind: 'faq'; questions: { question: string; answer: BriefText }[] };

type ServiceBrief = {
  title: string;
  description: string;
  sections: BriefSection[];
  quote: { title: string; blocks: BriefBlock[]; formHeading: string; button: string; credit: string };
};

const briefs = {
  'electrical-safety': electrical,
  'fire-safety': fire,
  'gas-safety': gas,
  'property-surveys': surveys,
} as unknown as Record<string, Record<string, ServiceBrief>>;

export type ServiceFamily = 'electrical-safety' | 'fire-safety' | 'gas-safety' | 'property-surveys';

export function getServiceBrief(family: ServiceFamily, slug = 'hub') {
  return briefs[family][slug];
}
