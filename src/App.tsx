import { useEffect, useState } from 'react';
import { ActorPage } from './components/ActorPage';
import { ClosingCta } from './components/ClosingCta';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InquiryModal } from './components/InquiryModal';
import { Intro } from './components/Intro';
import { MiniAbout } from './components/MiniAbout';
import { MoreWays } from './components/MoreWays';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { PortfolioPage } from './components/PortfolioPage';
import { Testimonials } from './components/Testimonials';
import { Timeline } from './components/Timeline';
import { WebsiteWeek } from './components/WebsiteWeek';

type PageMode = 'designer' | 'actor' | 'portfolio';

function getInitialPageMode(): PageMode {
  const hash = window.location.hash;
  if (hash.includes('for-casting')) return 'actor';
  if (hash.includes('/portfolio')) return 'portfolio';
  return 'designer';
}

export default function App() {
  const [pageMode, setPageMode] = useState<PageMode>(getInitialPageMode);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [presetService, setPresetService] = useState('The Website Week ($3,900+)');

  const handleOpenInquiry = (service = 'The Website Week ($3,900+)') => {
    setPresetService(service);
    setInquiryOpen(true);
  };

  const handleSwitchToActor = (sectionId?: string) => {
    setPageMode('actor');
    window.history.replaceState(null, '', '#/for-casting');
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleSwitchToPortfolio = () => {
    setPageMode('portfolio');
    window.history.replaceState(null, '', '#/portfolio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSwitchToDesigner = (sectionId?: string) => {
    setPageMode('designer');
    window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#top');
    if (sectionId && sectionId !== 'top') {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    if (pageMode !== 'designer') return;

    const els = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pageMode]);

  useEffect(() => {
    const onHashChange = () => {
      setPageMode(getInitialPageMode());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title =
      pageMode === 'actor'
        ? 'Sarah Kleist | Actor & Singer'
        : pageMode === 'portfolio'
          ? 'Design Portfolio | Sarah Kleist'
          : 'ShowIt Website Design | Sarah Kleist';
  }, [pageMode]);

  if (pageMode === 'actor') {
    return <ActorPage onSwitchToDesigner={() => handleSwitchToDesigner()} />;
  }

  if (pageMode === 'portfolio') {
    return (
      <PortfolioPage
        onSwitchToDesigner={handleSwitchToDesigner}
        onSwitchToActor={handleSwitchToActor}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F2F6FC]">
      <Navbar
        onOpenInquiry={handleOpenInquiry}
        onSwitchToActor={() => handleSwitchToActor()}
        onSwitchToPortfolio={handleSwitchToPortfolio}
      />

      <main>
        <div className="relative bg-[#0F0F0F]">
          <Hero onOpenInquiry={handleOpenInquiry} />
          {/* Exact Showit spacer block (451px desktop) before Intro diagonal wedge */}
          <div aria-hidden="true" className="hidden lg:block h-[451px] w-full pointer-events-none" />
          <Intro />
        </div>
        <WebsiteWeek />
        <MiniAbout onSwitchToPortfolio={handleSwitchToPortfolio} />
        <Testimonials />
        <Timeline onOpenInquiry={handleOpenInquiry} />
        <div className="relative bg-[#0F0F0F]">
          <MoreWays onOpenInquiry={handleOpenInquiry} />
          <Portfolio
            onOpenInquiry={handleOpenInquiry}
            onSwitchToPortfolio={handleSwitchToPortfolio}
          />
        </div>
        <Faq />
        <ClosingCta onOpenInquiry={handleOpenInquiry} />
      </main>

      <Footer
        onOpenInquiry={handleOpenInquiry}
        onSwitchToActor={handleSwitchToActor}
        onSwitchToPortfolio={handleSwitchToPortfolio}
      />

      <InquiryModal
        open={inquiryOpen}
        presetService={presetService}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
