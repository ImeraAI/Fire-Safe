import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FireSafetyPage } from '@/components/fire-safety-page';
import { fireServices, getFireService } from '@/content/fire-safety';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return fireServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getFireService(slug);
  if (!service) notFound();
  return { title: service.title, description: service.description };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = getFireService(slug);
  if (!service) notFound();
  return <FireSafetyPage service={service} />;
}
