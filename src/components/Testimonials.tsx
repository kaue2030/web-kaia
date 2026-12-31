import { useRef, useState } from 'react';
import { TESTIMONIALS } from '../data/siteData';

const BADGE_PALETTES = [
  { bg: '#193D48', fg: '#D2DE63' },
  { bg: '#016854', fg: '#F2F6FC' },
  { bg: '#222222', fg: '#D2DE63' },
  { bg: '#0E2521', fg: '#D8E274' },
];

function getInitials(name: string) {
  return name
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function Testimonials() {
  const [isManual, setIsManual] = useState(false);
  const [offsetIndex, setOffsetIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const CARD_STEP = 470; // 450px card width + 20px gap
  const totalCards = TESTIMONIALS.length;

  const handleSlide = (direction: -1 | 1) => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile && wrapperRef.current) {
      wrapperRef.current.scrollBy({
        left: direction * 315,
        behavior: 'smooth',
      });
      return;
    }

    setIsManual(true);
    setOffsetIndex((prev) => {
      const next = prev + direction;
      if (next < 0) return totalCards - 1;
      if (next >= totalCards) return 0;
      return next;
    });
  };

  // Duplicate list so infinite CSS marquee loops seamlessly
  const duplicated = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="relative z-30 bg-[#0F0F0F] py-20 md:py-28 border-t border-[#2E2E2E] overflow-hidden"
    >
      <div className="horizontal-slider-container">
        <div ref={wrapperRef} className="horizontal-slider-wrapper">
          <div
            className={`horizontal-slider-track ${isManual ? 'paused' : ''}`}
            style={
              isManual
                ? { transform: `translateX(-${offsetIndex * CARD_STEP}px)` }
                : undefined
            }
          >
            {duplicated.map((t, i) => {
              // Reference HTML alternates: #0f2420 (alt), transparent bordered, transparent bordered
              const isAlt = (i % totalCards) % 3 === 0;
              const badge = BADGE_PALETTES[i % BADGE_PALETTES.length];
              return (
                <article
                  key={`${t.author}-${i}`}
                  className={`horizontal-box ${isAlt ? 'alt' : ''}`}
                >
                  {/* 96×96 top-right square monogram block matching exact Showit geometry */}
                  <div
                    className="testimonial-image flex items-center justify-center font-dominique text-[28px] md:text-[34px] tracking-[0.02em] select-none"
                    style={{ backgroundColor: badge.bg, color: badge.fg }}
                    aria-hidden="true"
                  >
                    {getInitials(t.author)}
                  </div>

                  <div className="testimonial-content">
                    <div className="testimonial-stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                    <h3 className="testimonial-headline">
                      &ldquo;{t.highlight}&rdquo;
                    </h3>
                    <p className="testimonial-paragraph">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="testimonial-subhead">
                      {t.author}
                      <span className="client-title">, {t.role}</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Centered thin arrows matching Showit Neue Montreal Thin 30px */}
        <div className="horizontal-nav-arrows">
          <button
            type="button"
            onClick={() => handleSlide(-1)}
            aria-label="Previous testimonials"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => handleSlide(1)}
            aria-label="Next testimonials"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
