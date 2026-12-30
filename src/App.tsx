import { useCallback, useEffect, useState } from 'react';
import type { PageId } from './data/ajeebPixelsData';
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
