import { useState } from 'react';
import { MYSTERY_BOXES, type MysteryBoxItem } from '../data/ajeebPixelsData';
import { PixelUniverse } from '../components/PixelUniverse';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { PreviewModal } from '../components/PreviewModal';

export function DigitalProductsPage() {
  const [selectedBox, setSelectedBox] = useState<MysteryBoxItem | null>(null);
  const [wigglingId, setWigglingId] = useState<string | null>(null);

  const handleBoxClick = (box: MysteryBoxItem) => {
    setWigglingId(box.id);
    window.setTimeout(() => {
      setWigglingId(null);
      setSelectedBox(box);
    }, 320);
  };

  return (
    <div className="ap-page-enter">
      {/* Subpage Hero */}
      <section className="ap-subhero-gradient relative overflow-hidden py-16 text-center text-white">
        <PixelUniverse />
        <div className="relative z-[2] mx-auto flex w-full max-w-[780px] flex-col items-center gap-4 px-6">
          <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#55E8FF]/55 bg-[#100B2B]/55 px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] text-[#55E8FF] uppercase">
            ✦ AjeebPixels Mystery Vault
          </span>
          <h1 className="text-[clamp(2.2rem,4vw,3.3rem)] font-bold text-white">
            Something Magical Is Coming!
          </h1>
          <p className="text-[1.12rem] text-[#E9DDFF]">
            Our little universe is growing, and we&apos;re creating something
            special just for you!
          </p>
        </div>
      </section>

      {/* Mystery Grid + Announcements */}
      <section className="bg-[#F6F1FF] py-[72px] max-[600px]:py-[52px]">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <div className="grid grid-cols-1 gap-6 min-[601px]:grid-cols-2 min-[1041px]:grid-cols-4">
            {MYSTERY_BOXES.map((box, idx) => (
              <Reveal key={box.id} delayMs={idx * 55}>
                <button
                  type="button"
                  onClick={() => handleBoxClick(box)}
                  className={`flex w-full cursor-pointer flex-col items-center gap-4 rounded-[36px] border-2 border-[#E9DDFF] bg-white p-5 shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] transition-all duration-300 hover:-translate-y-2 hover:-rotate-[0.6deg] hover:border-[#55E8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6429D9] ${
                    wigglingId === box.id ? 'ap-wiggle' : ''
                  }`}
                >
                  <div className="w-full overflow-hidden rounded-[28px] bg-[#F6F1FF]">
                    <SafeImage
                      src={box.image}
                      alt={box.alt}
                      fallbackLabel="Mystery Vault"
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                  <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] uppercase">
                    COMING SOON
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mx-auto mt-12 max-w-[860px] rounded-[36px] border-[2.5px] border-[#E9DDFF] bg-white px-8 py-11 text-center shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)]">
              <h2 className="mb-3 text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold text-[#100B2B]">
                More Fun. More Creativity. More Magic!
              </h2>
              <p className="text-[1.08rem] text-[#4A3D6B]">
                Something exciting is being created behind the pixels. Stay
                tuned for surprises that will make you smile, learn and imagine!
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="ap-cta-banner-gradient mt-8 rounded-[36px] border-2 border-[#55E8FF]/40 px-8 py-[42px] text-center text-white shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)]">
              <h2 className="mb-2.5 text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold tracking-[0.03em] text-[#55E8FF]">
                THE NEXT CHAPTER IS COMING...
              </h2>
              <p className="text-[1.1rem] text-white">
                Keep an eye on AjeebPixels. You won&apos;t want to miss
                what&apos;s next!
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <PreviewModal
        open={selectedBox !== null}
        onClose={() => setSelectedBox(null)}
        title={selectedBox?.clueTitle ?? 'Mystery Vault Teaser'}
      >
        {selectedBox ? (
          <div className="flex flex-col items-center gap-4 p-7 text-center">
            <div className="w-40 overflow-hidden rounded-[24px] border-2 border-[#E9DDFF] bg-[#F6F1FF] shadow-[0_12px_28px_rgba(100,41,217,0.15)]">
              <SafeImage
                src={selectedBox.image}
                alt={selectedBox.alt}
                fallbackLabel="Coming Soon"
                className="aspect-square w-full object-cover"
              />
            </div>
            <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-1 font-[var(--font-playful)] text-[0.78rem] font-bold tracking-[0.04em] uppercase">
              COMING SOON
            </span>
            <h3 className={`text-[1.5rem] font-bold ${selectedBox.accentClass}`}>
              {selectedBox.clueTitle}
            </h3>
            <p className="max-w-[440px] text-[#4A3D6B]">
              {selectedBox.clueText}
            </p>
            <button
              type="button"
              onClick={() => setSelectedBox(null)}
              className="ap-btn-pink mt-1 inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3 font-[var(--font-playful)] text-[0.98rem] font-bold"
            >
              Keep it a Secret! ✦
            </button>
          </div>
        ) : null}
      </PreviewModal>
    </div>
  );
}
