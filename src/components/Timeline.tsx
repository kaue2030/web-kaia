import { ReactNode } from 'react';
import { SHOWIT_ASSETS } from '../data/siteData';

interface TimelineProps {
  onOpenInquiry: (service?: string) => void;
}

interface FormattedTimelineStep {
  timing: string;
  title: string;
  content: ReactNode;
  isFinale?: boolean;
}

const FORMATTED_STEPS: FormattedTimelineStep[] = [
  {
    timing: 'before we begin',
    title: 'Gather Your Content',
    content: (
      <>
        After you book, I&apos;ll set you up with a custom project dashboard in
        Notion&mdash;a beautiful, organized home for all your photos, copy,
        links, and assets.{' '}
        <em className="italic">
          (If you&apos;re the kind of person who gets a little thrill from a
          well-designed workspace, you&apos;re going to love this part.)
        </em>{' '}
        I&apos;ll also send you a curated list of my favorite ShowIt website
        template shops to help you pick your starting point.
      </>
    ),
  },
  {
    timing: 'monday',
    title: 'The Kickoff Call',
    content: (
      <>
        We get on a Zoom and you tell me everything about your business, your
        story, your audience, your taste, your goals, the version of your
        business you&apos;re growing into, all of it. I ask a lot of questions,
        you talk, and by the end I have <em className="italic">everything</em> I
        need to make smart creative decisions for the rest of the week.
      </>
    ),
  },
  {
    timing: 'tuesday',
    title: 'Homepage Design',
    content: (
      <>
        I always start with the homepage because it&apos;s where we establish
        everything, from layout, to imagery, page structure, navigation,
        hierarchy, and the whole creative direction. At the end of the day, I
        send you a video and you send me your thoughts by morning.{' '}
        <em className="italic">
          (And this becomes our rhythm for the rest of the week!)
        </em>
      </>
    ),
  },
  {
    timing: 'wednesday & thursday',
    title: 'Core Pages',
    content: (
      <>
        As the week progresses, I work through your core pages (services,
        contact, blog, portfolio, or whatever else we&apos;ve scoped)
        customizing layouts, building sections from scratch where needed, and
        weaving in your copy (or adding copy prompts if you plan to write your
        copy afterwards).
      </>
    ),
  },
  {
    timing: 'friday',
    title: 'About Page & Final Touches',
    content: (
      <>
        I always save the About page for last because it&apos;s the page
        you&apos;re most likely to have a crisis about, and it&apos;s helpful to
        see how the rest of the site takes shape first. By end of day Friday,
        your entire site is designed and you can take the weekend to marinate on
        any final revisions before&hellip;
      </>
    ),
  },
  {
    timing: 'the following week',
    title: 'Final Edits & Launch Prep',
    content: (
      <>
        You send over any last revision requests and finalize your copy while I
        hook up your contact forms, embed your email opt-ins, set up your SEO,
        and make sure every button and link actually goes to the right places.
      </>
    ),
  },
  {
    timing: 'launch time!',
    title: 'Take Your Bow!',
    content: (
      <>
        Curtain up, you&apos;re live bb! You finally have a digital home that
        matches the level you&apos;ve been operating at all along. One that
        backs you up when you raise your rates or pitch yourself for bigger
        things.{' '}
        <em className="italic">
          (And you can start sending people there and making your investment
          back immediately!)
        </em>
      </>
    ),
    isFinale: true,
  },
];

function LimeStar({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#D2DE63"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 1.5l3.09 6.62 7.26.95-5.31 5.06 1.33 7.2L12 17.85l-6.37 3.48 1.33-7.2L1.65 9.07l7.26-.95L12 1.5z" />
    </svg>
  );
}

export function Timeline({ onOpenInquiry }: TimelineProps) {
  return (
    <section
      id="process"
      className="relative z-10 bg-[#0F0F0F] overflow-x-clip"
    >
      {/* Full-bleed sticky background portrait strictly clipped with overflow-clip so sticky still tracks viewport */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-clip pointer-events-none"
      >
        <div className="sticky top-0 h-screen w-full">
          <img
            src={SHOWIT_ASSETS.timelineBg}
            alt=""
            className="w-full h-full object-cover object-center opacity-[0.42]"
          />
          {/* Left-to-right gradient matching original Showit overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(15,15,15,0.52) 0%, rgba(15,15,15,0.18) 38%, rgba(15,15,15,0.68) 74%, rgba(15,15,15,0.94) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #0F0F0F 0%, rgba(15,15,15,0.08) 14%, rgba(15,15,15,0.12) 84%, #0F0F0F 100%)',
            }}
          />
        </div>
      </div>

      {/* Foreground 2-column content grid */}
      <div className="relative z-10 mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 pt-20 pb-24 lg:pt-[140px] lg:pb-[160px]">
        {/* Left Sticky Column: massive condensed Dominique Bold with trailing period */}
        <div className="lg:col-span-6 px-6 lg:pl-[28px] lg:pr-8 pb-12 lg:pb-0">
          <div className="lg:sticky lg:top-[156px]">
            <h2 className="font-dominique uppercase text-[#F2F6FC] text-[68px] sm:text-[98px] lg:text-[138px] leading-[0.82] tracking-[0em] text-center lg:text-left">
              HERE&apos;S HOW
              <br />
              IT ALL
              <br />
              GOES DOWN.
            </h2>
          </div>
        </div>

        {/* Right Scrolling Timeline Column */}
        <div className="lg:col-span-6 px-6 sm:px-10 lg:pl-[24px] lg:pr-[48px]">
          <div className="relative">
            {/* Continuous razor-thin 1px #D2DE63 vertical line */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] top-[12px] bottom-[8px] w-[1px] bg-[#D2DE63]/90"
            />

            <div className="space-y-16 lg:space-y-[82px]">
              {FORMATTED_STEPS.map((step) => (
                <div key={step.title} className="relative pl-[50px] reveal">
                  {/* Crisp 5-point lime star directly centered on the 1px line */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[2px] w-[23px] h-[23px] flex items-center justify-center"
                  >
                    <LimeStar size={step.isFinale ? 21 : 17} />
                  </span>

                  <p className="font-hk text-[#D2DE63] text-[12px] lg:text-[13px] leading-[1.5] tracking-[0.06em] uppercase">
                    {step.timing}
                  </p>
                  <h3 className="mt-2 font-montreal-light text-[#F2F6FC] text-[28px] lg:text-[34px] leading-[1.16] tracking-[-0.005em]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-[460px] font-light text-[#F2F6FC]/92 text-[15px] lg:text-[16px] leading-[1.66] tracking-[0.012em]">
                    {step.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Single Let's Get Started button at bottom */}
            <div className="relative z-10 mt-16 lg:mt-[76px] pl-[50px]">
              <button
                type="button"
                onClick={() => onOpenInquiry('The Website Week ($3,900+)')}
                className="btn-primary min-w-[205px] h-[51px]"
              >
                Let&apos;s Get Started <span className="font-montreal-thin">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
