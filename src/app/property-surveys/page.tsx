import type { Metadata } from 'next';
import { PropertySurveysPage } from '@/components/property-surveys-page';
import { surveysHub } from '@/content/property-surveys';

export const metadata: Metadata = {
  title: surveysHub.title,
  description: surveysHub.description,
};

export default function Page() {
  return <PropertySurveysPage />;
}
