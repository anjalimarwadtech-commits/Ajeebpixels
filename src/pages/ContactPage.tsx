import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BRAND_ASSETS, ENQUIRY_ITEMS } from '../data/ajeebPixelsData';
import { PixelUniverse } from '../components/PixelUniverse';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_ASSETS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="ap-page-enter">
      {/* Subpage Hero */}
      <section className="ap-subhero-gradient relative overflow-hidden py-16 text-center text-white">
        <PixelUniverse />
        <div className="relative z-[2] mx-auto flex w-full max-w-[780px] flex-col items-center gap-4 px-6">
          <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#55E8FF]/55 bg-[#100B2B]/55 px-4 py-[7px] font-[var(--font-playful)] text-[0.86rem] font-bold tracking-[0.04em] text-[#55E8FF] uppercase">
            ✦ Say Hello
          </span>
          <h1 className="text-[clamp(2.2rem,4vw,3.3rem)] font-bold text-white">
            Let&apos;s Create Something Wonderful Together!
          </h1>
          <p className="text-[1.12rem] text-[#E9DDFF]">
            Have a question, collaboration idea or business enquiry? We&apos;d
            love to hear from you!
          </p>
        </div>
      </section>

      {/* Main Contact Card */}
      <section className="bg-[#F6F1FF] py-[72px] max-[600px]:py-[52px]">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 rounded-[36px] border-2 border-[#E9DDFF] bg-white px-10 py-11 shadow-[0_18px_42px_rgba(100,41,217,0.12),0_4px_14px_rgba(16,11,43,0.06)] max-[600px]:p-6 min-[881px]:grid-cols-[1.1fr_0.9fr]">
              <div className="flex flex-col items-start gap-[18px]">
                <SafeImage
                  src={BRAND_ASSETS.logo}
                  alt="AjeebPixels Mascot"
                  priority
                  className="h-[84px] w-[84px] rounded-full border-[3px] border-[#F04CCB] object-cover shadow-[0_14px_32px_rgba(240,76,203,0.34)]"
                />
                <h2 className="text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold text-[#100B2B]">
                  Reach the AjeebPixels Team
                </h2>
                <p className="text-[#4A3D6B]">
                  Whether you&apos;re planning a creative campaign, a
                  kid-friendly brand partnership, or just want to connect, send
                  us an email anytime.
                </p>
                <div className="inline-flex max-w-full flex-wrap items-center gap-3 rounded-[22px] border-2 border-dashed border-[#6429D9] bg-[#F6F1FF] px-[22px] py-3.5 font-[var(--font-display)] text-[1.18rem] font-semibold text-[#100B2B] break-all">
                  <span aria-hidden="true">✉</span>
                  <span>{BRAND_ASSETS.email}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1 font-[var(--font-playful)] text-[0.82rem] font-bold text-[#6429D9] shadow-sm transition-colors hover:bg-[#E9DDFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6429D9]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${BRAND_ASSETS.email}`}
                  className="ap-btn-pink inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-[var(--font-playful)] text-[1.04rem] font-bold transition-all duration-300 hover:-translate-y-[3px] hover:scale-[1.02]"
                >
                  EMAIL AJEEBPIXELS ✦
                </a>
              </div>

              <div>
                <h3 className="mb-4 text-[1.35rem] font-bold text-[#100B2B]">
                  This email is available for:
                </h3>
                <ul className="m-0 grid list-none gap-3 p-0">
                  {ENQUIRY_ITEMS.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center gap-3 rounded-[22px] bg-[#F6F1FF] px-[18px] py-3.5 font-[var(--font-playful)] font-bold text-[#100B2B]"
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-[4px]"
                        style={{ backgroundColor: item.dotColor }}
                        aria-hidden="true"
                      />
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
