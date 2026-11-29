import type { Metadata } from 'next';
import PillarDetailView from '@/components/sections/PillarDetailView';

export const metadata: Metadata = {
  title: 'Smart for People — Smart Set Solutions',
  description:
    'Personal cybersecurity hardening, biometric wellness lighting, camera-free assisted living automation, and ergonomic workspaces.',
};

export default function PeoplePage() {
  return <PillarDetailView pillarKey="people" />;
}
