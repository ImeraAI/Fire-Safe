import type { Metadata } from 'next';
import { GasSafetyPage } from '@/components/gas-safety-page';
import { gasHub } from '@/content/gas-safety';

export const metadata: Metadata = {
  title: gasHub.title,
  description: gasHub.description,
};

export default function Page() {
  return <GasSafetyPage />;
}
