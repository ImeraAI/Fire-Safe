import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ElectricalSafetyPage } from '@/components/electrical-safety-page';
import { electricalServices } from '@/content/electrical-safety';
import { getServiceBrief } from '@/content/service-briefs';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return electricalServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = electricalServices.find(item => item.slug === slug);
  if (!service) notFound();
  const { title, description } = getServiceBrief('electrical-safety', service.slug);
  return { title, description };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = electricalServices.find(item => item.slug === slug);
  if (!service) notFound();
  return <ElectricalSafetyPage service={service} />;
}
