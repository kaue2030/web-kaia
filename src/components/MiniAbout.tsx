import { SHOWIT_ASSETS } from '../data/siteData';

interface MiniAboutProps {
  onSwitchToPortfolio?: () => void;
}

export function MiniAbout({ onSwitchToPortfolio }: MiniAboutProps) {
  return (
    <section
      id="mini-about"
      className="relative z-30 bg-[#0F0F0F] overflow-x-clip py-0 lg:min-h-[1040px] flex flex-col lg:flex-row lg:items-center"
    >
      {/* Mobile / Tablet full-width portrait */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:hidden overflow-hidden">
        <img
          src={SHOWIT_ASSETS.miniAboutPortrait}
          alt="Sarah Kleist portrait"
          className="w-full h-full object-cover object-[35%_20%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15,15,15,0) 45%, #0F0F0F 100%)',
          }}
        />
      </div>

      {/* Desktop full-bleed left portrait (spans from left viewport edge past center, matching reference screenshot) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-0 top-0 bottom-0 w-[62%] pointer-events-none overflow-hidden"
      >
        <img
          src={SHOWIT_ASSETS.miniAboutPortrait}
          alt="Sarah Kleist portrait"
          className="w-full h-full object-cover object-[38%_18%]"
        />
        {/* Smooth horizontal fade into #0F0F0F right column */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,15,15,0) 0%, rgba(15,15,15,0.06) 52%, rgba(15,15,15,0.72) 78%, #0F0F0F 98%)',
          }}
        />
        {/* Soft top & bottom fades */}
        <div
          className="absolute inset-x-0 top-0 h-[140px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(15,15,15,0.65) 0%, rgba(15,15,15,0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[280px]"
          style={{
            background:
              'linear-gradient(0deg, #0F0F0F 0%, rgba(15,15,15,0) 100%)',
          }}
        />
      </div>

      {/* Right editorial column positioned cleanly over dark fade */}
      <div className="relative z-10 w-full px-6 sm:px-10 pb-20 -mt-10 lg:mt-0 lg:py-[112px] lg:pl-[55%] xl:pl-[56%] lg:pr-12 xl:pr-20">
        <div className="max-w-[590px] mx-auto lg:mx-0 reveal">
          {/* Headline matching original weight contrast ("THE") */}
          <h2 className="font-montreal-light text-[#F2F6FC] text-[29px] sm:text-[35px] lg:text-[42px] leading-[1.12] tracking-[-0.01em]">
            &ldquo;Wait, so you start with a ShowIt template? Aren&apos;t you{' '}
            <strong className="font-montreal-semibold">THE</strong> custom
            girl?&rdquo;
          </h2>

          {/* Yellow HK Grotesk subhead + inline white Jane Austen script */}
          <div className="mt-6 lg:mt-[26px] flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="font-hk text-[#D2DE63] text-[12px] sm:text-[13px] lg:text-[14px] leading-[1.5] tracking-[0.04em] uppercase">
              Hi, I&apos;m Sarah Kleist, and yes&mdash;for years, I was
            </span>
            <span className="font-jane text-[#F2F6FC] text-[24px] lg:text-[28px] leading-[1.1] whitespace-nowrap">
              the custom girl
            </span>
          </div>

          {/* Exact body copy line for line with clean spacing (zero overlap) */}
          <div className="mt-6 lg:mt-[28px] space-y-5 font-light text-[#F2F6FC]/95 text-[15px] lg:text-[16px] leading-[1.68] tracking-[0.012em]">
            <p>
              (And honestly, that time was invaluable. Because when you design
              from scratch as many times as I have, you learn how to make
              anything look custom, regardless of whether it started that way or
              not.)
            </p>

            <p>
              But I&apos;ll tell you something the big design firms don&apos;t
              want you to know: you probably don&apos;t need a fully custom
              ShowIt website. You just need a really good template paired with a
              designer who has custom-level experience.
            </p>

            <p>
              (And it&apos;s funny&mdash;I had custom builds and template
              customizations mixed together in my portfolio for years. Sometimes
              I wonder if people gave me the reputation of being &ldquo;the
              custom girl&rdquo; because they assumed{' '}
              <strong className="font-montreal-semibold underline underline-offset-4">
                everything
              </strong>{' '}
              they saw{' '}
              <strong className="font-montreal-semibold underline underline-offset-4">
                was
              </strong>{' '}
              custom. Most of the time, it was a template. They just
              couldn&apos;t tell.)
            </p>

            <p>
              It wasn&apos;t until prospective clients started asking out loud on
              discovery calls:{' '}
              <em className="italic">
                &ldquo;Wait, why would I pay for custom if a template
                customization looks just as good and is way faster?&rdquo;
              </em>{' '}
              that I finally thought: &ldquo;Hmm. You&apos;re right.{' '}
              <em className="italic">Why would you?</em>&rdquo;
            </p>

            <p>
              So I rebuilt my entire creative process around it. The Website Week
              lets me work with one client at a time, fully immersed in your
              brand, on a focused timeline that keeps{' '}
              <em className="italic">both</em> of us moving fast. Your site
              launches sooner and you start making your investment back faster,
              instead of waiting three months for a designer to push pixels
              around.
            </p>

            <p>
              <em className="italic">And more!</em> I ALWAYS build custom
              sections where the template falls short. So even starting from a
              template, most of my sites end up being partially custom anyway.
              You get the best of both worlds: the speed and structure of a
              template, with the bespoke details that make it unmistakably yours.
            </p>
          </div>

          {/* Sharp lime button positioned cleanly below the copy */}
          <div className="mt-9 lg:mt-[38px]">
            <a
              href="#/portfolio"
              onClick={(e) => {
                if (onSwitchToPortfolio) {
                  e.preventDefault();
                  onSwitchToPortfolio();
                }
              }}
              className="btn-primary min-w-[201px] h-[51px]"
            >
              Stalk the Portfolio <span className="font-montreal-thin">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
