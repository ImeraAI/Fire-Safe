import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PropertySurveysPage } from '@/components/property-surveys-page';
import { surveyServices } from '@/content/property-surveys';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return surveyServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = surveyServices.find(item => item.slug === slug);
  if (!service) notFound();
  return { title: service.title, description: service.description };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = surveyServices.find(item => item.slug === slug);
  if (!service) notFound();
  return <PropertySurveysPage service={service} />;
}
