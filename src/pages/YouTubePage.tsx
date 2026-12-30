import { useState } from 'react';
import {
  BRAND_ASSETS,
  YOUTUBE_SERIES,
  type YouTubeSeriesItem,
} from '../data/ajeebPixelsData';
import { PixelUniverse } from '../components/PixelUniverse';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { PreviewModal } from '../components/PreviewModal';

export function YouTubePage() {
  const [selectedSeries, setSelectedSeries] =
    useState<YouTubeSeriesItem | null>(null);

  return (
    <div className="ap-page-enter">
      {/* Subpage Hero */}
      <section className="ap-subhero-gradient relative overflow-hidden py-16 text-center text-white">
        <PixelUniverse />
        <div className="relative z-[2] mx-auto flex w-full max-w-[780px] flex-col items-center gap-4 px-6">
          <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#55E8FF]/55 bg-[#100B2B]/55 px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] text-[#55E8FF] uppercase">
            ▶ Watch. Sing. Learn. Laugh!
          </span>
          <h1 className="text-[clamp(2.2rem,4vw,3.3rem)] font-bold text-white">
            Welcome to Our YouTube Universe!
          </h1>
          <p className="text-[1.12rem] text-[#E9DDFF]">
            Enter a colourful world of 3D animated nursery rhymes, catchy
            kids&apos; songs, educational adventures and entertaining cartoon
            stories!
          </p>
          <a
            href={BRAND_ASSETS.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ap-btn-pink inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF]"
          >
            SUBSCRIBE ON YOUTUBE ▶
          </a>
        </div>
      </section>

      {/* Series Showcase */}
      <section className="bg-[#F6F1FF] py-[72px] max-[600px]:py-[52px]">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <div className="grid gap-8">
            {YOUTUBE_SERIES.map((series, idx) => (
              <Reveal key={series.id} delayMs={idx * 45}>
                <article className="grid grid-cols-1 items-center gap-9 rounded-[36px] border-2 border-[#E9DDFF] bg-white p-7 shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] transition-transform duration-300 hover:-translate-y-[5px] min-[881px]:grid-cols-[1.05fr_0.95fr]">
                  <button
                    type="button"
                    onClick={() => setSelectedSeries(series)}
                    aria-label={`Preview ${series.title}`}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-[28px] bg-[#100B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6429D9]"
                  >
                    <SafeImage
                      src={series.image}
                      alt={series.alt}
                      fallbackLabel={series.title}
                      priority
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span
                      className="absolute right-3.5 bottom-3.5 grid h-[52px] w-[52px] place-items-center rounded-full bg-[#ff1e42] text-[1.2rem] text-white shadow-[0_10px_24px_rgba(255,30,66,0.45)] transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    >
                      ▶
                    </span>
                  </button>

                  <div className="flex flex-col items-start gap-3.5">
                    <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] uppercase">
                      {series.badge}
                    </span>
                    <h2 className="text-[clamp(1.6rem,2.5vw,2.15rem)] font-bold text-[#100B2B]">
                      {series.title}
                    </h2>
                    <p className="text-[1.04rem] text-[#4A3D6B]">
                      {series.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div
              id="youtube-subscribe-cta"
              className="ap-cta-banner-gradient mt-12 flex scroll-mt-24 flex-wrap items-center justify-between gap-6 rounded-[36px] p-[42px] text-white shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] max-[600px]:p-7"
            >
              <div>
                <h2 className="mb-1.5 text-[clamp(1.7rem,2.6vw,2.3rem)] font-bold text-white">
                  Don&apos;t Miss the Next Adventure!
                </h2>
                <p className="text-[#E9DDFF]">
                  Subscribe to AjeebPixels and join us for more rhymes, stories,
                  learning and laughter!
                </p>
              </div>
              <a
                href={BRAND_ASSETS.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn-cyan inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                SUBSCRIBE ON YOUTUBE ▶
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Series Preview Modal */}
      <PreviewModal
        open={selectedSeries !== null}
        onClose={() => setSelectedSeries(null)}
        title={selectedSeries?.title ?? 'YouTube Series'}
      >
        {selectedSeries ? (
          <div>
            <div className="relative max-h-[260px] w-full overflow-hidden bg-[#100B2B] sm:max-h-[320px]">
              <SafeImage
                src={selectedSeries.image}
                alt={selectedSeries.alt}
                fallbackLabel={selectedSeries.title}
                priority
                className="aspect-[16/9] h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start gap-3.5 p-5 sm:p-7">
              <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-[var(--font-playful)] text-[0.78rem] font-bold tracking-[0.04em] uppercase">
                {selectedSeries.badge}
              </span>
              <h3 className="text-[1.55rem] font-bold text-[#100B2B]">
                {selectedSeries.title}
              </h3>
              <p className="text-[#4A3D6B]">{selectedSeries.description}</p>
              <ul className="mt-1 grid w-full list-none gap-2 p-0">
                {selectedSeries.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 rounded-[14px] bg-[#F6F1FF] px-4 py-2.5 font-[var(--font-playful)] text-[0.95rem] font-bold text-[#100B2B]"
                  >
                    <span className="text-[#F04CCB]" aria-hidden="true">
                      ✦
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={BRAND_ASSETS.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ap-btn-pink inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-[var(--font-playful)] text-[0.98rem] font-bold transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Watch on YouTube ▶
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedSeries(null)}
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
