import { FormEvent, useState } from 'react';
import { SHOWIT_ASSETS } from '../data/siteData';

interface FooterProps {
  onOpenInquiry: (service?: string) => void;
  onSwitchToActor: (sectionId?: string) => void;
  onSwitchToPortfolio?: () => void;
  onNavigateDesigner?: (sectionId?: string) => void;
}

export function Footer({
  onOpenInquiry,
  onSwitchToActor,
  onSwitchToPortfolio,
  onNavigateDesigner,
}: FooterProps) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setFirstName('');
    setEmail('');
  };

  return (
    <footer className="relative z-30 bg-[#0F0F0F] text-[#F2F6FC]">
      {/* Main Footer */}
      <div className="border-t border-[#2E2E2E] pt-12 pb-16 lg:pt-[48px] lg:pb-[64px]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-[4px]">
          {/* Exact full-width Kleist Creative Wordmark PNG */}
          <div className="mb-14 lg:mb-[64px]">
            <img
              src={SHOWIT_ASSETS.logoDesktop}
              alt="Kleist Creative"
              className="hidden md:block w-full max-w-[1193px] h-auto object-contain"
            />
            <img
              src={SHOWIT_ASSETS.logoMobile}
              alt="Kleist Creative"
              className="block md:hidden w-full max-w-[300px] mx-auto h-auto object-contain"
            />
          </div>

          {/* Exact 4-column desktop row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 px-2 lg:px-[24px]">
            {/* Col 1: DESIGNER */}
            <div className="lg:col-span-2">
              <p className="font-hk text-[13px] tracking-[0.06em] uppercase text-[#F2F6FC]/55 mb-5">
                Designer
              </p>
              <ul className="space-y-2.5 font-light text-[14px] leading-[1.6]">
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      if (onNavigateDesigner) {
                        e.preventDefault();
                        onNavigateDesigner('about');
                      }
                    }}
                    className="hover:text-[#D2DE63] transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#website-week"
                    onClick={(e) => {
                      if (onNavigateDesigner) {
                        e.preventDefault();
                        onNavigateDesigner('website-week');
                      }
                    }}
                    className="hover:text-[#D2DE63] transition-colors"
                  >
                    Brand &amp; Web Design
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Flodesk Design')}
                    className="hover:text-[#D2DE63] transition-colors cursor-pointer"
                  >
                    Flodesk Design
                  </button>
                </li>
                <li>
                  <a
                    href="#/portfolio"
                    onClick={(e) => {
                      if (onSwitchToPortfolio) {
                        e.preventDefault();
                        onSwitchToPortfolio();
                      }
                    }}
                    className="hover:text-[#D2DE63] transition-colors"
                  >
                    Portfolio
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Template Shop Inquiry')}
                    className="hover:text-[#D2DE63] transition-colors cursor-pointer"
                  >
                    Shop
                  </button>
                </li>
                <li>
                  <a
                    href="#more-ways"
                    onClick={(e) => {
                      if (onNavigateDesigner) {
                        e.preventDefault();
                        onNavigateDesigner('more-ways');
                      }
                    }}
                    className="hover:text-[#D2DE63] transition-colors"
                  >
                    Mentorship
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('The Website Week ($3,900+)')}
                    className="font-montreal-semibold text-[#D8E274] hover:opacity-80 transition-opacity cursor-pointer"
                  >
                    Inquire
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 2: PERFORMER + FOLLOW */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-8">
              <div>
                <p className="font-hk text-[13px] tracking-[0.06em] uppercase text-[#F2F6FC]/55 mb-5">
                  Performer
                </p>
                <ul className="space-y-2.5 font-light text-[14px] leading-[1.6]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onSwitchToActor()}
                      className="hover:text-[#D2DE63] transition-colors cursor-pointer"
                    >
                      Actor Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onSwitchToActor('actor-media')}
                      className="hover:text-[#D2DE63] transition-colors cursor-pointer"
                    >
                      Media
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onSwitchToActor('actor-contact')}
                      className="hover:text-[#D2DE63] transition-colors cursor-pointer"
                    >
                      Actor Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-hk text-[13px] tracking-[0.06em] uppercase text-[#F2F6FC]/55 mb-4">
                  Follow
                </p>
                <div className="flex items-center gap-4">
                  {/* Instagram SVG (exact from Showit HTML) */}
                  <a
                    href="https://instagram.com/sarahkleist"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors"
                  >
                    <svg viewBox="0 0 512 512" className="w-[18px] h-[18px] fill-current">
                      <path d="M338,54.63H174c-62.72,0-114,51.32-114,114V343.33c0,62.72,51.32,114,114,114H338c62.72,0,114-51.32,114-114V168.67C452,105.94,400.68,54.63,338,54.63Zm83.91,288.71A84.24,84.24,0,0,1,338,427.24H174a84.24,84.24,0,0,1-83.91-83.91V168.67A84.24,84.24,0,0,1,174,84.76H338a84.24,84.24,0,0,1,83.91,83.91Z" />
                      <path d="M255.77,148.18A107.94,107.94,0,1,0,363.71,256.13,107.94,107.94,0,0,0,255.77,148.18Zm-.52,178.71a70.68,70.68,0,1,1,70.68-70.68A70.68,70.68,0,0,1,255.25,326.9Z" />
                      <circle cx="365.44" cy="146.5" r="25.56" />
                    </svg>
                  </a>

                  {/* TikTok SVG (exact from Showit HTML) */}
                  <a
                    href="https://tiktok.com/@sarahkleist"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors"
                  >
                    <svg viewBox="0 0 512 512" className="w-[18px] h-[18px] fill-current">
                      <path d="M433.29,150.28c-13.21-1.22-34.28-5.4-52.61-20.21a164.93,164.93,0,0,1-27.47-32.68l-.64-1-.62-1-.14-.21c-.69-1.12-1.35-2.23-2-3.32-2.62-4.5-4.75-8.68-5.29-9.73-1.91-3.82-3.48-7.31-4.76-10.37-.34-.93-.67-1.89-1-2.92A54.43,54.43,0,0,1,336.56,53l-70.32.4.84,277.68c0,14.9-12.19,40-34.61,50.87-16.22,7.88-38.32,7.19-50.67.72l-.09-.05-.06,0,0,0a74,74,0,0,1-8.89-5.62,62.36,62.36,0,0,1-9.41-8.8c-3.5-4-10.71-12.57-13.11-25.7-1.89-10.33.28-18.48,1.34-23.35.85-3.87,5.85-24.89,26.59-37.94,21.7-13.65,43.91-8.06,47.54-7.08.28-17.86,1.05-64.79,1.15-70.41-10.74-1.81-46-6.37-82.41,14-39.25,21.89-53.34,57.85-57.12,68a131,131,0,0,0-8.2,49.21,122.67,122.67,0,0,0,37.24,86.72,148.78,148.78,0,0,0,21,16.79q2.58,2,5.41,3.72a69.53,69.53,0,0,0,14.59,6.79c5.4,2.32,62.76,25.78,118.78-8.39,56.58-34.5,61.55-97.13,61.9-102.79V189.44A150.19,150.19,0,0,0,434.54,220C434.43,213.39,433.64,166.92,433.29,150.28Z" />
                    </svg>
                  </a>

                  {/* Pinterest SVG (exact from Showit HTML) */}
                  <a
                    href="https://pinterest.com/sarahkleist"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Pinterest"
                    className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors"
                  >
                    <svg viewBox="0 0 512 512" className="w-[18px] h-[18px] fill-current">
                      <path d="M256 32C132.3 32 32 132.3 32 256c0 91.7 55.2 170.5 134.1 205.2-.6-15.6-.1-34.4 3.9-51.4 4.3-18.2 28.8-122.1 28.8-122.1s-7.2-14.3-7.2-35.4c0-33.2 19.2-58 43.2-58 20.4 0 30.2 15.3 30.2 33.6 0 20.5-13.1 51.1-19.8 79.5-5.6 23.8 11.9 43.1 35.4 43.1 42.4 0 71-54.5 71-119.1 0-49.1-33.1-85.8-93.2-85.8-67.9 0-110.3 50.7-110.3 107.3 0 19.5 5.8 33.3 14.8 43.9 4.1 4.9 4.7 6.9 3.2 12.5-1.1 4.1-3.5 14-4.6 18-1.5 5.7-6.1 7.7-11.2 5.6-31.3-12.8-45.9-47-45.9-85.6 0-63.6 53.7-139.9 160.1-139.9 85.5 0 141.8 61.9 141.8 128.3 0 87.9-48.9 153.5-120.9 153.5-24.2 0-46.9-13.1-54.7-27.9 0 0-13 51.6-15.8 61.6-4.7 17.3-14 34.5-22.5 48 20.1 5.9 41.4 9.2 63.5 9.2 123.7 0 224-100.3 224-224C480 132.3 379.7 32 256 32z" />
                    </svg>
                  </a>

                  {/* Threads SVG (exact from Showit HTML) */}
                  <a
                    href="https://threads.net/@sarahkleist"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Threads"
                    className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors"
                  >
                    <svg viewBox="0 0 512 512" className="w-[18px] h-[18px] fill-current">
                      <path d="M353.58,242.13c-1.76-.84-3.53-1.65-5.32-2.42-3.13-57.69-34.65-90.72-87.58-91.05-30.54-.2-57.88,12.25-74.91,38.1l29.11,19.97c12.11-18.37,31.11-22.28,45.1-22.28.16,0,.32,0,.48,0,17.43.11,30.58,5.18,39.09,15.06,6.19,7.19,10.34,17.14,12.39,29.68-15.45-2.63-32.16-3.43-50.03-2.41-50.32,2.9-82.68,32.25-80.5,73.03,1.1,20.69,11.41,38.48,29.02,50.11,14.89,9.83,34.06,14.63,53.99,13.55,26.32-1.44,46.96-11.48,61.37-29.85,10.94-13.94,17.86-32.01,20.91-54.78,12.54,7.57,21.84,17.53,26.97,29.5,8.73,20.36,9.24,53.81-18.05,81.07-23.91,23.89-52.66,34.22-96.1,34.54-48.19-.36-84.63-15.81-108.33-45.93-22.19-28.21-33.66-68.95-34.08-121.09.43-52.14,11.89-92.89,34.08-121.09,23.69-30.12,60.14-45.58,108.33-45.93,48.54.36,85.62,15.89,110.22,46.16,12.06,14.84,21.16,33.51,27.15,55.27l34.11-9.1c-7.27-26.79-18.7-49.87-34.27-69.02-31.54-38.8-77.67-58.69-137.1-59.1h-.24c-59.31.41-104.92,20.37-135.57,59.32-27.27,34.66-41.33,82.89-41.8,143.35v.14s0,.14,0,.14c.47,60.46,14.54,108.69,41.8,143.35,30.64,38.95,76.25,58.91,135.57,59.32h.24c52.73-.37,89.9-14.17,120.52-44.77,40.06-40.02,38.86-90.19,25.65-120.99-9.47-22.09-27.53-40.02-52.23-51.87h0ZM262.53,327.74c-22.06,1.24-44.97-8.66-46.1-29.86-.84-15.72,11.19-33.27,47.45-35.36,4.15-.24,8.23-.36,12.23-.36,13.17,0,25.5,1.28,36.7,3.73-4.18,52.19-28.69,60.66-50.28,61.85h0Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Col 3: ACT BREAK newsletter form (Flodesk style) */}
            <div className="lg:col-span-4">
              <p className="font-dominique-semi uppercase text-[#D8E274] text-[31px] leading-[1] tracking-[0.01em]">
                Act Break
              </p>
              <p className="mt-3 font-light text-[14px] leading-[1.6] text-[#F2F6FC]/85 max-w-[300px]">
                Act Break is my weekly love letter to creative, multi-passionate
                people with a lot going on and not a lot of time. Join 2,500+
                readers every Tuesday for thoughts on marketing, design,
                entrepreneurship, the arts, creativity, mindset, and more.
              </p>

              {submitted ? (
                <p className="mt-6 font-montreal-medium text-[14px] text-[#D8E274]">
                  Done! Talk next Tuesday!
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4 max-w-[300px]">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full bg-transparent border-b border-[#4A4A4A] focus:border-[#D8E274] py-2 text-[14px] text-[#F2F6FC] placeholder:text-[#F2F6FC]/45 outline-none transition-colors"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full bg-transparent border-b border-[#4A4A4A] focus:border-[#D8E274] py-2 text-[14px] text-[#F2F6FC] placeholder:text-[#F2F6FC]/45 outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 bg-[#D8E274] text-[#0B0B0B] hover:bg-[#D8E274]/85 font-montreal-medium text-[13px] px-6 py-2.5 transition-colors cursor-pointer"
                  >
                    Sign Me Up <span className="font-montreal-thin">→</span>
                  </button>
                </form>
              )}
            </div>

            {/* Col 4: INFO */}
            <div className="lg:col-span-3 lg:text-right flex flex-col justify-between gap-6">
              <div>
                <p className="font-hk text-[13px] tracking-[0.06em] uppercase text-[#F2F6FC]/55 mb-5">
                  Info
                </p>
                <p className="font-light text-[14px] leading-[1.6] text-[#F2F6FC]/90">
                  Based in NYC &amp; serving clients worldwide.
                </p>
                <a
                  href="mailto:sarah@sarahkleist.com"
                  className="mt-4 inline-block font-montreal-regular text-[14px] text-[#D8E274] hover:opacity-80 transition-opacity"
                >
                  sarah@sarahkleist.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exact 3-column Social Footer (213px desktop height with live GIFs & looping MP4) */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#383838]">
        {/* TikTok */}
        <a
          href="https://tiktok.com/@sarahkleist"
          target="_blank"
          rel="noopener noreferrer"
          className="social-footer-tile-tiktok relative h-[180px] lg:h-[213px] overflow-hidden flex items-center justify-between px-8 lg:px-10 bg-[#0B0B0B] border-b md:border-b-0 md:border-r border-[#383838]"
        >
          <img
            src={SHOWIT_ASSETS.socialTikTok}
            alt=""
            aria-hidden="true"
            className="social-tile-bg absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#0F0F0F]/45 pointer-events-none"
          />
          <span className="relative z-10 font-montreal-semibold text-[40px] lg:text-[53px] leading-none tracking-[-0.02em] text-[#F2F6FC]">
            TikTok
          </span>
          <span className="relative z-10 font-montreal-thin text-[48px] lg:text-[66px] leading-none text-[#F2F6FC]">
            →
          </span>
        </a>

        {/* Threads */}
        <a
          href="https://threads.net/@sarahkleist"
          target="_blank"
          rel="noopener noreferrer"
          className="social-footer-tile-threads relative h-[180px] lg:h-[213px] overflow-hidden flex items-center justify-between px-8 lg:px-10 bg-[#0B0B0B] border-b md:border-b-0 md:border-r border-[#383838]"
        >
          <img
            src={SHOWIT_ASSETS.socialThreads}
            alt=""
            aria-hidden="true"
            className="social-tile-bg absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#0F0F0F]/45 pointer-events-none"
          />
          <span className="relative z-10 font-montreal-semibold text-[40px] lg:text-[53px] leading-none tracking-[-0.02em] text-[#F2F6FC]">
            Threads
          </span>
          <span className="relative z-10 font-montreal-thin text-[48px] lg:text-[66px] leading-none text-[#F2F6FC]">
            →
          </span>
        </a>

        {/* Insta */}
        <a
          href="https://instagram.com/sarahkleist"
          target="_blank"
          rel="noopener noreferrer"
          className="social-footer-tile-insta relative h-[180px] lg:h-[213px] overflow-hidden flex items-center justify-between px-8 lg:px-10 bg-[#0B0B0B]"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="social-tile-bg absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src={SHOWIT_ASSETS.socialInstaVideo} type="video/mp4" />
          </video>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#0F0F0F]/45 pointer-events-none"
          />
          <span className="relative z-10 font-montreal-semibold text-[40px] lg:text-[53px] leading-none tracking-[-0.02em] text-[#F2F6FC]">
            Insta
          </span>
          <span className="relative z-10 font-montreal-thin text-[48px] lg:text-[66px] leading-none text-[#F2F6FC]">
            →
          </span>
        </a>
      </div>

      {/* Exact 55px Subfooter credit bar (8px Inter 300) */}
      <div className="min-h-[55px] flex items-center justify-center px-5 py-4 bg-[#0F0F0F]">
        <p className="font-inter font-light text-[8px] leading-[1.5] tracking-[0em] text-white text-center">
          © Kleist Creative LLC, 2027. |{' '}
          <a
            href="https://sarahkleist.com/legal"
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
          &amp;{' '}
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
  );
}
