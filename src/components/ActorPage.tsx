import { useEffect, useRef, useState } from 'react';
import {
  ACTOR_ALBUMS,
  ACTOR_ASSETS,
  MUSICAL_THEATRE_CLIPS,
  PRESS_LOGOS,
  TV_FILM_CLIPS,
} from '../data/actorData';

interface ActorPageProps {
  onSwitchToDesigner: () => void;
}

export function ActorPage({ onSwitchToDesigner }: ActorPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hProgress, setHProgress] = useState(0);
  const hSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const container = hSectionRef.current;
      if (!container || window.innerWidth < 1024) {
        setHProgress(0);
        return;
      }
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      setHProgress(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#F2F6FC]">
      {/* Actor Navigation Bar — full-bleed width matching reference screenshot */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b border-[#2E2E2E] transition-colors duration-300 ${
          scrolled ? 'bg-[#0F0F0F]/95 backdrop-blur-md' : 'bg-[#0F0F0F]/65 backdrop-blur-sm'
        }`}
      >
        <div className="w-full h-[64px] lg:h-[76px] px-5 lg:px-[28px] flex items-center justify-between">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-jane text-[#F2F6FC] text-[23px] lg:text-[29px] leading-none hover:opacity-80 transition-opacity cursor-pointer shrink-0"
          >
            Sarah Kleist
          </button>

          {/* Desktop Center Links */}
          <nav className="hidden lg:flex items-center gap-[56px] xl:gap-[88px]">
            <button
              type="button"
              onClick={() => scrollTo('actor-about')}
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer whitespace-nowrap"
            >
              About
            </button>
            <a
              href={ACTOR_ASSETS.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors whitespace-nowrap"
            >
              Headshot/Res
            </a>
            <button
              type="button"
              onClick={() => scrollTo('actor-media')}
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer whitespace-nowrap"
            >
              Media
            </button>
            <button
              type="button"
              onClick={() => scrollTo('actor-contact')}
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact
            </button>
          </nav>

          {/* Desktop Designer / Actor Switch (checked to Actor) */}
          <div className="hidden lg:flex items-center gap-[10px] shrink-0">
            <span className="font-sans text-[13px] font-normal text-white/50">
              Designer
            </span>
            <button
              type="button"
              onClick={onSwitchToDesigner}
              aria-label="Switch back to Designer website"
              aria-pressed={true}
              className="role-toggle-track scale-90 origin-center"
            >
              <span className="role-toggle-thumb is-actor" />
            </button>
            <span className="font-sans text-[13px] font-normal text-white">
              Actor
            </span>
          </div>

          {/* Mobile 2-line Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open actor menu"
            className="lg:hidden text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 512 512" className="w-[30px] h-[30px] fill-current">
              <rect x="60" y="201" width="392" height="12" />
              <rect x="60" y="301" width="392" height="12" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Actor Drawer */}
      <div
        className={`fixed inset-0 z-[70] bg-[#0F0F0F] transition-opacity duration-300 lg:hidden flex flex-col justify-between overflow-hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="relative h-[44%] w-full overflow-hidden">
          <img
            src={ACTOR_ASSETS.mobileNavPhoto}
            alt="Sarah Kleist performing"
            className="w-full h-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, #0F0F0F 0%, rgba(15,15,15,0) 100%)',
            }}
          />
          <div className="absolute top-0 inset-x-0 flex items-center justify-between px-5 py-4">
            <span className="font-jane text-[23px] text-[#F2F6FC]">Sarah Kleist</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close actor menu"
              className="text-[#F2F6FC] cursor-pointer"
            >
              <svg viewBox="0 0 512 512" className="w-[28px] h-[28px] fill-current">
                <polygon points="405 121.8 390.2 107 256 241.2 121.8 107 107 121.8 241.2 256 107 390.2 121.8 405 256 270.8 390.2 405 405 390.2 270.8 256 405 121.8" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="flex flex-col px-6 pb-8">
          <button
            type="button"
            onClick={() => scrollTo('actor-about')}
            className="py-4 border-b border-[#2E2E2E] text-left font-montreal-semibold text-[25px] text-[#F2F6FC] cursor-pointer"
          >
            About
          </button>
          <a
            href={ACTOR_ASSETS.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="py-4 border-b border-[#2E2E2E] font-montreal-medium text-[25px] text-[#F2F6FC]"
          >
            Headshot &amp; Resume
          </a>
          <button
            type="button"
            onClick={() => scrollTo('actor-media')}
            className="py-4 border-b border-[#2E2E2E] text-left font-montreal-medium text-[25px] text-[#F2F6FC] cursor-pointer"
          >
            Media
          </button>
          <div className="pt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => scrollTo('actor-contact')}
              className="font-montreal-medium text-[25px] text-[#F2F6FC] cursor-pointer"
            >
              Contact
            </button>
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] text-white/50">Designer</span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSwitchToDesigner();
                }}
                aria-label="Switch back to Designer website"
                className="relative w-[54px] h-[30px] rounded-full border border-white/40 cursor-pointer"
              >
                <span className="absolute right-[3px] top-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full bg-[#D2DE63]" />
              </button>
              <span className="text-[11px] text-white">Actor</span>
            </div>
          </div>
        </nav>
      </div>

      {/* HERO SECTION — full-bleed architectural grid matching reference screenshot */}
      <section
        id="actor-hero"
        className="relative bg-[#0F0F0F] border-b border-[#2E2E2E] overflow-hidden pt-[64px] lg:pt-[76px] min-h-[756px] lg:h-[calc(100vh-140px)] lg:min-h-[680px] lg:max-h-[880px] grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Architectural Panel (5 cols on lg -> ~40% width) */}
        <div className="relative z-10 order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between bg-[#0F0F0F] lg:border-r lg:border-[#2E2E2E]">
          {/* Vertical hairline margin rail on left side matching screenshot */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[28px] xl:left-[38px] inset-y-0 w-[1px] bg-[#2E2E2E] pointer-events-none"
          />

          {/* Giant staggered SARAH / KLEIST display title */}
          <div className="relative flex-1 flex items-center px-5 -mt-12 lg:mt-0 lg:pl-[56px] xl:pl-[72px] lg:pr-6 select-none">
            <h1 className="font-dominique-extra uppercase text-[#F2F6FC] text-[80px] sm:text-[126px] lg:text-[clamp(108px,11vw,190px)] leading-[0.82] tracking-[0em] w-full">
              <span className="block">SARAH</span>
              <span className="block pl-[48px] sm:pl-[88px] lg:pl-[18%]">
                KLEIST
              </span>
            </h1>
          </div>

          {/* 3-Row Hairline Spec Grid (top-left HK label + centered Sea Salt script value) */}
          <div className="relative lg:pl-[28px] xl:pl-[38px]">
            <div className="border-t border-[#2E2E2E]">
              {/* Row 1: BASED IN / HEIGHT / UNION */}
              <div className="grid grid-cols-2 sm:grid-cols-3 border-b border-[#2E2E2E]">
                <div className="relative px-3.5 pt-2.5 pb-3.5 min-h-[64px] border-r border-[#2E2E2E] flex flex-col justify-between">
                  <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/70">
                    Based in:
                  </span>
                  <span className="font-seasalt text-[22px] xl:text-[28px] leading-[0.95] text-[#F2F6FC] text-center">
                    New York
                  </span>
                </div>
                <div className="relative px-3.5 pt-2.5 pb-3.5 min-h-[64px] sm:border-r border-[#2E2E2E] flex flex-col justify-between">
                  <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/70">
                    Height:
                  </span>
                  <span className="font-seasalt text-[24px] xl:text-[31px] leading-[0.95] text-[#F2F6FC] text-center">
                    5&apos;5&quot;
                  </span>
                </div>
                <div className="relative col-span-2 sm:col-span-1 px-3.5 pt-2.5 pb-3.5 min-h-[64px] border-t sm:border-t-0 border-[#2E2E2E] flex flex-col justify-between">
                  <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/70">
                    Union:
                  </span>
                  <span className="font-seasalt text-[24px] xl:text-[29px] leading-[0.95] text-[#F2F6FC] text-center">
                    AEA
                  </span>
                </div>
              </div>

              {/* Row 2: KNOWN FOR */}
              <div className="relative px-3.5 pt-2.5 pb-3.5 min-h-[64px] border-b border-[#2E2E2E] flex flex-col justify-between">
                <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/70">
                  Known for:
                </span>
                <span className="font-seasalt text-[23px] xl:text-[30px] leading-[0.95] text-[#F2F6FC] pl-4 sm:pl-10">
                  belt &amp; killer riffing
                </span>
              </div>

              {/* Row 3: EXCITED BY */}
              <div className="relative px-3.5 pt-2.5 pb-3.5 min-h-[64px] border-b border-[#2E2E2E] flex flex-col justify-between">
                <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/70">
                  Excited by:
                </span>
                <span className="font-seasalt text-[23px] xl:text-[30px] leading-[0.95] text-[#F2F6FC] pl-4 sm:pl-10">
                  pop, rock, &amp; contemporary musicals
                </span>
              </div>
            </div>

            {/* Bottom architectural spacing strip */}
            <div className="hidden lg:block h-[60px] xl:h-[78px]" />
          </div>
        </div>

        {/* Right Full-Bleed Portrait (7 cols on lg -> ~60% width) */}
        <div className="relative order-1 lg:order-2 lg:col-span-7 w-full h-[340px] sm:h-[420px] lg:h-full overflow-hidden">
          <img
            src={ACTOR_ASSETS.heroPortrait}
            alt="Sarah Kleist in a moody portrait wearing orange sunglasses and a black mesh top"
            className="w-full h-full object-cover object-[center_20%]"
          />
          {/* Subtle left edge shadow seam */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[120px]"
            style={{
              background:
                'linear-gradient(90deg, rgba(15,15,15,0.5) 0%, rgba(15,15,15,0) 100%)',
            }}
          />
          {/* Bottom fade on mobile */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, #0F0F0F 0%, rgba(15,15,15,0) 65%)',
            }}
          />
        </div>
      </section>

      {/* AS SEEN IN PRESS BAR — compact centered logo strip */}
      <section className="relative bg-[#0F0F0F] border-b border-[#2E2E2E] py-8 lg:py-0 lg:h-[140px] flex items-center justify-center">
        <div className="w-full max-w-[1060px] mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-12">
          <p className="font-hk text-[11px] lg:text-[13px] tracking-[0.06em] uppercase text-[#F2F6FC] shrink-0">
            As seen in...
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 lg:gap-x-12 gap-y-4">
            {PRESS_LOGOS.map((logo) => (
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                className={`${logo.heightClass} w-auto object-contain opacity-95`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT + HEADSHOT/RESUME (horizontal scroll-linked stage on desktop, vertical stack on mobile) */}
      <section
        id="actor-about"
        ref={hSectionRef}
        className="relative bg-[#0F0F0F] lg:h-[210vh]"
      >
        <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden">
          <div
            className="flex flex-col lg:flex-row lg:w-[200vw] lg:h-full transition-transform duration-75 ease-out"
            style={{
              transform: `translate3d(-${hProgress * 50}%, 0, 0)`,
            }}
          >
            {/* Slide 1: HI, I'M SARAH KLEIST — sharp diagonal dark wedge + full-stage RENT photo */}
            <div className="relative w-full lg:w-[100vw] lg:h-full bg-[#0F0F0F] border-b lg:border-b-0 border-[#2E2E2E] overflow-hidden flex flex-col lg:flex-row lg:items-center">
              {/* Right RENT stage production photo (full height, ~74% width showing cast + camera!) */}
              <div
                aria-hidden="true"
                className="relative lg:absolute lg:right-0 lg:inset-y-0 w-full h-[360px] lg:h-full lg:w-[76%] overflow-hidden pointer-events-none"
              >
                <img
                  src={ACTOR_ASSETS.rentStage}
                  alt="Sarah Kleist performing on stage in RENT"
                  className="w-full h-full object-cover object-[28%_28%] lg:object-[38%_52%]"
                />
                <div
                  className="lg:hidden absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(0deg, #0F0F0F 0%, rgba(15,15,15,0) 60%)',
                  }}
                />
              </div>

              {/* Signature sharp diagonal #0F0F0F solid wedge cutting across left edge */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 bg-[#0F0F0F] pointer-events-none"
                style={{
                  clipPath: 'polygon(0 0, 44% 0, 34% 100%, 0 100%)',
                }}
              />
              {/* Soft inner feather right along the diagonal edge for seamless transition */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(100deg, rgba(15,15,15,0.28) 32%, rgba(15,15,15,0) 56%)',
                }}
              />

              {/* Far-left 2-column bio text sized so all 5 paragraphs fit cleanly in view */}
              <div className="relative z-10 w-full px-6 sm:px-10 lg:pl-[36px] xl:pl-[52px] lg:pr-6 pb-14 -mt-8 lg:mt-0 lg:py-0">
                <div className="max-w-[540px] xl:max-w-[580px] mx-auto lg:mx-0">
                  <p className="font-hk text-[12px] lg:text-[13px] tracking-[0.06em] uppercase text-[#F2F6FC] text-center lg:text-left">
                    Hi, I&apos;m
                  </p>
                  <h2 className="mt-1.5 font-dominique uppercase text-[#F2F6FC] text-[58px] sm:text-[84px] lg:text-[98px] xl:text-[116px] leading-[0.88] text-center lg:text-left whitespace-nowrap">
                    Sarah Kleist
                  </h2>
                  <div className="mt-5 lg:mt-6 lg:columns-2 lg:gap-[32px] font-light text-[13px] xl:text-[14px] leading-[1.58] tracking-[0.01em] text-[#F2F6FC]/95 text-center lg:text-left space-y-3.5">
                    <p>
                      ...but there are probably 15 other Sarahs in your life, so
                      you can call me Kleist if you want.{' '}
                      <em className="italic">(No pressure, obviously.)</em>
                    </p>
                    <p>
                      Whether it&apos;s an old story told in a fresh new way, or a
                      narrative that looks, feels, and sounds more modern, I
                      believe the best way to reach today&apos;s audiences is to
                      introduce characters they can relate to, written by
                      composers influenced by the sounds of{' '}
                      <em className="italic">today.</em>
                    </p>
                    <p>
                      Translation: I&apos;m probably not the best fit for your
                      grandma&apos;s musical theatre{' '}
                      <em className="italic">
                        (unless your grandma was wildly cool and ahead of her
                        time, in which case, introduce us)
                      </em>
                      .
                    </p>
                    <p>
                      Aside from my{' '}
                      <a
                        href="https://www.youtube.com/watch?v=llhmCuAphCU"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D2DE63] underline underline-offset-4 hover:opacity-80"
                      >
                        pop-punk cover of Defying Gravity
                      </a>
                      , I&apos;m known for being{' '}
                      <em className="italic">
                        &ldquo;super chill,&rdquo; &ldquo;ridiculously
                        reliable,&rdquo; and &ldquo;great on the middle harmony
                        because I *actually* learn it.&rdquo;
                      </em>{' '}
                      (Real quotes! Can provide references!)
                    </p>
                    <p>
                      What I am NOT known for is humility on a website&mdash;I
                      design websites for a living, so I know{' '}
                      <em className="italic">exactly</em> how far a little
                      strategic bragging and well-timed sarcasm can take you on
                      the internet. ;)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 2: HEADSHOT & RESUME */}
            <div className="relative w-full lg:w-[100vw] lg:h-full bg-[#0F0F0F] border-b lg:border-b-0 lg:border-l border-[#2E2E2E] overflow-hidden flex items-center py-20 lg:py-0">
              {/* Right atmospheric background image */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute right-0 inset-y-0 w-[48%] pointer-events-none"
              >
                <img
                  src={ACTOR_ASSETS.headshotBg}
                  alt=""
                  className="w-full h-full object-cover opacity-[0.6]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, #0F0F0F 0%, rgba(15,15,15,0.2) 55%, rgba(15,15,15,0) 100%)',
                  }}
                />
              </div>

              <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 lg:px-0 flex flex-col lg:flex-row items-center lg:pl-[40px] gap-10 lg:gap-12">
                {/* Vertical rotated HEADSHOT & RESUME lockup on desktop */}
                <div className="flex flex-col items-center lg:w-[210px] shrink-0 select-none lg:-rotate-90">
                  <span className="font-montreal-thin text-[44px] lg:text-[90px] leading-[0.8] text-[#F2F6FC]">
                    &amp;
                  </span>
                  <h2 className="font-dominique uppercase text-[48px] lg:text-[100px] leading-[0.84] text-[#F2F6FC] whitespace-nowrap">
                    Headshot Resume
                  </h2>
                </div>

                {/* Headshot portrait + emerald Download button */}
                <div className="relative w-[240px] sm:w-[300px] lg:w-[404px] aspect-[404/569] overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.6)] shrink-0">
                  <img
                    src={ACTOR_ASSETS.headshotPortrait}
                    alt="Sarah Kleist actor headshot in black leather jacket"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-7 lg:bottom-10 flex justify-center">
                    <a
                      href={ACTOR_ASSETS.resumePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-emerald"
                    >
                      View/Download H&amp;R
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEDIA SECTION (Sticky Left Sidebar + Scrolling Clips & Albums) */}
      <section
        id="actor-media"
        className="relative bg-[#0F0F0F] border-t border-b border-[#2E2E2E]"
      >
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Rail (374px desktop) */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#2E2E2E] relative">
            <div className="lg:sticky lg:top-[77px] lg:min-h-[calc(100vh-77px)] flex flex-col justify-between">
              <div>
                <div className="py-8 lg:py-9 px-6 border-b border-[#2E2E2E] text-center">
                  <h2 className="font-dominique uppercase text-[#F2F6FC] text-[56px] lg:text-[110px] leading-[0.86]">
                    Media
                  </h2>
                </div>

                <nav className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => scrollTo('actor-musical-theatre')}
                    className="py-4 px-6 border-b border-[#2E2E2E] font-hk text-[14px] lg:text-[15px] tracking-[0.06em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
                  >
                    Musical Theatre
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('actor-tv-film')}
                    className="py-4 px-6 border-b border-[#2E2E2E] font-hk text-[14px] lg:text-[15px] tracking-[0.06em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
                  >
                    TV / Film
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('actor-albums')}
                    className="py-4 px-6 border-b border-[#2E2E2E] font-hk text-[14px] lg:text-[15px] tracking-[0.06em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
                  >
                    Albums
                  </button>
                </nav>
              </div>

              <div
                aria-hidden="true"
                className="hidden lg:block relative flex-1 min-h-[280px] overflow-hidden"
              >
                <img
                  src={ACTOR_ASSETS.mediaSidebarBg}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.4]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, #0F0F0F 0%, rgba(15,15,15,0) 25%, rgba(15,15,15,0.6) 100%)',
                  }}
                />
              </div>
            </div>
          </aside>

          {/* Right Media Content */}
          <div className="lg:col-span-8">
            {/* MUSICAL THEATRE */}
            <div id="actor-musical-theatre" className="scroll-mt-20">
              <div className="py-7 lg:py-9 px-6 border-b border-[#2E2E2E] text-center">
                <h3 className="font-dominique uppercase text-[#F2F6FC] text-[50px] lg:text-[93px] leading-[0.88]">
                  Musical Theatre
                </h3>
              </div>

              <div className="px-6 sm:px-10 lg:px-[108px] py-14 lg:py-[72px] space-y-16 lg:space-y-[84px]">
                {MUSICAL_THEATRE_CLIPS.map((clip) => (
                  <div key={clip.id}>
                    <h4 className="font-montreal-light text-[#F2F6FC] text-[18px] lg:text-[21px] leading-[1.2] mb-4">
                      {clip.title}
                    </h4>
                    <div className="relative aspect-video w-full bg-[#080808] overflow-hidden">
                      <iframe
                        src={`https://www.youtube.com/embed/${clip.youtubeId}`}
                        title={clip.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TV / FILM */}
            <div
              id="actor-tv-film"
              className="scroll-mt-20 border-t border-[#2E2E2E]"
            >
              <div className="py-7 lg:py-9 px-6 border-b border-[#2E2E2E] text-center">
                <h3 className="font-dominique uppercase text-[#F2F6FC] text-[50px] lg:text-[93px] leading-[0.88]">
                  TV / Film
                </h3>
              </div>

              <div className="px-6 sm:px-10 lg:px-[108px] py-14 lg:py-[72px] space-y-16 lg:space-y-[84px]">
                {TV_FILM_CLIPS.map((clip) => (
                  <div key={clip.id}>
                    <h4 className="font-montreal-light text-[#F2F6FC] text-[18px] lg:text-[25px] leading-[1.2] mb-4">
                      {clip.title}
                    </h4>
                    <div className="relative aspect-video w-full bg-[#080808] overflow-hidden">
                      <iframe
                        src={`https://www.youtube.com/embed/${clip.youtubeId}`}
                        title={clip.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ALBUMS */}
            <div
              id="actor-albums"
              className="scroll-mt-20 border-t border-[#2E2E2E]"
            >
              <div className="py-7 lg:py-9 px-6 border-b border-[#2E2E2E] text-center">
                <h3 className="font-dominique uppercase text-[#F2F6FC] text-[50px] lg:text-[93px] leading-[0.88]">
                  Albums
                </h3>
              </div>

              <div className="px-6 sm:px-10 lg:px-[108px] py-14 lg:py-[72px] grid grid-cols-2 gap-x-6 lg:gap-x-[100px] gap-y-12 lg:gap-y-[60px]">
                {ACTOR_ALBUMS.map((album) => (
                  <a
                    key={album.id}
                    href={album.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[#181818]">
                      <img
                        src={album.image}
                        alt={album.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-3.5 font-montreal-regular text-[11px] lg:text-[14px] leading-[1.45] tracking-[0.015em] text-[#F2F6FC]/90 group-hover:text-[#D2DE63] transition-colors">
                      {album.caption}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION + TALL TILTED EMERALD AGENCY CARD — full-bleed layout matching screenshot */}
      <section
        id="actor-contact"
        className="relative bg-[#0F0F0F] overflow-hidden min-h-[717px] lg:h-[780px] grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Full-Bleed Moody Portrait (~64% width on desktop) */}
        <div className="relative lg:col-span-7 xl:col-span-8 w-full h-[360px] sm:h-[440px] lg:h-full overflow-hidden lg:border-r lg:border-[#2E2E2E]">
          <img
            src={ACTOR_ASSETS.contactPortrait}
            alt="Sarah Kleist leaning against a dark wall in black outfit with sunglasses"
            className="w-full h-full object-cover object-[42%_22%]"
          />
          {/* Soft right fade into dark panel */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-[260px]"
            style={{
              background:
                'linear-gradient(270deg, #0F0F0F 0%, rgba(15,15,15,0.45) 45%, rgba(15,15,15,0) 100%)',
            }}
          />
          {/* Bottom fade on mobile */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, #0F0F0F 0%, rgba(15,15,15,0) 70%)',
            }}
          />
        </div>

        {/* Right Architectural Contact Column (~36% width on desktop) */}
        <div className="relative z-10 lg:col-span-5 xl:col-span-4 bg-[#0F0F0F] flex flex-col justify-between pb-16 lg:pb-0 -mt-12 lg:mt-0">
          {/* Staggered GET IN / TOUCH headline overlapping slightly left */}
          <div className="px-6 lg:px-0 lg:pt-[58px]">
            <h2 className="font-dominique uppercase text-[#F2F6FC] text-[56px] sm:text-[98px] lg:text-[clamp(86px,8.2vw,146px)] leading-[0.83] select-none lg:-ml-[108px]">
              <span className="block">GET IN</span>
              <span className="block pl-[44px] lg:pl-[124px]">TOUCH</span>
            </h2>
          </div>

          {/* Full-width hairline contact rows extending to right edge */}
          <div className="relative mt-8 lg:mt-[36px] border-t border-[#2E2E2E] flex-1">
            <div className="relative flex flex-col justify-between px-4 lg:px-5 py-3 min-h-[64px] border-b border-[#2E2E2E]">
              <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/75">
                Email
              </span>
              <a
                href="mailto:sarahkleistnyc@gmail.com"
                className="font-montreal-light text-[16px] lg:text-[21px] text-[#F2F6FC] hover:text-[#D2DE63] transition-colors pl-6 lg:pl-10 truncate"
              >
                sarahkleistnyc@gmail.com
              </a>
            </div>
            <div className="relative flex flex-col justify-between px-4 lg:px-5 py-3 min-h-[64px] border-b border-[#2E2E2E]">
              <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/75">
                Instagram
              </span>
              <a
                href="https://www.instagram.com/sarahkleist/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-montreal-light text-[16px] lg:text-[21px] text-[#F2F6FC] hover:text-[#D2DE63] transition-colors pl-6 lg:pl-14"
              >
                @sarahkleist
              </a>
            </div>
            <div className="relative flex flex-col justify-between px-4 lg:px-5 py-3 min-h-[64px] border-b border-[#2E2E2E]">
              <span className="font-hk text-[9px] tracking-[0.05em] uppercase text-[#F2F6FC]/75">
                Actors Access
              </span>
              <a
                href="https://resumes.actorsaccess.com/sarahkleist"
                target="_blank"
                rel="noopener noreferrer"
                className="font-montreal-light text-[16px] lg:text-[21px] text-[#F2F6FC] hover:text-[#D2DE63] transition-colors pl-6 lg:pl-16"
              >
                AA Profile <span className="font-montreal-thin">→</span>
              </a>
            </div>

            {/* Tall Tilted Emerald Agency Card flush to bottom edge matching screenshot */}
            <div className="relative mt-12 lg:mt-0 lg:absolute lg:right-[36px] xl:right-[48px] lg:bottom-[-4px] flex justify-center lg:block z-20">
              <div className="relative w-[240px] lg:w-[250px] xl:w-[270px] lg:h-[420px] xl:h-[455px] bg-[#1F5E4D] px-6 pt-8 pb-10 -rotate-[2deg] shadow-[0_26px_65px_rgba(0,0,0,0.6)] text-center flex flex-col items-center">
                <img
                  src={ACTOR_ASSETS.contactSticker}
                  alt=""
                  aria-hidden="true"
                  className="absolute -top-5 right-3 w-[52px] h-[52px] lg:w-[58px] lg:h-[58px] object-contain pointer-events-none"
                />
                <div className="w-[96px] h-[96px] lg:w-[114px] lg:h-[114px] rounded-full overflow-hidden bg-white ring-2 ring-white">
                  <img
                    src={ACTOR_ASSETS.agencyLogo}
                    alt="The Movement Agency logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="mt-5 font-hk text-[12px] lg:text-[14px] tracking-[0.06em] uppercase text-[#F2F6FC]">
                  The Movement Agency
                </h3>
                <p className="mt-2 font-inter text-[12px] lg:text-[14px] leading-[1.6] text-[#F2F6FC]/95">
                  Jim Keith, Agent
                  <br />
                  <a
                    href="mailto:jim@movement-agency.com"
                    className="hover:underline"
                  >
                    jim@movement-agency.com
                  </a>
                  <br />
                  (323) 462-5300
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTOR FOOTER (Pure black #000000 bar — compact centered layout matching screenshot) */}
      <footer className="relative z-30 bg-[#000000] text-[#F2F6FC]">
        <div className="mx-auto max-w-[1120px] min-h-[160px] lg:h-[190px] px-6 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-[72px] py-10 lg:py-0">
          <div className="hidden lg:flex items-center gap-[72px]">
            <button
              type="button"
              onClick={() => scrollTo('actor-about')}
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer whitespace-nowrap"
            >
              About
            </button>
            <a
              href={ACTOR_ASSETS.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors whitespace-nowrap"
            >
              Headshot/Res
            </a>
          </div>

          <h2 className="font-dominique-extra uppercase text-[#F2F6FC] text-[62px] lg:text-[90px] leading-[0.86] text-center select-none whitespace-nowrap">
            Sarah Kleist
          </h2>

          <div className="hidden lg:flex items-center gap-[72px]">
            <button
              type="button"
              onClick={() => scrollTo('actor-media')}
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer whitespace-nowrap"
            >
              Media
            </button>
            <button
              type="button"
              onClick={() => scrollTo('actor-contact')}
              className="font-hk text-[13px] tracking-[0.04em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Subfooter */}
        <div className="border-t border-[#383838] bg-[#0F0F0F] min-h-[55px] flex items-center justify-center px-5 py-4">
          <p className="font-inter font-light text-[8px] leading-[1.5] text-white text-center">
            © Kleist Creative LLC, 2027. |{' '}
            <a
              href="https://www.sarahkleist.com/legal"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#D2DE63]"
            >
              Legal
            </a>{' '}
            | Photography by{' '}
            <a
              href="https://www.sub-urbanphotography.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#D2DE63]"
            >
              Sub/Urban
            </a>{' '}
            and{' '}
            <a
              href="https://katherinemarchand.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#D2DE63]"
            >
              Katherine Marchand
            </a>{' '}
            | Videography by{' '}
            <a
              href="https://www.instagram.com/primmecreative/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[#D2DE63]"
            >
              Primme Creative
            </a>{' '}
            | Everything else by me ★
          </p>
        </div>
      </footer>
    </div>
  );
}
