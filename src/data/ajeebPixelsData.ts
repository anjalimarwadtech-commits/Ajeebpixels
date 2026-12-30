export type PageId =
  | 'home'
  | 'instagram'
  | 'youtube'
  | 'digital-products'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface UniverseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  targetPage: PageId;
}

export interface ReelItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  summary: string;
}

export interface YouTubeSeriesItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
}

export interface MysteryBoxItem {
  id: string;
  image: string;
  alt: string;
  clueTitle: string;
  clueText: string;
  accentClass: string;
}

export interface EnquiryItem {
  label: string;
  dotColor: string;
}

export const BRAND_ASSETS = {
  logo: '/assets/images/ajeebpixels_logo.webp',
  heroBanner: '/assets/images/screen_0c158097.webp',
  instagramUrl: 'https://www.instagram.com/ajeebpixels/',
  youtubeUrl: 'https://youtube.com/@ajeebpixels?si=1_dhE8mX0ZlRSsWC',
  email: 'ajeebpixels.official@gmail.com',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'digital-products', label: 'Digital Products' },
  { id: 'contact', label: 'Contact' },
];

export const CONTENT_UNIVERSE_ITEMS: UniverseItem[] = [
  {
    id: 'nursery-rhymes',
    title: "Nursery Rhymes & Kids' Songs",
    description:
      'Cute 3D animals, catchy English and Hindi rhymes and joyful sing-alongs.',
    image: '/assets/images/screen_edb827da.webp',
    alt: 'Nursery Rhymes and Kids Songs 3D illustration',
    targetPage: 'youtube',
  },
  {
    id: 'fun-learning',
    title: 'Fun Learning',
    description:
      'Counting, money, traffic rules, computer basics and simple science mysteries.',
    image: '/assets/images/screen_9dfb6623.webp',
    alt: 'Fun Learning 3D illustration',
    targetPage: 'youtube',
  },
  {
    id: 'funny-cartoon-stories',
    title: 'Funny Cartoon Stories',
    description:
      'Funny village adventures, school memories, childhood mischief and adorable characters.',
    image: '/assets/images/screen_0c158097.webp',
    alt: 'Funny Cartoon Stories 3D illustration',
    targetPage: 'youtube',
  },
  {
    id: 'cute-animals',
    title: 'Cute Animals & Adventures',
    description:
      'Talking animals, magical adventures and wholesome animated moments.',
    image: '/assets/images/screen_c05a2aa7.webp',
    alt: 'Cute Animals and Adventures 3D illustration',
    targetPage: 'instagram',
  },
];

export const INSTAGRAM_REELS: ReelItem[] = [
  {
    id: 'reel-village-comedy',
    title: 'Funny Village Comedy',
    category: 'Desi Moments',
    image: '/assets/images/screen_7fe97a70.webp',
    alt: 'Funny village comedy 3D reel',
    summary:
      'Warm village humour, chai-time giggles, and expressive 3D cartoon timing packed into bite-sized reels.',
  },
  {
    id: 'reel-cartoon-kids',
    title: 'Cute Cartoon Kids',
    category: 'Playful Adventures',
    image: '/assets/images/screen_7fa26eee.webp',
    alt: 'Cute cartoon kids 3D reel',
    summary:
      'Rainy-day dances, colourful outfits, and cheerful little characters celebrating everyday childhood joy.',
  },
  {
    id: 'reel-school-memories',
    title: 'School & Childhood Memories',
    category: 'Nostalgic Smiles',
    image: '/assets/images/screen_e5d30579.webp',
    alt: 'School and childhood memories 3D reel',
    summary:
      'Tiffin-box surprises, classroom daydreams, and relatable moments that make both kids and parents smile.',
  },
  {
    id: 'reel-nursery-rhymes',
    title: 'Nursery Rhymes',
    category: 'Musical Giggles',
    image: '/assets/images/screen_c15862e1.webp',
    alt: 'Nursery rhymes and mischief 3D reel',
    summary:
      'Playful rhythmic loops, sneaky ladoo mischief, and bouncy songs little viewers replay on repeat.',
  },
  {
    id: 'reel-cute-animals',
    title: 'Cute Animals',
    category: 'Adorable Friends',
    image: '/assets/images/screen_7cd829a4.webp',
    alt: 'Cute animals 3D reel',
    summary:
      'Fluffy buddies, talking creatures, and heartwarming mini stories bursting with colour and kindness.',
  },
  {
    id: 'reel-family-stories',
    title: 'Heartwarming Family Stories',
    category: 'Magical Moments',
    image: '/assets/images/screen_9ad1784a.webp',
    alt: 'Heartwarming family stories 3D reel',
    summary:
      'Gentle bedtime skies, twinkling stars, and cozy family moments crafted to end the day with a smile.',
  },
];

