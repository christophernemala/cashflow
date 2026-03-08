'use client';

import CinematicHero from '@/components/landing/CinematicHero';
import FeaturesSection from '@/components/landing/FeaturesSection';
import KPIPreviewSection from '@/components/landing/KPIPreviewSection';
import GlobalTradeSection from '@/components/landing/GlobalTradeSection';
import WorkflowSection from '@/components/landing/WorkflowSection';
import DashboardPreviewSection from '@/components/landing/DashboardPreviewSection';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-industrial-dark">
      <CinematicHero />
      <FeaturesSection />
      <KPIPreviewSection />
      <GlobalTradeSection />
      <WorkflowSection />
      <DashboardPreviewSection />
      <Footer />
    </main>
  );
}
