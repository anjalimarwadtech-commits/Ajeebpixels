import { useCallback, useEffect, useState } from 'react';
import { ALL_IMAGE_ASSETS, type PageId } from './data/ajeebPixelsData';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { InstagramPage } from './pages/InstagramPage';
import { YouTubePage } from './pages/YouTubePage';
import { DigitalProductsPage } from './pages/DigitalProductsPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'AjeebPixels — WEIRD. WONDERFUL. PIXEL-PERFECT.',
  instagram: 'Instagram — AjeebPixels | Little Reels. BIG Smiles!',
  youtube: 'YouTube — AjeebPixels | Watch. Sing. Learn. Laugh!',
  'digital-products':
    'Digital Products — AjeebPixels | Something Magical Is Coming!',
  contact: "Contact — AjeebPixels | Let's Create Something Wonderful Together!",
};

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').split('#')[0].trim().toLowerCase();
  switch (cleaned) {
    case 'instagram':
      return 'instagram';
    case 'youtube':
      return 'youtube';
    case 'digital-products':
      return 'digital-products';
    case 'contact':
      return 'contact';
    default:
      return 'home';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : 'home'
  );

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    const warmCache = () => {
      for (const src of ALL_IMAGE_ASSETS) {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        preloaded.push(img);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(warmCache, { timeout: 400 });
      return () => {
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timeoutId = window.setTimeout(warmCache, 250);
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F1FF] text-[#100B2B]">
      <SiteHeader activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'instagram' && <InstagramPage />}
        {activePage === 'youtube' && <YouTubePage />}
        {activePage === 'digital-products' && <DigitalProductsPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <SiteFooter onNavigate={handleNavigate} />
    </div>
  );
}
