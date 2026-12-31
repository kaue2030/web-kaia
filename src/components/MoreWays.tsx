import { ADDITIONAL_OFFERINGS, SHOWIT_ASSETS } from '../data/siteData';

interface MoreWaysProps {
  onOpenInquiry: (service?: string) => void;
}

interface ColumnConfig {
  overlayBg?: string;
  overlayImage?: string;
  mediaType: 'gif' | 'video';
  mediaSrc: string;
  mediaOpacityClass: string;
}

const COLUMN_MEDIA: ColumnConfig[] = [
  {
    overlayBg: '#193D48',
    mediaType: 'gif',
    mediaSrc: SHOWIT_ASSETS.col1Gif,
    mediaOpacityClass: 'opacity-100',
  },
  {
    overlayBg: '#016854',
    mediaType: 'video',
    mediaSrc: SHOWIT_ASSETS.brollCol2,
    mediaOpacityClass: 'opacity-[0.55]',
  },
  {
    overlayImage: SHOWIT_ASSETS.col3Photo,
    mediaType: 'video',
    mediaSrc: SHOWIT_ASSETS.brollMain,
    mediaOpacityClass: 'opacity-[0.35]',
  },
  {
    overlayBg: '#0E2521',
    mediaType: 'video',
    mediaSrc: SHOWIT_ASSETS.brollCol4,
    mediaOpacityClass: 'opacity-[0.55]',
  },
];

export function MoreWays({ onOpenInquiry }: MoreWaysProps) {
  return (
    <section
      id="more-ways"
      className="relative lg:sticky lg:top-0 z-20 bg-[#0F0F0F] lg:min-h-screen flex flex-col overflow-hidden"
    >
      {/* Exact 96px top header bar with 1px #383838 border */}
      <div className="shrink-0 h-[84px] lg:h-[96px] flex items-center justify-center border-t border-b border-[#383838] px-5 bg-[#0F0F0F]">
        <p className="font-hk text-[#D2DE63] text-[13px] lg:text-[15px] tracking-[0.06em] uppercase text-center">
          Additional Ways To Work With Me
        </p>
      </div>

      {/* Exact 4 equal full-height vertical columns filling remaining viewport */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[#383838] w-full">
        {ADDITIONAL_OFFERINGS.map((offer, idx) => {
          const media = COLUMN_MEDIA[idx];
          return (
            <button
              key={offer.title}
              type="button"
              onClick={() => onOpenInquiry(offer.serviceKey)}
              className={`more-ways-card group relative min-w-0 min-h-[440px] lg:min-h-[600px] w-full text-left overflow-hidden flex flex-col justify-end p-7 lg:p-7 xl:p-[34px] bg-[#0B0B0B] cursor-pointer ${
                idx < ADDITIONAL_OFFERINGS.length - 1
                  ? 'border-b md:border-b lg:border-b-0 lg:border-r border-[#383838]/80'
                  : ''
              }`}
            >
              {/* Live Video / GIF layer revealed on hover */}
              {media.mediaType === 'video' ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className={`more-ways-media absolute inset-0 w-full h-full object-cover pointer-events-none ${media.mediaOpacityClass}`}
                >
                  <source src={media.mediaSrc} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={media.mediaSrc}
                  alt=""
                  aria-hidden="true"
                  className={`more-ways-media absolute inset-0 w-full h-full object-cover pointer-events-none ${media.mediaOpacityClass}`}
                />
              )}

              {/* Solid / photo overlay that fades to opacity 0 on hover (exact Showit effect) */}
              {media.overlayImage ? (
                <img
                  src={media.overlayImage}
                  alt=""
                  aria-hidden="true"
                  className="more-ways-overlay absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="more-ways-overlay absolute inset-0 pointer-events-none"
                  style={{ backgroundColor: media.overlayBg }}
                />
              )}

              {/* Subtle bottom scrim so text always stays ultra crisp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(15,15,15,0) 0%, rgba(15,15,15,0.58) 55%, rgba(15,15,15,0.86) 100%)',
                }}
              />

              {/* Bottom-aligned offering copy */}
              <div className="relative z-10 flex flex-col">
                <h3 className="font-montreal-light text-[#F2F6FC] text-[28px] lg:text-[31px] leading-[1.08] tracking-[0em]">
                  {offer.title}
                </h3>
                <p className="mt-2 font-hk text-[#D2DE63] text-[12px] tracking-[0.05em] uppercase">
                  {offer.price}
                </p>
                <p className="mt-4 font-light text-[#F2F6FC]/90 text-[14px] leading-[1.6] tracking-[0.01em]">
                  {offer.description}
                </p>

                <div className="mt-7">
                  <span className="inline-flex items-center gap-2 font-montreal-medium text-[14px] text-[#F2F6FC] group-hover:text-[#D2DE63] transition-colors">
                    Inquire <span className="font-montreal-thin">→</span>
                  </span>
                  <div className="mt-[6px] h-[1px] w-[79px] bg-[#D2DE63]" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
