import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';

function renderFaqParagraph(text: string) {
  if (text === 'ShowIt!') {
    return (
      <a
        href="https://showit.com/referral/?referralCode=kleist"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#D2DE63] underline underline-offset-4 hover:opacity-80 transition-opacity"
      >
        ShowIt!
      </a>
    );
  }
  return text;
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative z-30 bg-[#0F0F0F] py-24 lg:py-[130px] px-6"
    >
      <div className="mx-auto max-w-[1000px]">
        <p className="font-hk text-[#F2F6FC] text-[12px] lg:text-[15px] tracking-[0.06em] uppercase mb-10 lg:mb-[54px]">
          Frequently Asked Questions
        </p>

        <div>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={idx > 0 ? 'border-t border-[#2E2E2E]' : ''}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-7 lg:py-[34px] flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-montreal-light text-[#F2F6FC] group-hover:text-[#D2DE63] transition-colors text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.2] tracking-[-0.01em]">
                    {item.question}
                  </span>

                  {/* Exact Showit polygon × icon rotated 45deg (+) when closed */}
                  <span
                    aria-hidden="true"
                    className={`faq-icon-plus shrink-0 w-[31px] h-[27px] lg:w-[46px] lg:h-[44px] flex items-center justify-center text-[#D2DE63] ${
                      isOpen ? 'rotate-0' : 'rotate-45'
                    }`}
                  >
                    <svg
                      viewBox="0 0 512 512"
                      className="w-full h-full fill-current"
                    >
                      <polygon points="405 121.8 390.2 107 256 241.2 121.8 107 107 121.8 241.2 256 107 390.2 121.8 405 256 270.8 390.2 405 405 390.2 270.8 256 405 121.8" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-350 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 pb-8'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-[780px] space-y-4 font-light text-[#F2F6FC]/90 text-[15px] lg:text-[16px] leading-[1.7] tracking-[0.015em]">
                      {item.answer.map((para, pIdx) => (
                        <p key={pIdx}>{renderFaqParagraph(para)}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
