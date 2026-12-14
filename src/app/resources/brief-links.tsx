import { Fragment } from 'react';

const resourceLinks = {
  'landlord safety certificates overview': '/resources/safety-guides#landlord-checklist',
  'landlord overview': '/resources/safety-guides#landlord-checklist',
  'landlord compliance checklist in the Safety Guides': '/resources/safety-guides#landlord-checklist',
  'Cost Guides': '/resources/cost-guides',
  'Safety Guides': '/resources/safety-guides',
  'FAQs page': '/resources/faqs',
  'Get a quote': '/contact#request',
  'how it works': '/#how-it-works',
  'what we arrange': '/#services',
  'how we group checks': '/property-surveys/property-safety-management',
  'how we confirm the price': '/resources/cost-guides#confirm-price',
  'gas safety check page': '/gas-safety/gas-safety-checks',
  'carbon monoxide alarms page': '/gas-safety/carbon-monoxide-alarms',
  'gas safety hub': '/gas-safety',
  'residential EICR page': '/electrical-safety/residential-eicr',
  'commercial EICR page': '/electrical-safety/commercial-eicr',
  'consumer unit replacement page': '/electrical-safety/consumer-unit-replacement',
  'PAT testing page': '/electrical-safety/pat-testing',
  'electrical safety hub': '/electrical-safety',
  'fire risk assessment page': '/fire-safety/fire-risk-assessment',
  'fire door inspection page': '/fire-safety/fire-door-inspection',
  'fire alarm installation and testing page': '/fire-safety/fire-alarm-installation-testing',
  'smoke and heat alarms page': '/fire-safety/smoke-heat-alarms',
  'fire extinguisher servicing page': '/fire-safety/fire-extinguisher-servicing',
  'emergency lighting page': '/fire-safety/emergency-lighting',
  'fire strategy report page': '/fire-safety/fire-strategy-report',
  'fire safety hub': '/fire-safety',
  'asbestos management survey page': '/property-surveys/asbestos-management-survey',
  'property safety management page': '/property-surveys/property-safety-management',
  'property surveys hub': '/property-surveys',
  'current GOV.UK guidance': 'https://www.gov.uk/private-renting/your-landlords-safety-responsibilities',
};

function prepareLinks(links: Record<string, string>) {
  const destinations = new Map(
    Object.entries(links).map(([label, href]) => [label.toLowerCase(), href]),
  );
  const labels = [...destinations.keys()]
    .sort((first, second) => second.length - first.length)
    .map(label => label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`\\b(${labels.join('|')})\\b`, 'gi');
  return { destinations, pattern };
}

const defaultLinks = prepareLinks(resourceLinks);

export function BriefLinks({ text, links }: { text: string; links?: Record<string, string> }) {
  const { destinations, pattern } = links ? prepareLinks({ ...resourceLinks, ...links }) : defaultLinks;
  return text.split(pattern).map((part, index) => {
    const href = index % 2 === 1 ? destinations.get(part.toLowerCase()) : undefined;
    return href ? <a key={index} href={href}>{part}</a> : <Fragment key={index}>{part}</Fragment>;
  });
}
