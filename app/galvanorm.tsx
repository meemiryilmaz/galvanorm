'use client';

import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CatalogSection from '@/components/CatalogSection';
import GlobalMapSection from '@/components/GlobalMapSection';
import ClientsSection from '@/components/ClientsSection';
import FooterSection from '@/components/FooterSection';

export default function GalvanormPage() {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* Main Content Wrapper */}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="site-main" id="primary">
            <div className="space-for-header"></div>

            {/* Hero Section */}
            <HeroSection />

            {/* About Section */}
            <AboutSection />

            {/* Services Section */}
            <ServicesSection />

            {/* Projects Section */}
            <ProjectsSection />

            {/* Stats Section */}
            <StatsSection />

            {/* Testimonials Section */}
            <TestimonialsSection />

            {/* Catalog Section */}
            <CatalogSection />

            {/* Global Map Section */}
            <GlobalMapSection />

            {/* Clients Section */}
            <ClientsSection />
          </main>

          {/* Footer */}
          <FooterSection />
        </div>
      </div>
    </div>
  );
}
