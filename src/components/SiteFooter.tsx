import { BRAND_ASSETS, NAV_ITEMS, type PageId } from '../data/ajeebPixelsData';
import { SafeImage } from './SafeImage';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="mt-auto border-t-[3px] border-[#55E8FF]/28 bg-[#100B2B] pt-[54px] pb-8 text-[#E9DDFF]">
      <div className="mx-auto w-full max-w-[1180px] px-6">
        <div className="grid grid-cols-1 gap-9 border-b border-[#E9DDFF]/16 pb-8 min-[881px]:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex cursor-pointer items-center gap-3 font-[var(--font-display)] text-[1.45rem] font-bold text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55E8FF]"
            >
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="AjeebPixels Mascot"
                className="h-12 w-12 rounded-full border-[2.5px] border-[#55E8FF] object-cover shadow-[0_0_16px_rgba(85,232,255,0.45)]"
              />
              <span className="inline-flex items-center gap-[1px]">
                Ajeeb<span className="text-[#55E8FF]">Pixels</span>
                <span className="text-[#F04CCB]">✦</span>
              </span>
            </button>
            <p className="mt-3 max-w-[340px] text-[0.96rem] text-[#E9DDFF]">
              WEIRD. WONDERFUL. PIXEL-PERFECT. Little Stories. Big Smiles.
              Endless Imagination.
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 text-[1.12rem] font-semibold text-[#55E8FF]">
              Explore Pages
            </h4>
            <ul className="grid list-none gap-2.5 p-0 m-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="inline-flex cursor-pointer items-center gap-2 font-semibold text-white transition-all duration-300 hover:translate-x-1 hover:text-[#F04CCB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-[1.12rem] font-semibold text-[#55E8FF]">
              Connect
            </h4>
            <ul className="grid list-none gap-2.5 p-0 m-0">
              <li>
                <a
                  href={BRAND_ASSETS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition-all duration-300 hover:translate-x-1 hover:text-[#F04CCB]"
                >
                  ✦ Instagram (@ajeebpixels)
                </a>
              </li>
              <li>
                <a
                  href={BRAND_ASSETS.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition-all duration-300 hover:translate-x-1 hover:text-[#F04CCB]"
                >
                  ▶ YouTube Channel
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_ASSETS.email}`}
                  className="inline-flex items-center gap-2 font-semibold text-white transition-all duration-300 hover:translate-x-1 hover:text-[#F04CCB] break-all"
                >
                  ✉ {BRAND_ASSETS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[0.92rem] text-[#E9DDFF]">
          <span>© 2026 AjeebPixels. All rights reserved.</span>
          <span>✦ Built with colourful pixels &amp; childhood magic</span>
        </div>
      </div>
    </footer>
  );
}
