'use client';

import { useState } from 'react';
import HeroSection from '@/components/sections/HeroSection';
import SolutionsExplorer from '@/components/sections/SolutionsExplorer';
import SystemArchitecture from '@/components/sections/SystemArchitecture';
import EnvironmentShowcase from '@/components/sections/EnvironmentShowcase';
import ImpactMetricsSection from '@/components/sections/ImpactMetricsSection';
import ProcessAndConsult from '@/components/sections/ProcessAndConsult';
import type { SolutionPillar } from '@/constants/content';

export default function HomePage() {
  const [selectedPillar, setSelectedPillar] =
    useState<Exclude<SolutionPillar, 'All'>>('Smart for Business');
  const [selectedSolution, setSelectedSolution] = useState<string>(
    'Enterprise Network Infrastructure'
  );

  const handleSelectForConsultation = (
    pillar: Exclude<SolutionPillar, 'All'>,
    solutionName: string
  ) => {
    setSelectedPillar(pillar);
    setSelectedSolution(solutionName);
  };

  return (
    <>
      <HeroSection />
      <SolutionsExplorer onSelectForConsultation={handleSelectForConsultation} />
      <SystemArchitecture />
      <EnvironmentShowcase />
      <ImpactMetricsSection />
      <ProcessAndConsult
        preselectedPillar={selectedPillar}
        preselectedSolution={selectedSolution}
        onPillarChange={setSelectedPillar}
        onSolutionFocusChange={setSelectedSolution}
      />
    </>
  );
}
