import type { Metadata } from 'next';
import { ElectricalSafetyPage } from '@/components/electrical-safety-page';
import { electricalHub } from '@/content/electrical-safety';

export const metadata: Metadata = {
  title: electricalHub.title,
  description: electricalHub.description,
};

export default function Page() {
  return <ElectricalSafetyPage />;
}