export const YOUTUBE_SERIES: YouTubeSeriesItem[] = [
  {
    id: 'yt-nursery-rhymes',
    badge: 'Music & Sing-Alongs',
    title: "Nursery Rhymes & Kids' Songs",
    description:
      "Sing along, dance and have fun with adorable 3D characters, cute animals and catchy English and Hindi nursery rhymes!",
    image: '/assets/images/screen_edb827da.webp',
    alt: 'Colourful woodland animals, bear, fox, bunny, hedgehog and owl singing under a smiling sun',
    highlights: [
      'Catchy English & Hindi sing-along rhymes',
      'Expressive 3D animal friends & dancing kids',
      'Bright, joyful visuals designed for toddlers',
    ],
  },
  {
    id: 'yt-fun-learning',
    badge: 'Playful Education',
    title: 'Fun Learning Videos',
    description:
      'Learning becomes an adventure with counting, money, traffic rules, computer basics and simple science mysteries!',
    image: '/assets/images/screen_9dfb6623.webp',
    alt: 'Space classroom cosmic learning adventure with pixel robot teacher, kids, numbers and planets',
    highlights: [
      'Counting, everyday money & traffic rules',
      'Friendly introductions to computer basics',
      'Simple science mysteries made easy to love',
    ],
  },
  {
    id: 'yt-cartoon-stories',
    badge: 'Comedy & Adventures',
    title: 'Funny Cartoon Stories & Shorts',
    description:
      'Enjoy funny village adventures, school mischief, cute characters and heartwarming childhood moments!',
    image: '/assets/images/screen_0c158097.webp',
    alt: 'Cute 3D cartoon children riding a glowing cyan pixel dragon over a colourful village with kites',
    highlights: [
      'Hilarious village adventures & Desi charm',
      'School mischief & relatable kid friendships',
      'Short-form comedy bursts & full story episodes',
    ],
  },
];

export const MYSTERY_BOXES: MysteryBoxItem[] = [
  {
    id: 'mystery-purple',
    image: '/assets/images/screen_7e19a398.webp',
    alt: 'Glowing purple and cyan mystery gift box',
    clueTitle: 'Vault Box 01 — Wrapped in Pixel Dust',
    clueText:
      'Something colourful and playful is tucked inside this glowing box. Stay tuned — we are keeping the ribbon tied just a little longer!',
    accentClass: 'text-[#6429D9]',
  },
  {
    id: 'mystery-stars',
    image: '/assets/images/screen_bad4ba76.webp',
    alt: 'Sparkling pastel treasure chest with starlight',
    clueTitle: 'Vault Box 02 — Full of Starlight',
    clueText:
      'A sparkling chest crafted behind the pixels to bring more fun, creativity, and smiles to curious young imaginations.',
    accentClass: 'text-[#D92BB2]',
  },
  {
    id: 'mystery-portal',
    image: '/assets/images/screen_4e758f19.webp',
    alt: 'Magical floating crystal gift capsule',
    clueTitle: 'Vault Box 03 — Floating Secret Capsule',
    clueText:
      'Our little universe is growing, and this crystal capsule holds a brand-new surprise waiting for the next chapter.',
    accentClass: 'text-[#2589FF]',
  },
  {
    id: 'mystery-wand',
    image: '/assets/images/screen_b795f0bc.webp',
    alt: 'Magical gift parcel with glowing star wand',
    clueTitle: 'Vault Box 04 — A Dash of Wand Magic',
    clueText:
      'Shh! Something exciting is being made behind the pixels. Keep an eye on AjeebPixels so you do not miss the reveal!',
    accentClass: 'text-[#6429D9]',
  },
];

export const ENQUIRY_ITEMS: EnquiryItem[] = [
  { label: 'Business enquiries', dotColor: '#F04CCB' },
  { label: 'Paid collaborations', dotColor: '#2589FF' },
  { label: 'Brand promotions', dotColor: '#55E8FF' },
  { label: 'Partnerships', dotColor: '#6429D9' },
  { label: 'General enquiries', dotColor: '#FF9F43' },
];

export const ALL_IMAGE_ASSETS: string[] = Array.from(
  new Set([
    BRAND_ASSETS.logo,
    BRAND_ASSETS.heroBanner,
    ...CONTENT_UNIVERSE_ITEMS.map((item) => item.image),
    ...INSTAGRAM_REELS.map((item) => item.image),
    ...YOUTUBE_SERIES.map((item) => item.image),
    ...MYSTERY_BOXES.map((item) => item.image),
  ])
);

