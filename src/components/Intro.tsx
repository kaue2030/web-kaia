import { SHOWIT_ASSETS } from '../data/siteData';

export function Intro() {
  return (
    <section
      id="about"
      className="relative z-10 bg-[#0F0F0F] pt-24 pb-24 lg:pt-[86px] lg:pb-[86px] lg:min-h-[809px] overflow-x-clip"
    >
      {/* Exact Showit rotated diagonal top wedge overlapping the sticky Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[70px] lg:-top-[87px] -left-[8%] w-[116%] h-[160px] lg:h-[240px] bg-[#0F0F0F]"
        style={{ transform: 'rotate(3deg)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Exact B&W portrait (463x632 desktop, 238x324 mobile) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start reveal">
            <img
              src={SHOWIT_ASSETS.introPortrait}
              alt="Sarah Kleist in a black and white close-up portrait wearing large square sunglasses and a black top, looking off to the side"
              className="w-[238px] h-[324px] sm:w-[360px] sm:h-[490px] lg:w-[463px] lg:h-[632px] object-cover object-[20%_20%]"
            />
          </div>

          {/* Right column matching exact intro_5, intro_4, intro_3, intro_2 order and copy */}
          <div className="lg:col-span-6 lg:pt-[2px] max-w-[511px] mx-auto lg:mx-0 lg:ml-auto text-center lg:text-left reveal">
            {/* intro_5: 39px Neue Montreal Light */}
            <h2 className="font-montreal-light text-[#F2F6FC] text-[29px] sm:text-[34px] lg:text-[39px] leading-[1.1] tracking-[0em]">
              The truth is, your industry is probably saturated.
            </h2>

            {/* intro_4: paragraph */}
            <div className="mt-7 lg:mt-[28px] space-y-5 font-light text-[#F2F6FC] text-[15px] leading-[1.7] tracking-[0.015em]">
              <p>
                And I know that because <em className="italic">every</em>{' '}
                industry is saturated. (<em className="italic">Honestly,</em>{' '}
                you&apos;ve probably clicked through 10 different designer
                websites today in your hunt for the{' '}
                <em className="italic">~perfect designer~</em>.)
              </p>
              <p>
                Luckily, the competition doesn&apos;t{' '}
                <em className="italic">really</em> matter. Because contrary to
                popular belief, your clients <em className="italic">don&apos;t</em>{' '}
                hire you for the photos you take, or the content calendar you
                build, or the haircut you give, or the events you plan,{' '}
                <em className="italic">or, or, or.</em>
              </p>
            </div>

            {/* intro_3: yellow HK Grotesk subheading with underlined "you." */}
            <p className="mt-7 lg:mt-[28px] font-hk text-[#D2DE63] text-[14px] lg:text-[15px] leading-[1.6] tracking-[0.05em] uppercase">
              The real reason your clients hire you is because they want to work
              with <u className="underline underline-offset-4">you.</u>
            </p>

            {/* intro_2: paragraph */}
            <div className="mt-5 lg:mt-[24px] space-y-5 font-light text-[#F2F6FC] text-[15px] leading-[1.7] tracking-[0.015em]">
              <p>
                You&apos;re the kind of person they&apos;re looking for. And the
                way you show up in your <em className="italic">own</em> corner of
                the internet fits right into the vision{' '}
                <em className="italic">they</em> have for the world.
              </p>
              <p>
                Those are the kinds of creatives and entrepreneurs I build brands
                and ShowIt websites for—the ones who want to become so authentic,
                distinct, and irreplaceable{' '}
                <em className="italic">online</em> that all of their competitors
                become irrelevant.
              </p>
              <p className="italic">
                And if that&apos;s you, I&apos;m really glad you found…
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
