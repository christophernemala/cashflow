'use client';

import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import KPIPreviewSection from '@/components/landing/KPIPreviewSection';
import WorkflowSection from '@/components/landing/WorkflowSection';
import DashboardPreviewSection from '@/components/landing/DashboardPreviewSection';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <KPIPreviewSection />
      <WorkflowSection />
      <DashboardPreviewSection />
      <Footer />
    </main>
  );
}
