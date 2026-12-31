import { useEffect, useRef, useState } from 'react';
import {
  BRANDING_GALLERIES,
  BrandingGallery,
  PORTFOLIO_ASSETS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_TESTIMONIALS,
  PORTFOLIO_WEBSITE_ITEMS,
  PortfolioCategoryId,
  PortfolioWebsiteCard,
} from '../data/portfolioData';
import { Footer } from './Footer';
import { InquiryModal } from './InquiryModal';
import { Navbar } from './Navbar';

interface PortfolioPageProps {
  onSwitchToDesigner: (sectionId?: string) => void;
  onSwitchToActor: (sectionId?: string) => void;
}

const BADGE_PALETTES = [
  { bg: '#193D48', fg: '#D2DE63' },
  { bg: '#016854', fg: '#F2F6FC' },
  { bg: '#222222', fg: '#D2DE63' },
  { bg: '#0E2521', fg: '#D8E274' },
];

function BrandingRow({ gallery }: { gallery: BrandingGallery }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = window.innerWidth >= 1024 ? 299 : 214;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      setActiveIndex(0);
    } else {
      el.scrollBy({ left: step, behavior: 'smooth' });
      setActiveIndex((prev) => (prev + 1) % gallery.images.length);
    }
  };

  const handleDotClick = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = window.innerWidth >= 1024 ? 299 : 214;
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
    setActiveIndex(idx);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = window.innerWidth >= 1024 ? 299 : 214;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(idx, 0), gallery.images.length - 1));
  };

  return (
    <div className="mb-14 lg:mb-[72px] last:mb-0">
      <div className="relative">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="flex gap-[10px] overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3"
        >
          {gallery.images.map((src, idx) => (
            <div
              key={src}
              className="shrink-0 snap-start w-[204px] sm:w-[240px] lg:w-[289px] h-[255px] sm:h-[300px] lg:h-[361px] bg-[#141414] overflow-hidden"
            >
              <img
                src={src}
                alt={`${gallery.caption} brand design slide ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Caption + Dots + Next Arrow */}
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="font-hk text-[12px] lg:text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC]/90">
          {gallery.caption}
        </p>

        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
            {gallery.images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleDotClick(idx)}
                className={`h-[5px] rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-4 bg-[#D2DE63]'
                    : 'w-[5px] bg-[#F2F6FC]/35 hover:bg-[#F2F6FC]/65'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next slides for ${gallery.caption}`}
            className="font-montreal-thin text-[28px] lg:text-[32px] leading-none text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer px-1"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

export function PortfolioPage({
  onSwitchToDesigner,
  onSwitchToActor,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategoryId>('kleist-picks');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxCard, setLightboxCard] =
    useState<PortfolioWebsiteCard | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [presetService, setPresetService] = useState(
    'The Website Week ($3,900+)'
  );
  const [manualSlide, setManualSlide] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);

  const showcaseRef = useRef<HTMLElement>(null);
  const sliderWrapperRef = useRef<HTMLDivElement>(null);

  const handleOpenInquiry = (service = 'The Website Week ($3,900+)') => {
    setPresetService(service);
    setInquiryOpen(true);
  };

  const handleSelectCategory = (id: PortfolioCategoryId) => {
    setActiveCategory(id);
    setDrawerOpen(false);
    window.setTimeout(() => {
      showcaseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  useEffect(() => {
    if (!lightboxCard && !drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxCard(null);
        setDrawerOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxCard, drawerOpen]);

  const currentMeta =
    PORTFOLIO_CATEGORIES.find((c) => c.id === activeCategory) ??
    PORTFOLIO_CATEGORIES[0];

  const exploreItems = PORTFOLIO_CATEGORIES.filter((c) => c.group === 'explore');
  const styleItems = PORTFOLIO_CATEGORIES.filter((c) => c.group === 'style');
  const typeItems = PORTFOLIO_CATEGORIES.filter((c) => c.group === 'type');

  const duplicatedTestimonials = [
    ...PORTFOLIO_TESTIMONIALS,
    ...PORTFOLIO_TESTIMONIALS,
  ];

  const handleSlideTestimonials = (dir: -1 | 1) => {
    if (window.innerWidth <= 768 && sliderWrapperRef.current) {
      sliderWrapperRef.current.scrollBy({
        left: dir * 295,
        behavior: 'smooth',
      });
      return;
    }
    setManualSlide(true);
    setSlideIdx((prev) => {
      const total = PORTFOLIO_TESTIMONIALS.length;
      const next = prev + dir;
      if (next < 0) return total - 1;
      if (next >= total) return 0;
      return next;
    });
  };

  const renderCategoryButton = (item: (typeof PORTFOLIO_CATEGORIES)[number]) => {
    const isActive = item.id === activeCategory;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelectCategory(item.id)}
        className={`w-full text-left py-[7px] font-montreal-regular text-[15px] leading-[1.3] transition-colors cursor-pointer flex items-center justify-between gap-2 ${
          isActive
            ? 'text-[#D2DE63] underline underline-offset-4 decoration-[#D2DE63]'
            : 'text-[#F2F6FC]/85 hover:text-[#D2DE63]'
        }`}
      >
        <span>{item.label}</span>
        {isActive && <span className="font-montreal-thin text-[14px]">→</span>}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F2F6FC] overflow-x-clip">
      <Navbar
        onOpenInquiry={handleOpenInquiry}
        onSwitchToActor={() => onSwitchToActor()}
        onNavigateSection={(sectionId) => onSwitchToDesigner(sectionId)}
        onSwitchToPortfolio={() =>
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
        activePage="portfolio"
      />

      <main>
        {/* 1. Video Hero (matches ShowIt #0E2521 base + looping B-roll + Dominique Bold headline) */}
        <section className="relative bg-[#0E2521] min-h-[448px] md:min-h-[680px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden pt-[110px] pb-16 lg:pt-[150px] lg:pb-[96px]">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none"
          >
            <source src={PORTFOLIO_ASSETS.heroVideo} type="video/mp4" />
          </video>

          {/* Bottom dark gradient fade into #000000 projects block */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 36%, rgba(14,37,33,0.25) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-[104px]">
            <p className="font-hk text-[13px] lg:text-[15px] tracking-[0.06em] uppercase text-[#F2F6FC] mb-3 lg:mb-4">
              the project showcase
            </p>
            <h1 className="font-dominique uppercase text-[#F2F6FC] text-[clamp(58px,13.5vw,166px)] leading-[0.82] tracking-[-0.01em] max-w-[1024px]">
              A behind-the-scenes tour of epic client projects.
            </h1>

            <div className="mt-6 flex justify-end lg:absolute lg:right-[36px] lg:bottom-[-24px]">
              <span
                aria-hidden="true"
                className="font-montreal-light text-[34px] text-[#F2F6FC] leading-none select-none"
              >
                ★
              </span>
            </div>
          </div>
        </section>

        {/* Mobile Sticky Category Bar */}
        <div className="lg:hidden sticky top-[72px] z-40 bg-[#0B0B0B]/95 backdrop-blur-md border-y border-[#2E2E2E]">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="w-full h-[54px] px-5 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <img
                src={PORTFOLIO_ASSETS.mobileFilterMark}
                alt=""
                aria-hidden="true"
                className="w-[26px] h-[26px] object-contain"
              />
              <span className="font-hk text-[12px] tracking-[0.06em] uppercase text-[#D2DE63]">
                See more design styles
              </span>
            </div>
            <span className="font-montreal-regular text-[12px] text-[#F2F6FC]/75 flex items-center gap-1.5">
              <span>{currentMeta.label}</span>
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </span>
          </button>
        </div>

        {/* 2. Black Projects Showcase: Sticky Left Sidebar + Right Grid / Branding Galleries */}
        <section
          ref={showcaseRef}
          id="portfolio-projects"
          className="relative bg-[#000000] border-t border-[#2E2E2E] overflow-x-clip scroll-mt-[88px]"
        >
          <div className="mx-auto w-full max-w-[1200px] flex flex-col lg:flex-row">
            {/* Desktop Sticky Left Sidebar (never use overflow-hidden on parent!) */}
            <aside className="hidden lg:block w-[332px] shrink-0 border-r border-[#2E2E2E] px-8 py-12">
              <div className="sticky top-[112px] space-y-8">
                {/* Explore by category */}
                <div>
                  <p className="font-hk text-[12px] tracking-[0.06em] uppercase text-[#D2DE63] mb-2">
                    Explore by category ↓
                  </p>
                  <div className="border-t border-[#2E2E2E] pt-2">
                    {exploreItems.map(renderCategoryButton)}
                  </div>
                </div>

                {/* More by design style */}
                <div>
                  <p className="font-hk text-[12px] tracking-[0.06em] uppercase text-[#D2DE63] mb-2">
                    More by design style ↓
                  </p>
                  <div className="border-t border-[#2E2E2E] pt-2 space-y-0.5">
                    {styleItems.map(renderCategoryButton)}
                  </div>
                </div>

                {/* More by project type */}
                <div>
                  <p className="font-hk text-[12px] tracking-[0.06em] uppercase text-[#D2DE63] mb-2">
                    More by project type ↓
                  </p>
                  <div className="border-t border-[#2E2E2E] pt-2 space-y-0.5">
                    {typeItems.map(renderCategoryButton)}
                  </div>
                </div>

                {/* Quick Note Box */}
                <div className="border border-[#2E2E2E] p-4 bg-[#0B0B0B]">
                  <div className="flex items-center gap-3 mb-2.5">
                    <img
                      src={PORTFOLIO_ASSETS.sidebarAvatar}
                      alt="Sarah Kleist"
                      className="w-[34px] h-[34px] rounded-full object-cover object-[25%_32%] shrink-0"
                    />
                    <span className="font-jane text-[20px] leading-none text-[#F2F6FC]">
                      Hi! Quick note:
                    </span>
                  </div>
                  <p className="font-light text-[13px] leading-[1.55] text-[#F2F6FC]/85">
                    Feel free to click below! ↓ There are around 40 websites here
                    to inspire you, and you can explore by style or project type.
                    ★
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Column: Active Category Header + Projects Grid OR Branding Sliders */}
            <div className="flex-1 min-w-0 px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
              <div className="mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#2E2E2E] pb-6">
                <h2 className="font-montreal-light text-[#F2F6FC] text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-[-0.015em]">
                  {currentMeta.headingBefore}{' '}
                  <strong className="font-montreal-semibold">
                    {currentMeta.headingBold}
                  </strong>
                  {currentMeta.headingAfter ? ` ${currentMeta.headingAfter}` : ''}
                </h2>
                <p className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#D2DE63]">
                  {activeCategory === 'branding'
                    ? '5 Brand Suites'
                    : '8 Featured Websites'}
                </p>
              </div>

              {activeCategory === 'branding' ? (
                <div>
                  {BRANDING_GALLERIES.map((gallery) => (
                    <BrandingRow key={gallery.id} gallery={gallery} />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-12">
                  {PORTFOLIO_WEBSITE_ITEMS[activeCategory].map((card) => (
                    <figure key={card.id} className="group">
                      <button
                        type="button"
                        onClick={() => setLightboxCard(card)}
                        className="relative block w-full aspect-[353/641] overflow-hidden bg-[#141414] cursor-pointer text-left"
                        aria-label={`Preview ${card.caption}`}
                      >
                        <img
                          src={card.image}
                          alt={card.alt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          style={{ objectPosition: card.objectPosition }}
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#000000]/80 via-[#000000]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between">
                          <span className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#D2DE63]">
                            View Full Preview
                          </span>
                          <span className="font-montreal-thin text-[20px] text-[#F2F6FC]">
                            →
                          </span>
                        </div>
                      </button>
                      <figcaption className="mt-3 font-hk text-[12px] tracking-[0.04em] uppercase text-[#F2F6FC]/90">
                        {card.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3. Mini About: Tilted 3-Photo Polaroid / Strip Collage + Copy */}
        <section className="relative bg-[#0F0F0F] border-t border-[#2E2E2E] py-20 lg:py-0 lg:min-h-[958px] flex items-center overflow-x-clip">
          <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-0 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-0 items-center">
            {/* Tilted 3-image Polaroid Collage */}
            <div className="lg:col-span-6 relative h-[430px] sm:h-[520px] lg:h-[820px] mx-auto w-full max-w-[360px] sm:max-w-[440px] lg:max-w-none">
              {/* Back rotated framed portrait (sarah-klein-0010.jpg, 7deg) */}
              <div className="absolute left-[0%] top-[2%] lg:left-[-56px] lg:top-[8px] w-[72%] lg:w-[445px] aspect-[445/480] bg-[#F2F6FC] p-[3px] rotate-[7deg] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                <img
                  src={PORTFOLIO_ASSETS.collageBack}
                  alt="Sarah Kleist portrait"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Front rotated framed portrait (sarah-klein-0044.jpg, -5deg) */}
              <div className="absolute right-[0%] top-[24%] lg:left-[125px] lg:right-auto lg:top-[219px] w-[62%] lg:w-[402px] aspect-[402/528] bg-[#F2F6FC] p-[3px] -rotate-[5deg] shadow-[2px_8px_28px_rgba(0,0,0,0.6)] z-10">
                <img
                  src={PORTFOLIO_ASSETS.collageFront}
                  alt="Sarah Kleist editorial studio portrait"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Photo booth strip overlay (12.png, 8deg) */}
              <img
                src={PORTFOLIO_ASSETS.collageStrip}
                alt="Sarah Kleist photo booth strip"
                loading="lazy"
                className="absolute left-[4%] bottom-[2%] lg:left-[-108px] lg:bottom-auto lg:top-[356px] w-[66%] lg:w-[420px] h-auto rotate-[8deg] drop-shadow-[0_16px_28px_rgba(0,0,0,0.6)] z-20 pointer-events-none"
              />

              {/* Script label */}
              <p className="absolute left-[8%] bottom-[0%] lg:left-[187px] lg:bottom-auto lg:top-[752px] -rotate-[5deg] font-jane text-[22px] lg:text-[26px] text-[#F2F6FC] whitespace-nowrap z-30">
                Meet your designer
              </p>
            </div>

            {/* Right Column Copy */}
            <div className="lg:col-span-6 lg:pl-12 xl:pl-16 max-w-[540px] mx-auto lg:mx-0">
              <h2 className="font-montreal-light text-[#F2F6FC] text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.12] tracking-[-0.015em]">
                <strong className="font-montreal-semibold">
                  I&apos;ve got range.
                </strong>{' '}
                (And that&apos;s the whole point.)
              </h2>

              <div className="mt-6 lg:mt-8 space-y-5 font-light text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.68] text-[#F2F6FC]/92">
                <p>
                  So... you&apos;re looking for a designer who can capture your
                  essence and turn it into something elevated, intentional, and
                  the most irresistible version of you, right?
                </p>
                <p>
                  Well, HI! I&apos;m{' '}
                  <strong className="font-montreal-semibold">
                    Sarah Kleist
                  </strong>
                  , and unlike a lot of designers, I don&apos;t have a
                  ~signature style~ because I don&apos;t believe in making every
                  client look like they hired the same designer. (Kiss. 👀) Your
                  brand is specific, so your design should be too.
                </p>
                <p>
                  What I <em>do</em> have is an image-driven design philosophy,
                  an almost obsessive attention to space and hierarchy, and the
                  ability to adapt to whatever style your brand calls for. Chic
                  and minimalist? No problem. Warm and editorial? Easy. Fun and
                  unapologetic? Absolutely. Intimate and architectural? Hire me
                  right now.
                </p>
                <p>
                  And after 260+ launched projects across 5+ years, I&apos;ve got
                  the track record to prove it.
                </p>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onSwitchToDesigner('website-week')}
                  className="btn-primary min-w-[195px] h-[51px]"
                >
                  Explore Services <span className="font-montreal-thin">→</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Testimonials Marquee (exact 371x538 alternating bordered / #0F2420 / photo cards) */}
        <section className="relative bg-[#0F0F0F] border-t border-[#2E2E2E] py-16 lg:py-24 overflow-hidden">
          <div
            ref={sliderWrapperRef}
            className="w-full overflow-x-auto md:overflow-hidden no-scrollbar px-5 md:px-0"
          >
            <div
              className={`portfolio-slider-track ${manualSlide ? 'paused' : ''}`}
              style={
                manualSlide
                  ? { transform: `translateX(-${slideIdx * 391}px)` }
                  : undefined
              }
            >
              {duplicatedTestimonials.map((item, idx) => {
                const badge = BADGE_PALETTES[idx % BADGE_PALETTES.length];
                return (
                  <article
                    key={`${item.author}-${idx}`}
                    className={`portfolio-testimonial-box ${
                      item.variant === 'alt'
                        ? 'is-alt'
                        : item.variant === 'photo'
                          ? 'is-photo'
                          : ''
                    }`}
                    style={
                      item.variant === 'photo' && item.bgImage
                        ? { backgroundImage: `url(${item.bgImage})` }
                        : undefined
                    }
                  >
                    {item.variant !== 'photo' && (
                      <div
                        className="absolute top-[19px] right-[19px] md:top-[25px] md:right-[25px] w-[72px] h-[72px] md:w-[96px] md:h-[96px] flex items-center justify-center font-dominique text-[24px] md:text-[32px] select-none"
                        style={{ backgroundColor: badge.bg, color: badge.fg }}
                        aria-hidden="true"
                      >
                        {item.initials}
                      </div>
                    )}

                    <div className="absolute bottom-[30px] left-[19px] md:bottom-[40px] md:left-[25px] max-w-[242px] md:max-w-[294px] z-10">
                      <div
                        className="font-montreal-light text-[13px] md:text-[17px] text-[#D2DE63] tracking-[0.2em] mb-[13px] md:mb-[17px]"
                        aria-label="5 out of 5 stars"
                      >
                        ★★★★★
                      </div>
                      <p className="font-montreal-light text-[18px] md:text-[25px] leading-[1.2] tracking-[-0.015em] text-[#FFFFFF] mb-[16px] md:mb-[21px]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <p className="font-hk text-[12px] md:text-[14px] tracking-[0.025em] uppercase text-[#FFFFFF]">
                        {item.author}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="horizontal-nav-arrows">
            <button
              type="button"
              onClick={() => handleSlideTestimonials(-1)}
              aria-label="Previous testimonials"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => handleSlideTestimonials(1)}
              aria-label="Next testimonials"
            >
              →
            </button>
          </div>
        </section>

        {/* 5. Final CTA */}
        <section className="relative bg-[#0F0F0F] min-h-[383px] lg:min-h-[630px] flex items-center justify-center overflow-hidden py-24 lg:py-28">
          <img
            src={PORTFOLIO_ASSETS.finalCtaBg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-60 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,15,15,1) 0%, rgba(15,15,15,0.28) 55%, rgba(15,15,15,0.6) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 text-center">
            <h2 className="font-dominique uppercase text-[#F2F6FC] text-[clamp(52px,12vw,165px)] leading-[0.82] tracking-[-0.01em]">
              Let&apos;s make one of these for you.
            </h2>

            <p className="mt-7 lg:mt-9 mx-auto max-w-[803px] font-light text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.6] text-[#F2F6FC]">
              You&apos;ve seen what&apos;s possible, now let&apos;s make it
              happen for you! ★ No matter where you&apos;re starting or what you
              need, I can help you go from{' '}
              <em className="italic">&ldquo;my website is fine, I guess&rdquo;</em>{' '}
              to{' '}
              <em className="italic">
                &ldquo;damn, I can&apos;t stop sending people the link.&rdquo;
              </em>
            </p>

            <div className="mt-8 lg:mt-10 flex items-center justify-center">
              <button
                type="button"
                onClick={() => handleOpenInquiry('The Website Week ($3,900+)')}
                className="btn-primary min-w-[166px] h-[51px]"
              >
                Inquire Now <span className="font-montreal-thin">→</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="hidden lg:flex items-center justify-center absolute right-8 bottom-[-36px] font-montreal-thin text-[62px] leading-none text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer -rotate-90"
            >
              →
            </button>
          </div>
        </section>
      </main>

      <Footer
        onOpenInquiry={handleOpenInquiry}
        onSwitchToActor={onSwitchToActor}
        onNavigateDesigner={onSwitchToDesigner}
        onSwitchToPortfolio={() =>
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      />

      {/* Mobile Slide-In Category Drawer */}
      <div
        className={`fixed inset-0 z-[75] lg:hidden transition-opacity duration-300 ${
          drawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#0B0B0B]/80 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        />
        <div
          className={`absolute left-0 top-0 bottom-0 w-[86%] max-w-[340px] bg-[#0F0F0F] border-r border-[#2E2E2E] p-6 overflow-y-auto transition-transform duration-300 ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <span className="font-hk text-[12px] tracking-[0.06em] uppercase text-[#D2DE63]">
              Select a category ↓
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close category menu"
              className="text-[#F2F6FC] hover:text-[#D2DE63] cursor-pointer"
            >
              <svg viewBox="0 0 512 512" className="w-6 h-6 fill-current">
                <polygon points="405 121.8 390.2 107 256 241.2 121.8 107 107 121.8 241.2 256 107 390.2 121.8 405 256 270.8 390.2 405 405 390.2 270.8 256 405 121.8" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <p className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#F2F6FC]/55 mb-2">
                Explore by category
              </p>
              <div className="border-t border-[#2E2E2E] pt-2">
                {exploreItems.map(renderCategoryButton)}
              </div>
            </div>

            <div>
              <p className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#F2F6FC]/55 mb-2">
                More by design style
              </p>
              <div className="border-t border-[#2E2E2E] pt-2">
                {styleItems.map(renderCategoryButton)}
              </div>
            </div>

            <div>
              <p className="font-hk text-[11px] uppercase tracking-[0.06em] text-[#F2F6FC]/55 mb-2">
                More by project type
              </p>
              <div className="border-t border-[#2E2E2E] pt-2">
                {typeItems.map(renderCategoryButton)}
              </div>
            </div>

            <div className="border border-[#2E2E2E] p-4 bg-[#0B0B0B]">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={PORTFOLIO_ASSETS.sidebarAvatar}
                  alt="Sarah Kleist"
                  className="w-[32px] h-[32px] rounded-full object-cover object-[25%_32%]"
                />
                <span className="font-jane text-[18px] text-[#F2F6FC]">
                  Hi! Quick note:
                </span>
              </div>
              <p className="font-light text-[12px] leading-[1.5] text-[#F2F6FC]/80">
                There are around 40 websites here to inspire you—tap any style
                or project type to browse. ★
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal for Website Screenshots */}
      {lightboxCard && (
        <div
          className="fixed inset-0 z-[85] bg-[#000000]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxCard.caption}
        >
          <div
            className="relative w-full max-w-[820px] max-h-[90vh] bg-[#0F0F0F] border border-[#2E2E2E] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#2E2E2E] shrink-0">
              <p className="font-hk text-[12px] uppercase tracking-[0.06em] text-[#D2DE63]">
                {lightboxCard.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxCard(null)}
                aria-label="Close preview"
                className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 512 512" className="w-5 h-5 fill-current">
                  <polygon points="405 121.8 390.2 107 256 241.2 121.8 107 107 121.8 241.2 256 107 390.2 121.8 405 256 270.8 390.2 405 405 390.2 270.8 256 405 121.8" />
                </svg>
              </button>
            </div>
            <div className="overflow-y-auto bg-[#0B0B0B]">
              <img
                src={lightboxCard.image}
                alt={lightboxCard.alt}
                className="w-full h-auto block"
              />
            </div>
            <div className="px-5 py-4 border-t border-[#2E2E2E] flex items-center justify-between gap-4 shrink-0">
              <span className="font-light text-[13px] text-[#F2F6FC]/75">
                Want a site with this vibe?
              </span>
              <button
                type="button"
                onClick={() => {
                  setLightboxCard(null);
                  handleOpenInquiry('The Website Week ($3,900+)');
                }}
                className="btn-primary py-2 px-5 text-[13px]"
              >
                Inquire Now <span className="font-montreal-thin">→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <InquiryModal
        open={inquiryOpen}
        presetService={presetService}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
