'use client';

import { useState, useEffect } from 'react';
import { LandingNavbar } from './components/landing-navbar';
import { HeroSection } from './components/hero-section';
import { ClientsSection } from './components/clients-section';
import { BrandsSection } from './components/brands-section';
import { TalentsSection } from './components/talents-section';
import { LandingFooter } from './components/landing-footer';

export { LandingNavbar };

export function LandingView() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-background" />;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <LandingNavbar />
      
      <main>
        <HeroSection />
        <ClientsSection />
        <BrandsSection />
        <TalentsSection />
        {/* <FooterCTA /> */}
      </main>

      <LandingFooter />
    </div>
  );
}
