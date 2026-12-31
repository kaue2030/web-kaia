import { SHOWIT_ASSETS } from '../data/siteData';

interface ClosingCtaProps {
  onOpenInquiry: (service?: string) => void;
}

interface ChatCluster {
  id: string;
  messages: string[];
  offsetY: string;
  maxWidth: string;
  tapback?: 'heart' | 'haha';
  compact?: boolean;
}

const CHAT_CLUSTERS: ChatCluster[] = [
  {
    id: 'losing-mind',
    messages: ['omg losing my mind', 'looooooooveeeeeeee'],
    offsetY: 'mt-0',
    maxWidth: 'max-w-[175px]',
    tapback: 'heart',
  },
  {
    id: 'holy-shit',
    messages: [
      'HOLY SHIT, SARAH!!!! 😍😍😍',
      "You nailed it. It's perfect. I love absolutely every detail.",
    ],
    offsetY: 'mt-8',
    maxWidth: 'max-w-[185px]',
  },
  {
    id: 'about-fire',
    messages: ['Thank you ❤️', 'About page is FIRE'],
    offsetY: 'mt-2',
    maxWidth: 'max-w-[160px]',
  },
  {
    id: 'so-beautiful',
    messages: ['It looks so beautiful 🥹'],
    offsetY: 'mt-12',
    maxWidth: 'max-w-[165px]',
    tapback: 'heart',
  },
  {
    id: 'obsessed',
    messages: ["Omg I'm obsessed", 'With your work not with me lol'],
    offsetY: 'mt-3',
    maxWidth: 'max-w-[185px]',
    tapback: 'haha',
  },
  {
    id: 'edgy-nap',
    messages: [
      'Oh my gaaaaahhhhhh!!!! 😍😍😍😍😍😍😍😍😍😍 Dying. And lol at "edgy nap photo." 😂 It\'s everything I hoped it would be! Love your solution to the services section, too. I was worried about how much copy was included in the custom package, so the way you set it up is perfect. 🙌',
    ],
    offsetY: 'mt-0',
    maxWidth: 'max-w-[170px]',
    compact: true,
  },
  {
    id: 'nailing-it',
    messages: ["Omfg dude you're nailing it!!!!!!!", 'I LOVE IT'],
    offsetY: 'mt-10',
    maxWidth: 'max-w-[190px]',
  },
];

function IMessageTail() {
  return (
    <svg
      width="10"
      height="12"
      viewBox="0 0 10 12"
      fill="none"
      aria-hidden="true"
      className="absolute -left-[4px] bottom-0 pointer-events-none"
    >
      <path d="M9.5 0C9.5 5.5 6.5 10.5 0 11.5C3.2 11.8 7 10.8 9.5 8.8V0Z" fill="#ECECEE" />
    </svg>
  );
}

function TapbackBadge({ type }: { type: 'heart' | 'haha' }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute -right-[10px] z-20 flex flex-col items-center justify-center w-[26px] h-[26px] rounded-full bg-[#1C8AFF] text-white shadow-md ring-[2px] ring-[#0F0F0F] ${
        type === 'haha' ? 'top-[12px]' : '-top-[10px]'
      }`}
    >
      {type === 'heart' ? (
        <svg viewBox="0 0 24 24" className="w-[12px] h-[12px] fill-[#FF5D7A]">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ) : (
        <span className="font-inter font-bold text-[7px] leading-[0.88] tracking-[-0.02em] text-white text-center uppercase">
          HA
          <br />
          HA
        </span>
      )}
      <span className="absolute -bottom-[2px] left-[2px] w-[6px] h-[6px] rounded-full bg-[#1C8AFF]" />
    </div>
  );
}

function ChatBubbleGroup({ cluster }: { cluster: ChatCluster }) {
  return (
    <div className={`relative shrink-0 flex flex-col items-start gap-[3px] ${cluster.offsetY}`}>
      {cluster.tapback && (
        <TapbackBadge type={cluster.tapback} />
      )}
      {cluster.messages.map((msg, i) => {
        const isLast = i === cluster.messages.length - 1;
        return (
          <div
            key={i}
            className={`relative bg-[#ECECEE] text-[#111111] font-inter font-normal tracking-[-0.01em] rounded-[13px] shadow-[0_3px_10px_rgba(0,0,0,0.45)] ${
              cluster.maxWidth
            } ${
              cluster.compact
                ? 'px-2.5 py-2 text-[9px] leading-[1.24]'
                : 'px-3 py-[6px] text-[10.5px] leading-[1.28]'
            }`}
          >
            {msg}
            {isLast && <IMessageTail />}
          </div>
        );
      })}
    </div>
  );
}

export function ClosingCta({ onOpenInquiry }: ClosingCtaProps) {
  const marqueeItems = [...CHAT_CLUSTERS, ...CHAT_CLUSTERS];

  return (
    <section
      id="client-texts-scroll"
      className="relative z-30 bg-[#0F0F0F] overflow-hidden min-h-[760px] lg:min-h-[820px] flex flex-col justify-between pt-8 pb-24 lg:pt-[34px] lg:pb-[120px]"
    >
      {/* Background B-roll looping video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.42] pointer-events-none"
      >
        <source src={SHOWIT_ASSETS.brollMain} type="video/mp4" />
      </video>

      {/* Top-down dark gradient scrim matching Showit overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(15,15,15,0.96) 0%, rgba(15,15,15,0.48) 42%, rgba(15,15,15,0.82) 100%)',
        }}
      />

      {/* Exact floating iMessage screenshot bubbles row (borderless, staggered, seamlessly scrolling) */}
      <div className="relative z-10 w-full overflow-hidden pt-4 pb-6">
        <div className="animate-marquee flex items-start gap-10 lg:gap-14 pr-10 lg:pr-14">
          {marqueeItems.map((cluster, idx) => (
            <ChatBubbleGroup key={`${cluster.id}-${idx}`} cluster={cluster} />
          ))}
        </div>
      </div>

      {/* Main Closing Headline (Dominique Bold 183px) */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center mt-14 lg:mt-[64px]">
        <h2 className="font-dominique uppercase text-[#F2F6FC] text-[64px] sm:text-[120px] lg:text-[183px] leading-[0.81] tracking-[0em] select-none">
          SHALL WE TAKE IT
          <br />
          FROM THE TOP?
        </h2>

        <p className="mt-8 lg:mt-[42px] mx-auto max-w-[523px] font-light text-[#F2F6FC] text-[15px] lg:text-[17px] leading-[1.6] tracking-[0.012em]">
          Your people are already out there looking for you. Let&apos;s make
          sure when they find you, they say{' '}
          <em className="italic">&ldquo;thank god!&rdquo;.</em>
        </p>

        <div className="mt-9 lg:mt-[36px]">
          <button
            type="button"
            onClick={() => onOpenInquiry('The Website Week ($3,900+)')}
            className="btn-primary min-w-[159px] h-[51px]"
          >
            Inquire Now <span className="font-montreal-thin">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
