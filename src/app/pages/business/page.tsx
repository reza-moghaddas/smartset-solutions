import type { Metadata } from 'next';
import PillarDetailView from '@/components/sections/PillarDetailView';

export const metadata: Metadata = {
  title: 'Smart for Business — Smart Set Solutions',
  description:
    'Commercial workspace automation, enterprise network infrastructure, Zero-Trust access control, and intelligent boardrooms.',
};

export default function BusinessPage() {
  return <PillarDetailView pillarKey="business" />;
}
