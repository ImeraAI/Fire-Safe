import type { Metadata } from 'next';
import { FireSafetyPage } from '@/components/fire-safety-page';
import { fireHub } from '@/content/fire-safety';

export const metadata: Metadata = {
  title: fireHub.title,
  description: fireHub.description,
};

export default function Page() {
  return <FireSafetyPage />;
}
