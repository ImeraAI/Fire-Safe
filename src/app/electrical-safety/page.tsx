import type { Metadata } from 'next';
import { ElectricalSafetyPage } from '@/components/electrical-safety-page';
import { getServiceBrief } from '@/content/service-briefs';

const { title, description } = getServiceBrief('electrical-safety');
export const metadata: Metadata = { title, description };

export default function Page() {
  return <ElectricalSafetyPage />;
}
