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
import Preloader from '@/components/Preloader';
import MobileMenu from '@/components/MobileMenu';
import OffcanvasMenu from '@/components/OffcanvasMenu';

export default function Home() {
  return (
    <>
      <Preloader />
      <OffcanvasMenu />
      <MobileMenu />
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="site-main" id="primary">
            <div className="space-for-header"></div>
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <ProjectsSection />
            <TestimonialsSection />
            <CatalogSection />
            <StatsSection />
            <GlobalMapSection />
            <ClientsSection />
          </main>
          <FooterSection />
        </div>
      </div>
    </>
  );
}
