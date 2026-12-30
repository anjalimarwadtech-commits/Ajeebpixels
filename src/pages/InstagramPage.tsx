import { useState } from 'react';
import {
  BRAND_ASSETS,
  INSTAGRAM_REELS,
  type ReelItem,
} from '../data/ajeebPixelsData';
import { PixelUniverse } from '../components/PixelUniverse';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { PreviewModal } from '../components/PreviewModal';

export function InstagramPage() {
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);

  return (
    <div className="ap-page-enter">
      {/* Subpage Hero */}
      <section className="ap-subhero-gradient relative overflow-hidden py-16 text-center text-white">
        <PixelUniverse />
        <div className="relative z-[2] mx-auto flex w-full max-w-[780px] flex-col items-center gap-4 px-6">
          <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#55E8FF]/55 bg-[#100B2B]/55 px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] text-[#55E8FF] uppercase">
            ✦ Little Reels. BIG Smiles!
          </span>
          <h1 className="text-[clamp(2.2rem,4vw,3.3rem)] font-bold text-white">
            Welcome to Our Instagram World!
          </h1>
          <p className="text-[1.12rem] text-[#E9DDFF]">
            Discover adorable animations, funny Desi moments, cute characters,
            childhood adventures and magical little stories!
          </p>
          <a
            href={BRAND_ASSETS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ap-btn-pink inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02]"
          >
            FOLLOW US FOR MORE MAGICAL MOMENTS!
          </a>
        </div>
      </section>

      {/* Profile Bar + Reels Showcase */}
      <section className="bg-[#F6F1FF] py-[72px] max-[600px]:py-[52px]">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <Reveal>
            <div className="mb-11 flex flex-wrap items-center justify-between gap-6 rounded-[36px] border-2 border-[#E9DDFF] bg-white px-8 py-7 shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)]">
              <div className="flex items-center gap-[18px]">
                <div className="ap-ig-ring shrink-0 rounded-full p-1">
                  <SafeImage
                    src={BRAND_ASSETS.logo}
                    alt="AjeebPixels Instagram Profile Logo"
                    priority
                    className="h-[78px] w-[78px] rounded-full border-[3px] border-white object-cover"
                  />
                </div>
                <div>
                  <div className="font-[var(--font-display)] text-[1.5rem] font-bold text-[#100B2B]">
                    @ajeebpixels
                  </div>
                  <div className="font-bold text-[#4A3D6B]">
                    3D Animations • Funny Desi Moments • Cute Stories &amp;
                    Rhymes
                  </div>
                </div>
              </div>
              <a
                href={BRAND_ASSETS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn-blue inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02]"
              >
                Open @ajeebpixels on Instagram →
              </a>
            </div>
          </Reveal>

          <Reveal className="mx-auto mb-11 flex max-w-[740px] flex-col items-center gap-3 text-center">
            <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] uppercase">
              Reels Showcase
            </span>
            <h2 className="text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold text-[#100B2B]">
              Bite-Sized Magic in Every Frame
            </h2>
            <p className="text-[1.08rem] text-[#4A3D6B]">
              Explore our favourite themes — from funny village comedy and
              school memories to cute animals and family stories.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 min-[601px]:grid-cols-2 min-[1041px]:grid-cols-3">
            {INSTAGRAM_REELS.map((reel, idx) => (
              <Reveal key={reel.id} delayMs={idx * 45}>
                <button
                  type="button"
                  onClick={() => setSelectedReel(reel)}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-[28px] bg-[#100B2B] text-left shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(16,11,43,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6429D9]"
                >
                  <SafeImage
                    src={reel.image}
                    alt={reel.alt}
                    fallbackLabel={reel.title}
                    priority
                    className="aspect-[3/4] w-full object-cover transition-transform duration-[450ms] ease-out group-hover:scale-105"
                  />
                  <div className="ap-reel-overlay absolute inset-0 flex flex-col justify-between p-[18px] text-white">
                    <span
                      className="grid h-11 w-11 place-items-center self-end rounded-full border-2 border-[#55E8FF] bg-[#100B2B]/72 text-[1rem] text-white transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    >
                      ▶
                    </span>
                    <div>
                      <h3 className="mb-1 text-[1.18rem] font-bold text-white">
                        {reel.title}
                      </h3>
                      <span className="font-[var(--font-playful)] text-[0.9rem] font-bold text-[#55E8FF]">
                        {reel.category}
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PreviewModal
        open={selectedReel !== null}
        onClose={() => setSelectedReel(null)}
        title={selectedReel?.title ?? 'Reel Preview'}
      >
        {selectedReel ? (
          <div>
            <div className="relative h-[240px] w-full overflow-hidden bg-[#100B2B] sm:h-[320px]">
              <SafeImage
                src={selectedReel.image}
                alt={selectedReel.alt}
                fallbackLabel={selectedReel.title}
                priority
                className="h-full w-full object-cover object-center"
              />
              <div className="ap-reel-overlay absolute inset-0" />
              <span className="absolute bottom-4 left-6 font-[var(--font-playful)] text-[0.92rem] font-bold text-[#55E8FF]">
                {selectedReel.category} · @ajeebpixels
              </span>
            </div>
            <div className="flex flex-col items-start gap-3.5 p-5 sm:p-7">
              <h3 className="text-[1.6rem] font-bold text-[#100B2B]">
                {selectedReel.title}
              </h3>
              <p className="text-[#4A3D6B]">{selectedReel.summary}</p>
              <div className="mt-1 flex flex-wrap gap-3">
                <a
                  href={BRAND_ASSETS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ap-btn-pink inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-[var(--font-playful)] text-[0.98rem] font-bold transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Watch on Instagram →
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedReel(null)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-[#E9DDFF] bg-[#F6F1FF] px-6 py-3 font-[var(--font-playful)] text-[0.98rem] font-bold text-[#100B2B] transition-colors hover:border-[#6429D9]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </PreviewModal>
    </div>
  );
}
