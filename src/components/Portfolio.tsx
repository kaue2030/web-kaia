import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/siteData';

interface PortfolioProps {
  onOpenInquiry: (service?: string) => void;
  onSwitchToPortfolio?: () => void;
}

const HEADLINE_LINES = [
  ['I', 'SPECIALIZE', 'IN'],
  ['MAKING', 'YOU', 'LOOK', 'LIKE'],
  ['THE', 'BEST', 'IN', 'YOURS'],
];

// Exact staggered desktop coordinates mapped proportionally from Showit HTML (1200px stage)
const STAGGER_POSITIONS = [
  { id: 'claire-ripkin', style: 'lg:top-[119px] lg:left-[78%]' }, // x: 938
  { id: 'jervon-monroe', style: 'lg:top-[442px] lg:left-[7.6%]' }, // x: 92
  { id: 'wedding-educator', style: 'lg:top-[1081px] lg:left-[56.8%]' }, // x: 682
  { id: 'kat-wolff', style: 'lg:top-[1702px] lg:left-[-4.2%]' }, // x: -51
  { id: 'ashley-flowers', style: 'lg:top-[2292px] lg:left-[70.7%]' }, // x: 849
];

export function Portfolio({
  onOpenInquiry,
  onSwitchToPortfolio,
}: PortfolioProps) {
  const headlineRef = useRef<HTMLDivElement>(null);
  const [animateWords, setAnimateWords] = useState(false);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setAnimateWords(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeProject]);

  let wordCounter = 0;

  return (
    <section
      id="portfolio"
      className="relative z-30 bg-transparent overflow-x-clip"
    >
      {/* Smooth gradient block scrolling over sticky MoreWays */}
      <div
        aria-hidden="true"
        className="h-[160px] lg:h-[420px] w-full pointer-events-none"
        style={{
          background:
            'linear-gradient(0deg, #0F0F0F 0%, rgba(15,15,15,0.88) 28%, rgba(15,15,15,0.35) 68%, rgba(15,15,15,0) 100%)',
        }}
      />

      {/* Tall scroll runway so the 5 staggered vertical screenshots scroll smoothly OVER the sticky headline */}
      <div className="relative bg-[#0F0F0F] lg:min-h-[3020px]">
        {/* Sticky centered "I don't specialize..." headline block */}
        <div
          ref={headlineRef}
          className="lg:sticky lg:top-0 lg:h-screen flex flex-col items-center justify-center px-5 py-20 lg:py-0 z-10 pointer-events-none"
        >
          <div className="relative w-full max-w-[1228px] text-center">
            <p className="mb-4 lg:mb-0 lg:absolute lg:top-[-44px] lg:left-[10%] font-montreal-light text-[#F2F6FC]/90 text-[15px] lg:text-[17px] leading-[1.35] lg:text-left">
              I don&apos;t specialize in
              <br className="hidden lg:inline" /> a specific industry—
            </p>

            <h2
              className={`fade-words-specialize uppercase select-none ${
                animateWords ? 'animate' : ''
              }`}
            >
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="block">
                  {line.map((word) => {
                    const delay = wordCounter * 0.085;
                    wordCounter += 1;
                    return (
                      <span
                        key={`${word}-${delay}`}
                        className="word"
                        style={{ animationDelay: `${delay}s` }}
                      >
                        {word}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>

            <div className="mt-10 lg:mt-[38px] flex flex-col items-center pointer-events-auto">
              <button
                type="button"
                onClick={() => {
                  if (onSwitchToPortfolio) {
                    onSwitchToPortfolio();
                  } else {
                    onOpenInquiry('Portfolio / Full Project Inquiry');
                  }
                }}
                className="font-montreal-medium text-[15px] text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
              >
                Explore 40+ Projects <span className="font-montreal-thin">→</span>
              </button>
              <div className="mt-[10px] w-[191px] h-[1px] bg-[#D2DE63]" />
            </div>
          </div>
        </div>

        {/* Desktop: 5 exact staggered vertical Showit screenshots (353x641) scrolling over headline */}
        <div className="hidden lg:block absolute inset-0 mx-auto max-w-[1200px] z-20 pointer-events-none">
          {STAGGER_POSITIONS.map(({ id, style }) => {
            const project = PORTFOLIO_PROJECTS.find((p) => p.id === id);
            if (!project) return null;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className={`group pointer-events-auto absolute w-[353px] h-[641px] overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-2 cursor-pointer bg-[#141414] ${style}`}
                aria-label={`View ${project.client} case study`}
              >
                <img
                  src={project.image}
                  alt={`${project.client} website design screenshot`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0B0B0B]/92 via-[#0B0B0B]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-left">
                  <p className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#D2DE63]">
                    {project.format}
                  </p>
                  <p className="mt-1 font-montreal-light text-[22px] text-[#F2F6FC] leading-tight">
                    {project.client}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet horizontal showcase */}
        <div className="lg:hidden relative z-20 px-5 pb-20">
          <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4">
            {PORTFOLIO_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className="shrink-0 snap-center w-[260px] sm:w-[300px] h-[470px] sm:h-[520px] relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] bg-[#141414] text-left cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={`${project.client} website screenshot`}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B0B0B]/90 to-transparent">
                  <p className="font-hk text-[10px] uppercase tracking-[0.06em] text-[#D2DE63]">
                    {project.format}
                  </p>
                  <p className="mt-0.5 font-montreal-light text-[18px] text-[#F2F6FC]">
                    {project.client}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[80] bg-[#0B0B0B]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto bg-[#0F0F0F] border border-[#2E2E2E] grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#0B0B0B]/80 text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 512 512" className="w-5 h-5 fill-current">
                <polygon points="405 121.8 390.2 107 256 241.2 121.8 107 107 121.8 241.2 256 107 390.2 121.8 405 256 270.8 390.2 405 405 390.2 270.8 256 405 121.8" />
              </svg>
            </button>

            <div className="md:col-span-5 max-h-[420px] md:max-h-[640px] overflow-hidden bg-[#161616]">
              <img
                src={activeProject.image}
                alt={`${activeProject.client} website design`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="font-hk text-[12px] tracking-[0.06em] uppercase text-[#D2DE63]">
                  {activeProject.format} · {activeProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-montreal-light text-[32px] sm:text-[38px] leading-[1.08] text-[#F2F6FC]"
                >
                  {activeProject.client}
                </h3>
                <p className="mt-2 font-light text-[15px] text-[#F2F6FC]/75">
                  {activeProject.tagline}
                </p>
                <p className="mt-5 font-light text-[15px] leading-[1.7] text-[#F2F6FC]/90">
                  {activeProject.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#2E2E2E]">
                  <p className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#D2DE63]">
                    Pages Designed
                  </p>
                  <p className="mt-2 font-light text-[14px] text-[#F2F6FC]/85">
                    {activeProject.pages.join(' · ')}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#D2DE63]">
                    Result
                  </p>
                  <p className="mt-1 font-montreal-regular text-[16px] text-[#F2F6FC]">
                    {activeProject.outcome}
                  </p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveProject(null);
                    onOpenInquiry('The Website Week ($3,900+)');
                  }}
                  className="btn-primary w-full sm:w-auto"
                >
                  Start Your Own Website Week{' '}
                  <span className="font-montreal-thin">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
