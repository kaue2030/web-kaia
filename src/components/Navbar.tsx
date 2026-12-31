import { useEffect, useState } from 'react';
import { SHOWIT_ASSETS } from '../data/siteData';

interface NavbarProps {
  onOpenInquiry: (service?: string) => void;
  onSwitchToActor: () => void;
  onSwitchToPortfolio?: () => void;
  onNavigateSection?: (sectionId?: string) => void;
  activePage?: 'designer' | 'portfolio';
}

export function Navbar({
  onOpenInquiry,
  onSwitchToActor,
  onSwitchToPortfolio,
  onNavigateSection,
  activePage = 'designer',
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isActorMode, setIsActorMode] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleToggleRole = () => {
    setIsActorMode(true);
    setMenuOpen(false);
    window.setTimeout(() => {
      onSwitchToActor();
      setIsActorMode(false);
    }, 220);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0F0F0F]/92 backdrop-blur-md border-b border-[#2E2E2E]/80'
            : 'bg-transparent'
        }`}
      >
        {/* Desktop Navigation — exact 1200px Showit canvas coordinates */}
        <div className="hidden lg:block relative mx-auto w-[1200px] max-w-full h-[88px]">
          {/* Logo at x:25, y:14 (227x50) */}
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigateSection) {
                e.preventDefault();
                onNavigateSection('top');
              }
            }}
            className="absolute left-[25px] top-[14px] w-[227px] h-[50px] flex items-center hover:opacity-85 transition-opacity"
            aria-label="Kleist Creative Home"
          >
            <img
              src={SHOWIT_ASSETS.logoNav}
              alt="Kleist Creative"
              className="w-full h-full object-contain object-left"
            />
          </a>

          {/* ABOUT at x:285, y:28 */}
          <a
            href="#about"
            onClick={(e) => {
              if (onNavigateSection) {
                e.preventDefault();
                onNavigateSection('about');
              }
            }}
            className="absolute left-[285px] top-[28px] h-[23px] flex items-center font-hk text-[13px] tracking-[0.025em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors whitespace-nowrap"
          >
            About
          </a>

          {/* SERVICES dropdown at x:384, y:28 */}
          <div className="services-dropdown-wrapper absolute left-[384px] top-[28px] h-[23px] flex items-center">
            <a
              href="#website-week"
              onClick={(e) => {
                if (onNavigateSection) {
                  e.preventDefault();
                  onNavigateSection('website-week');
                }
              }}
              className="font-hk text-[13px] tracking-[0.025em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors whitespace-nowrap"
            >
              Services
            </a>
            <div className="services-dropdown-menu">
              <a
                href="#website-week"
                onClick={(e) => {
                  if (onNavigateSection) {
                    e.preventDefault();
                    onNavigateSection('website-week');
                  }
                }}
              >
                ShowIt Website Design
              </a>
              <button
                type="button"
                onClick={() => onOpenInquiry('Flodesk Design')}
              >
                Flodesk Design
              </button>
            </div>
          </div>

          {/* MENTORSHIP at x:495, y:28 */}
          <a
            href="#more-ways"
            onClick={(e) => {
              if (onNavigateSection) {
                e.preventDefault();
                onNavigateSection('more-ways');
              }
            }}
            className="absolute left-[495px] top-[28px] h-[23px] flex items-center font-hk text-[13px] tracking-[0.025em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors whitespace-nowrap"
          >
            Mentorship
          </a>

          {/* SHOP at x:633, y:28 */}
          <button
            type="button"
            onClick={() => onOpenInquiry('Template Shop Inquiry')}
            className="absolute left-[633px] top-[28px] h-[23px] flex items-center font-hk text-[13px] tracking-[0.025em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors whitespace-nowrap cursor-pointer"
          >
            Shop
          </button>

          {/* Cart SVG at x:676, y:26 (21x29) */}
          <button
            type="button"
            onClick={() => onOpenInquiry('Template Shop Inquiry')}
            aria-label="Shop Templates"
            className="absolute left-[676px] top-[25px] w-[21px] h-[29px] flex items-center justify-center text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 512 512"
              className="w-[18px] h-[18px] fill-current"
              aria-hidden="true"
            >
              <path d="M460.45,119.09a12,12,0,0,0-9.47-4.62H139.43L134.19,83a12,12,0,0,0-11.84-10H56a12,12,0,0,0,0,24h56.18l28.23,169.39v0a11.88,11.88,0,0,0,.66,3.88L152,335.78a12,12,0,0,0,11.84,10H399.15a12,12,0,0,0,0-24H174l-7.23-43.39h249a12,12,0,0,0,11.64-9.07l35.25-140A12,12,0,0,0,460.45,119.09Z" />
              <path d="M189.73,373.39a34.81,34.81,0,1,0,34.81,34.8A34.84,34.84,0,0,0,189.73,373.39Z" />
              <path d="M376.34,373.39a34.81,34.81,0,1,0,34.81,34.8A34.85,34.85,0,0,0,376.34,373.39Z" />
            </svg>
          </button>

          {/* PORTFOLIO at x:735, y:28 */}
          <a
            href="#/portfolio"
            onClick={(e) => {
              if (onSwitchToPortfolio) {
                e.preventDefault();
                onSwitchToPortfolio();
              }
            }}
            className={`absolute left-[735px] top-[28px] h-[23px] flex items-center font-hk text-[13px] tracking-[0.025em] uppercase transition-colors whitespace-nowrap ${
              activePage === 'portfolio'
                ? 'text-[#D2DE63]'
                : 'text-[#F2F6FC] hover:text-[#D2DE63]'
            }`}
          >
            Portfolio
          </a>

          {/* CONTACT at x:865, y:28 */}
          <button
            type="button"
            onClick={() => onOpenInquiry('The Website Week ($3,900+)')}
            className="absolute left-[865px] top-[28px] h-[23px] flex items-center font-hk text-[13px] tracking-[0.025em] uppercase text-[#F2F6FC] hover:text-[#D2DE63] transition-colors whitespace-nowrap cursor-pointer"
          >
            Contact
          </button>

          {/* Designer / Actor Toggle at x:981, y:17 (exact 82x44 pill, 34x34 thumb) */}
          <div className="absolute left-[981px] top-[18px] h-[44px] flex items-center gap-[10px]">
            <span
              className={`font-montreal-regular text-[12px] tracking-[0.02em] transition-opacity ${
                !isActorMode ? 'opacity-100 text-[#F2F6FC]' : 'opacity-50 text-[#F2F6FC]'
              }`}
            >
              Designer
            </span>
            <button
              type="button"
              onClick={handleToggleRole}
              aria-label="Toggle between Designer and Actor mode"
              aria-pressed={isActorMode}
              className="role-toggle-track"
            >
              <span
                className={`role-toggle-thumb ${isActorMode ? 'is-actor' : ''}`}
              />
            </button>
            <span
              className={`font-montreal-regular text-[12px] tracking-[0.02em] transition-opacity ${
                isActorMode ? 'opacity-100 text-[#D2DE63]' : 'opacity-50 text-[#F2F6FC]'
              }`}
            >
              Actor
            </span>
          </div>
        </div>

        {/* Mobile Header (exact Showit 2-line hamburger + logo + cart) */}
        <div className="flex lg:hidden items-center justify-between h-[72px] px-5">
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigateSection) {
                e.preventDefault();
                onNavigateSection('top');
              }
            }}
            className="flex items-center"
            aria-label="Kleist Creative Home"
          >
            <img
              src={SHOWIT_ASSETS.logoNav}
              alt="Kleist Creative"
              className="h-[34px] w-auto object-contain"
            />
          </a>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenInquiry('Template Shop Inquiry')}
              aria-label="Shop Templates"
              className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 512 512"
                className="w-[20px] h-[20px] fill-current"
                aria-hidden="true"
              >
                <path d="M460.45,119.09a12,12,0,0,0-9.47-4.62H139.43L134.19,83a12,12,0,0,0-11.84-10H56a12,12,0,0,0,0,24h56.18l28.23,169.39v0a11.88,11.88,0,0,0,.66,3.88L152,335.78a12,12,0,0,0,11.84,10H399.15a12,12,0,0,0,0-24H174l-7.23-43.39h249a12,12,0,0,0,11.64-9.07l35.25-140A12,12,0,0,0,460.45,119.09Z" />
                <path d="M189.73,373.39a34.81,34.81,0,1,0,34.81,34.8A34.84,34.84,0,0,0,189.73,373.39Z" />
                <path d="M376.34,373.39a34.81,34.81,0,1,0,34.81,34.8A34.85,34.85,0,0,0,376.34,373.39Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 512 512" className="w-[28px] h-[28px] fill-current">
                <rect x="60" y="201" width="392" height="14" />
                <rect x="60" y="301" width="392" height="14" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[70] bg-[#0B0B0B] transition-opacity duration-300 lg:hidden flex flex-col justify-between p-8 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <img
            src={SHOWIT_ASSETS.logoNav}
            alt="Kleist Creative"
            className="h-[34px] w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="text-[#F2F6FC] hover:text-[#D2DE63] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 512 512" className="w-[28px] h-[28px] fill-current">
              <polygon points="405 121.8 390.2 107 256 241.2 121.8 107 107 121.8 241.2 256 107 390.2 121.8 405 256 270.8 390.2 405 405 390.2 270.8 256 405 121.8" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-5">
          {[
            { label: 'About', href: '#about', sectionId: 'about' },
            {
              label: 'ShowIt Website Design',
              href: '#website-week',
              sectionId: 'website-week',
            },
            { label: 'How It Works', href: '#process', sectionId: 'process' },
            { label: 'Portfolio', href: '#/portfolio', isPortfolio: true },
            { label: 'FAQ', href: '#faq', sectionId: 'faq' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                setMenuOpen(false);
                if (item.isPortfolio && onSwitchToPortfolio) {
                  e.preventDefault();
                  onSwitchToPortfolio();
                } else if (item.sectionId && onNavigateSection) {
                  e.preventDefault();
                  onNavigateSection(item.sectionId);
                }
              }}
              className={`font-dominique text-[48px] leading-[0.88] uppercase transition-colors ${
                item.isPortfolio && activePage === 'portfolio'
                  ? 'text-[#D2DE63]'
                  : 'text-[#F2F6FC] hover:text-[#D2DE63]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4 border-t border-[#2E2E2E] pt-6">
          <div className="flex items-center gap-3">
            <span className="font-montreal-regular text-[13px] text-[#F2F6FC]">
              Designer
            </span>
            <button
              type="button"
              onClick={handleToggleRole}
              aria-label="Toggle between Designer and Actor mode"
              className="role-toggle-track"
            >
              <span
                className={`role-toggle-thumb ${isActorMode ? 'is-actor' : ''}`}
              />
            </button>
            <span className="font-montreal-regular text-[13px] text-[#F2F6FC]/65">
              Actor
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenInquiry('The Website Week ($3,900+)');
            }}
            className="btn-primary w-full"
          >
            Inquire Now <span className="font-montreal-thin">→</span>
          </button>
        </div>
      </div>
    </>
  );
}
