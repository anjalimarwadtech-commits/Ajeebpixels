import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, NAV_ITEMS, type PageId } from '../data/ajeebPixelsData';
import { SafeImage } from './SafeImage';

interface SiteHeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
}

export function SiteHeader({ activePage, onNavigate }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-[100] border-b-2 border-[#55E8FF]/22 bg-[#100B2B]/96 shadow-[0_8px_28px_rgba(16,11,43,0.35)]">
      <div className="mx-auto flex min-h-[80px] w-full max-w-[1180px] items-center justify-between gap-4 px-6">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap font-[var(--font-display)] text-[1.45rem] font-bold text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55E8FF]"
        >
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="AjeebPixels Official Logo"
            priority
            className="h-12 w-12 rounded-full border-[2.5px] border-[#55E8FF] object-cover shadow-[0_0_16px_rgba(85,232,255,0.45)]"
          />
          <span className="inline-flex items-center gap-[1px]">
            Ajeeb<span className="text-[#55E8FF]">Pixels</span>
            <span className="text-[#F04CCB]">✦</span>
          </span>
        </button>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-[16px] border-2 border-[#55E8FF]/35 bg-[#6429D9]/30 text-white transition-colors hover:bg-[#6429D9]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF] min-[881px]:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`${
            menuOpen
              ? 'flex flex-col items-stretch'
              : 'hidden min-[881px]:flex min-[881px]:flex-row min-[881px]:items-center'
          } max-[880px]:absolute max-[880px]:top-[80px] max-[880px]:right-4 max-[880px]:left-4 max-[880px]:rounded-[28px] max-[880px]:border-2 max-[880px]:border-[#55E8FF]/25 max-[880px]:bg-[#1a1042] max-[880px]:p-4 max-[880px]:shadow-[0_24px_48px_rgba(16,11,43,0.65)] gap-1.5`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-[15px] py-[9px] font-[var(--font-playful)] text-[0.96rem] font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF] ${
                  isActive
                    ? 'ap-nav-active-gradient text-white'
                    : 'bg-transparent text-[#E9DDFF] hover:-translate-y-0.5 hover:bg-[#6429D9]/45 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleNavClick('youtube')}
            className="ap-btn-pink ml-2 inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-[18px] py-[10px] font-[var(--font-playful)] text-[0.92rem] font-extrabold tracking-[0.03em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF] max-[880px]:mt-1 max-[880px]:ml-0"
          >
            EXPLORE NOW ✦
          </button>
        </nav>
      </div>
    </header>
  );
}
