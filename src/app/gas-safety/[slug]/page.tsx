import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { GasSafetyPage } from '@/components/gas-safety-page';
import { gasHubPath, gasServices } from '@/content/gas-safety';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return gasServices.flatMap(({ slug, route }) => slug === route ? [{ slug }] : [{ slug }, { slug: route }]);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = gasServices.find(item => item.route === slug || item.slug === slug);
  if (!service) notFound();
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `${gasHubPath}/${service.route}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = gasServices.find(item => item.route === slug || item.slug === slug);
  if (!service) notFound();
  if (slug !== service.route) permanentRedirect(`${gasHubPath}/${service.route}`);
  return <GasSafetyPage service={service} />;
}
