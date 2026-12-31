import { useEffect, useState } from 'react';
import { SHOWIT_ASSETS } from '../data/siteData';

interface HeroProps {
  onOpenInquiry: (service?: string) => void;
}

const AMP_VARIANTS = [
  {
    fontClass: 'font-calligraphy',
    styleClass: 'text-[38px] md:text-[60px] top-[10%] right-[11%] md:right-[13%]',
  },
  {
    fontClass: 'font-wildstar',
    styleClass: 'text-[82px] md:text-[142px] top-[-6%] right-[12%] md:right-[14%]',
  },
  {
    fontClass: 'font-montreal-thin',
    styleClass: 'text-[96px] md:text-[179px] top-[-15%] right-[11%] md:right-[13%]',
  },
] as const;

export function Hero({ onOpenInquiry }: HeroProps) {
  const [ampIndex, setAmpIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAmpIndex((prev) => (prev + 1) % AMP_VARIANTS.length);
    }, 950);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="sticky top-0 z-0 h-screen min-h-[760px] w-full flex items-center justify-center bg-[#0F0F0F] overflow-hidden"
    >
      {/* Exact Showit B-roll video backdrop */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.6] pointer-events-none"
      >
        <source src={SHOWIT_ASSETS.brollMain} type="video/mp4" />
      </video>

      {/* Subtle dark atmospheric gradient scrim */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(15,15,15,0.45) 0%, rgba(15,15,15,0.15) 45%, rgba(15,15,15,0.88) 100%)',
        }}
      />

      {/* Exact 1200px Showit Hero composition */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 pt-20 pb-12 flex flex-col items-center text-center animate-hero-in">
        {/* Giant BRAND [&] / WEBSITE / DESIGN lockup */}
        <div className="relative w-full max-w-[1157px] select-none">
          <h1 className="font-dominique uppercase text-[#F2F6FC] text-[82px] sm:text-[138px] lg:text-[209px] leading-[0.75] tracking-[0em] text-center">
            <span className="inline-block relative">
              BRAND
              <span
                aria-hidden="true"
                className="inline-block w-[0.58em] md:w-[0.62em]"
              />
              {/* Cycling & floating in exact Showit slot next to BRAND */}
              {AMP_VARIANTS.map((variant, idx) => (
                <span
                  key={variant.fontClass}
                  aria-hidden="true"
                  className={`absolute leading-none text-[#D2DE63] pointer-events-none transition-opacity duration-200 ${variant.fontClass} ${
                    idx === 0
                      ? 'text-[34px] sm:text-[50px] lg:text-[60px] right-[0.06em] top-[0.34em]'
                      : idx === 1
                        ? 'text-[72px] sm:text-[110px] lg:text-[142px] right-[-0.02em] top-[0.06em]'
                        : 'text-[82px] sm:text-[135px] lg:text-[179px] right-[-0.02em] top-[-0.06em]'
                  } ${idx === ampIndex ? 'opacity-100' : 'opacity-0'}`}
                >
                  &amp;
                </span>
              ))}
            </span>
            <br />
            WEBSITE
            <br />
            DESIGN
          </h1>
        </div>

        {/* Subtitle: 40px Neue Montreal Light */}
        <h2 className="mt-7 lg:mt-[36px] font-montreal-light text-[#F2F6FC] text-[22px] sm:text-[32px] lg:text-[40px] leading-[1.05] tracking-[0em] max-w-[870px]">
          For creatives, leaders, artists, and entrepreneurs.
        </h2>

        {/* Description: 17px Inter Tight Light */}
        <p className="mt-4 lg:mt-[22px] font-light text-[#F2F6FC] text-[15px] lg:text-[17px] leading-[1.65] tracking-[0.015em] max-w-[941px]">
          A fast, focused ShowIt website design experience that translates your
          taste, brand direction, and next-era vision into a complete digital
          home,&nbsp;<em className="italic">without</em> the months-long timeline
          or identity crisis that usually come with it.
        </p>

        {/* Sharp Inquire Now button (179x51px) */}
        <div className="mt-8 lg:mt-[34px]">
          <button
            type="button"
            onClick={() => onOpenInquiry('The Website Week ($3,900+)')}
            className="btn-primary min-w-[179px] h-[51px]"
          >
            Inquire Now <span className="font-montreal-thin">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
