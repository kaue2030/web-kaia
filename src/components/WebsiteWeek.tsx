import { INCLUDED_ITEMS, SHOWIT_ASSETS } from '../data/siteData';

export function WebsiteWeek() {
  return (
    <div id="website-week" className="relative z-20 bg-[#0F0F0F]">
      {/* Sticky full-viewport opener matching exact Showit website-week block */}
      <div className="sticky top-0 z-0 min-h-screen w-full flex items-center justify-center bg-[#0F0F0F] overflow-hidden">
        {/* Exact background texture photo (opacity 0.6) */}
        <img
          src={SHOWIT_ASSETS.websiteWeekBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.6] pointer-events-none"
        />

        {/* Top-down #0F0F0F gradient scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(15,15,15,1) 0%, rgba(15,15,15,0.22) 38%, rgba(15,15,15,0.55) 100%)',
          }}
        />

        {/* Centered 1200px stage with exact 4 floating client text bubble PNGs */}
        <div className="relative z-10 w-full max-w-[1200px] min-h-[720px] mx-auto px-5 py-24 flex flex-col items-center justify-center text-center">
          {/* Bubble: "OH SHIT" (top right) */}
          <img
            src={SHOWIT_ASSETS.bubbleOhShit}
            alt="Client text reaction: OH SHIT"
            className="hidden md:block absolute client-bubble-shadow pointer-events-none w-[170px] lg:w-[216px] h-auto"
            style={{ top: '10%', right: '-4%', transform: 'rotate(-7deg)' }}
          />
          {/* Bubble: "literally have no feedback..." (top left) */}
          <img
            src={SHOWIT_ASSETS.bubbleNoFeedback}
            alt="Client text reaction: literally have no feedback"
            className="hidden md:block absolute client-bubble-shadow pointer-events-none w-[210px] lg:w-[278px] h-auto"
            style={{ top: '24%', left: '8%', transform: 'rotate(-7deg)' }}
          />
          {/* Bubble: "IT'S SO COOL..." (mid right) */}
          <img
            src={SHOWIT_ASSETS.bubbleSoCool}
            alt="Client text reaction: IT'S SO COOL"
            className="hidden md:block absolute client-bubble-shadow pointer-events-none w-[200px] lg:w-[279px] h-auto"
            style={{ top: '49%', right: '6%', transform: 'rotate(4deg)' }}
          />
          {/* Bubble: "I LOVE IT" (bottom left) */}
          <img
            src={SHOWIT_ASSETS.bubbleLoveIt}
            alt="Client text reaction: I LOVE IT"
            className="hidden md:block absolute client-bubble-shadow pointer-events-none w-[125px] lg:w-[162px] h-auto"
            style={{ bottom: '16%', left: '-4%', transform: 'rotate(14deg)' }}
          />

          {/* "the" rotated -10deg in Jane Austen */}
          <p
            className="font-jane text-[#F2F6FC] text-[28px] lg:text-[38px] leading-[1.3] mb-2"
            style={{ transform: 'rotate(-10deg)' }}
          >
            the
          </p>

          {/* Giant WEBSITE WEEK (239px Dominique Bold) */}
          <h2 className="font-dominique uppercase text-[#F2F6FC] text-[92px] sm:text-[156px] lg:text-[239px] leading-[0.75] tracking-[0em] select-none">
            WEBSITE
            <br />
            WEEK
          </h2>

          {/* Starting at $3,900 */}
          <p className="mt-6 lg:mt-[32px] font-montreal-regular text-[#D2DE63] text-[24px] lg:text-[38px] leading-[1.3] tracking-[0em]">
            Starting at $3,900
          </p>

          {/* Exact description paragraph (no button in opener, matching HTML) */}
          <p className="mt-4 lg:mt-[18px] max-w-[489px] font-light text-[#F2F6FC] text-[15px] lg:text-[17px] leading-[1.6] tracking-[0.015em]">
            A fast, focused, and{' '}
            <em className="italic">creatively electrifying</em> week where we
            turn a ShowIt template into a true brand identity that reflects what
            you&apos;re doing and where you&apos;re going
            <em className="italic">.</em>
          </p>

          {/* Compact mobile bubble strip so mobile users still see the authentic reactions */}
          <div className="mt-8 grid grid-cols-2 gap-3 w-full max-w-[320px] md:hidden">
            <img
              src={SHOWIT_ASSETS.bubbleNoFeedback}
              alt="Client reaction"
              className="w-full h-auto client-bubble-shadow"
              style={{ transform: 'rotate(-4deg)' }}
            />
            <img
              src={SHOWIT_ASSETS.bubbleSoCool}
              alt="Client reaction"
              className="w-full h-auto client-bubble-shadow"
              style={{ transform: 'rotate(4deg)' }}
            />
          </div>
        </div>
      </div>

      {/* 4 Sticky Stacking Cards (exact Showit what-s-included-1 through 4) */}
      <div className="relative z-10 pb-20 lg:pb-28">
        {INCLUDED_ITEMS.map((item, idx) => (
          <div
            key={item.number}
            className="sticky top-0 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12"
            style={{ zIndex: 10 + idx }}
          >
            <article
              className="relative w-full max-w-[989px] min-h-[520px] md:h-[624px] overflow-hidden flex flex-col md:flex-row shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
              style={{ backgroundColor: item.bgColor }}
            >
              {/* Mobile top image with bottom blend gradient */}
              <div className="relative w-full h-[200px] sm:h-[240px] md:hidden shrink-0">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: item.imagePosition ?? '50% 35%' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, transparent 20%, ${item.bgColor} 100%)`,
                  }}
                />
              </div>

              {/* Left text content column */}
              <div className="relative z-10 flex flex-col justify-between p-8 sm:p-12 md:pl-[84px] md:pr-6 md:py-[52px] md:w-[58%] flex-1">
                <p className="font-hk text-[13px] md:text-[14px] uppercase tracking-[0.06em] text-[#F2F6FC] opacity-[0.3] md:-ml-[48px] md:-mt-[22px]">
                  {item.label}
                </p>

                <div className="mt-10 md:mt-auto max-w-[446px]">
                  <h3 className="font-montreal-light text-[#F2F6FC] text-[28px] sm:text-[34px] md:text-[39px] leading-[1.08] tracking-[0em]">
                    {item.title}
                  </h3>
                  <p className="mt-5 font-light text-[#F2F6FC]/92 text-[14px] md:text-[16px] leading-[1.68] tracking-[0.015em]">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Desktop right edge photo (407x624) with seamless horizontal gradient blend */}
              <div className="hidden md:block relative w-[407px] h-full shrink-0 ml-auto">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: item.imagePosition ?? '50% 35%' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-[-2px] w-full pointer-events-none"
                  style={{
                    background: `linear-gradient(90deg, ${item.bgColor} 0%, ${item.bgColor}cc 18%, transparent 100%)`,
                  }}
                />
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
