import type { Metadata } from 'next';
import PillarDetailView from '@/components/sections/PillarDetailView';

export const metadata: Metadata = {
  title: 'Smart for Home — Smart Set Solutions',
  description:
    'Centralized local-first smart home ecosystems, climate and automated shading, immersive audio, and private 4K surveillance.',
};

export default function HomesPage() {
  return <PillarDetailView pillarKey="homes" />;
}
