import {
  BRAND_ASSETS,
  CONTENT_UNIVERSE_ITEMS,
  type PageId,
} from '../data/ajeebPixelsData';
import { PixelUniverse } from '../components/PixelUniverse';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToUniverse = () => {
    const el = document.getElementById('content-universe');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="ap-page-enter">
      {/* Hero Universe */}
      <section className="ap-hero-gradient relative overflow-hidden pt-[72px] pb-[88px] text-white max-[600px]:pt-12 max-[600px]:pb-[60px]">
        <PixelUniverse />
        <div className="ap-perspective-grid" aria-hidden="true" />
        <div className="relative z-[2] mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-11 px-6 min-[881px]:grid-cols-[1.12fr_0.88fr]">
          <div className="flex flex-col items-start gap-[18px]">
            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#55E8FF]/55 bg-[#100B2B]/55 px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] text-[#55E8FF] uppercase">
              ✦ WEIRD. WONDERFUL. PIXEL-PERFECT.
            </span>
            <h1 className="text-[clamp(2.35rem,4.2vw,3.6rem)] font-bold text-white [text-shadow:0_6px_24px_rgba(16,11,43,0.55)]">
              Welcome to the Wonderful World of AjeebPixels!
            </h1>
            <p className="max-w-[560px] text-[1.12rem] text-[#E9DDFF]">
              A colourful universe of cute 3D animations, nursery rhymes, funny
              cartoon stories and playful learning adventures!
            </p>
            <div className="mt-1.5 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={scrollToUniverse}
                className="ap-btn-pink inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-center font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF]"
              >
                EXPLORE OUR WORLD ✦
              </button>
              <button
                type="button"
                onClick={() => onNavigate('digital-products')}
                className="ap-btn-cyan inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-center font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                DISCOVER WHAT&apos;S COMING
              </button>
            </div>
          </div>

          <div className="relative flex flex-col items-center">
            <div className="w-full overflow-hidden rounded-[36px] border-[3px] border-[#55E8FF]/45 shadow-[0_24px_60px_rgba(16,11,43,0.65)]">
              <SafeImage
                src={BRAND_ASSETS.heroBanner}
                alt="Official AjeebPixels Pixel Universe Banner"
                fallbackLabel="AjeebPixels Universe"
                priority
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="ap-float-mascot flex items-center gap-3 rounded-[26px] border-[3px] border-[#F04CCB] bg-white py-2.5 pr-[18px] pl-2.5 text-[#100B2B] shadow-[0_18px_36px_rgba(16,11,43,0.42)] max-[880px]:mt-4 max-[880px]:self-start min-[881px]:absolute min-[881px]:bottom-[-26px] min-[881px]:left-[-18px]">
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="Original AjeebPixels Mascot"
                priority
                className="h-[62px] w-[62px] rounded-full border-2 border-[#55E8FF] object-cover"
              />
              <div>
                <strong className="block font-[var(--font-display)] text-[1.02rem] text-[#100B2B]">
                  AjeebPixels Mascot
                </strong>
                <span className="font-[var(--font-playful)] text-[0.85rem] font-bold text-[#6429D9]">
                  Little Stories. Big Smiles. ✦
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imagination Unboxed */}
      <section className="bg-white py-[72px] max-[600px]:py-[52px]">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <Reveal className="mx-auto mb-11 flex max-w-[740px] flex-col items-center gap-3 text-center">
            <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] uppercase">
              Imagination Unboxed
            </span>
            <h2 className="text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold text-[#100B2B]">
              More Than Just Videos. A World of Imagination!
            </h2>
            <p className="text-[1.08rem] text-[#4A3D6B]">
              From catchy nursery rhymes to funny cartoon adventures, from
              playful learning to adorable animated characters, AjeebPixels
              brings imagination to life through colourful digital experiences.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 min-[601px]:grid-cols-2 min-[1041px]:grid-cols-3">
            <Reveal>
              <article className="flex h-full flex-col gap-3.5 rounded-[28px] border-2 border-[#E9DDFF] bg-[#F6F1FF] px-[26px] py-[30px] shadow-[0_12px_32px_rgba(16,11,43,0.10)] transition-all duration-300 hover:-translate-y-[7px] hover:border-[#6429D9] hover:shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)]">
                <div className="grid h-[58px] w-[58px] place-items-center rounded-[20px] bg-gradient-to-br from-[#F04CCB] to-[#ff75dc] text-[1.65rem] text-white">
                  ▶
                </div>
                <h3 className="text-[1.38rem] font-bold text-[#100B2B]">
                  Watch &amp; Enjoy
                </h3>
                <p className="text-[#4A3D6B]">
                  Joyful 3D animated stories, funny Desi moments, and colourful
                  worlds made for babies, toddlers, and curious kids.
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={60}>
              <article className="flex h-full flex-col gap-3.5 rounded-[28px] border-2 border-[#E9DDFF] bg-[#F6F1FF] px-[26px] py-[30px] shadow-[0_12px_32px_rgba(16,11,43,0.10)] transition-all duration-300 hover:-translate-y-[7px] hover:border-[#6429D9] hover:shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)]">
                <div className="grid h-[58px] w-[58px] place-items-center rounded-[20px] bg-gradient-to-br from-[#2589FF] to-[#5ba6ff] text-[1.65rem] text-white">
                  ★
                </div>
                <h3 className="text-[1.38rem] font-bold text-[#100B2B]">
                  Learn &amp; Explore
                </h3>
                <p className="text-[#4A3D6B]">
                  Meaningful screen time that turns counting, science mysteries,
                  and everyday life lessons into playful discovery.
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={120}>
              <article className="flex h-full flex-col gap-3.5 rounded-[28px] border-2 border-[#E9DDFF] bg-[#F6F1FF] px-[26px] py-[30px] shadow-[0_12px_32px_rgba(16,11,43,0.10)] transition-all duration-300 hover:-translate-y-[7px] hover:border-[#6429D9] hover:shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)]">
                <div className="grid h-[58px] w-[58px] place-items-center rounded-[20px] bg-gradient-to-br from-[#6429D9] to-[#8c52ff] text-[1.65rem] text-white">
                  ✦
                </div>
                <h3 className="text-[1.38rem] font-bold text-[#100B2B]">
                  Imagine &amp; Create
                </h3>
                <p className="text-[#4A3D6B]">
                  Adorable characters and boundless childhood creativity — with
                  exciting digital surprises growing behind the pixels.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Content Universe */}
      <section
        id="content-universe"
        className="scroll-mt-20 bg-[#F6F1FF] py-[72px] max-[600px]:py-[52px]"
      >
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <Reveal className="mx-auto mb-11 flex max-w-[740px] flex-col items-center gap-3 text-center">
            <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] uppercase">
              Our Content Universe
            </span>
            <h2 className="text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold text-[#100B2B]">
              There&apos;s Something for Every Little Imagination!
            </h2>
            <p className="text-[1.08rem] text-[#4A3D6B]">
              Every corner of AjeebPixels is crafted to help kids learn, laugh,
              and grow with every video.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-[22px] min-[601px]:grid-cols-2 min-[1041px]:grid-cols-4">
            {CONTENT_UNIVERSE_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 50}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.targetPage)}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[28px] border-2 border-[#E9DDFF] bg-white text-left shadow-[0_12px_32px_rgba(16,11,43,0.10)] transition-all duration-300 hover:-translate-y-2 hover:border-[#F04CCB] hover:shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6429D9]"
                >
                  <div className="w-full overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      fallbackLabel={item.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-[22px]">
                    <h3 className="text-[1.24rem] font-bold text-[#100B2B]">
                      {item.title}
                    </h3>
                    <p className="text-[0.95rem] text-[#4A3D6B]">
                      {item.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Family */}
      <section className="bg-white py-[72px] max-[600px]:py-[52px]">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <Reveal className="mx-auto mb-11 flex max-w-[740px] flex-col items-center gap-3 text-center">
            <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] uppercase">
              Social Media
            </span>
            <h2 className="text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold text-[#100B2B]">
              Join the AjeebPixels Family!
            </h2>
            <p className="text-[1.08rem] text-[#4A3D6B]">
              Little Stories. Big Smiles. Endless Imagination — follow our
              adventures across your favourite platforms.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 min-[881px]:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col items-start gap-4 rounded-[36px] border-2 border-[#E9DDFF] bg-[#F6F1FF] p-9 shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] transition-transform duration-300 hover:-translate-y-1.5">
                <span className="ap-badge-coming inline-flex items-center gap-2 rounded-full px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] uppercase">
                  @ajeebpixels
                </span>
                <h3 className="text-[1.55rem] font-bold text-[#100B2B]">
                  Instagram – Follow the fun!
                </h3>
                <p className="text-[#4A3D6B]">
                  Catch adorable mini reels, funny Desi moments, cute
                  characters, and magical little stories every week.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('instagram')}
                  className="ap-btn-pink mt-auto inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6429D9]"
                >
                  Visit Instagram Page →
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="ap-dark-card-gradient flex h-full flex-col items-start gap-4 rounded-[36px] border-2 border-[#55E8FF]/35 p-9 text-white shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] transition-transform duration-300 hover:-translate-y-1.5">
                <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#55E8FF]/55 bg-[#100B2B]/55 px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] text-[#55E8FF] uppercase">
                  3D Animated Channel
                </span>
                <h3 className="text-[1.55rem] font-bold text-white">
                  YouTube – Watch, sing, learn and laugh!
                </h3>
                <p className="text-[#E9DDFF]">
                  Dive into full-length nursery rhymes, playful learning videos,
                  and hilarious 3D cartoon adventures.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('youtube')}
                  className="ap-btn-cyan mt-auto inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Visit YouTube Page →
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mystery Teaser */}
      <section className="ap-section-dark-gradient relative overflow-hidden py-[72px] text-white max-[600px]:py-[52px]">
        <PixelUniverse />
        <div className="relative z-[2] mx-auto w-full max-w-[1180px] px-6">
          <Reveal className="mx-auto flex max-w-[820px] flex-col items-center gap-[18px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#55E8FF]/55 bg-[#100B2B]/55 px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] text-[#55E8FF] uppercase">
              ✦ Mystery Teaser
            </span>
            <h2 className="text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold text-white">
              Something BIG Is Coming!
            </h2>
            <p className="text-[1.08rem] text-[#E9DDFF]">
              Our little universe is growing, and exciting new surprises are on
              their way!
            </p>
            <button
              type="button"
              onClick={() => onNavigate('digital-products')}
              className="ap-btn-pink inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF]"
            >
              DISCOVER WHAT&apos;S NEXT ✦
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
