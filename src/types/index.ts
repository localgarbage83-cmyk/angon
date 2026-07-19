export type Category = 'travel' | 'food' | 'artists' | 'lessons' | 'guidelines';

export interface PostFrontmatter {
  title: string;
  date?: string;
  excerpt: string;
  tags?: string[];
  postType?: 'trip-report' | 'destination-guide';
  sustainabilityNote?: string;
  youtubeUrl?: string;
  era?: string;
  tradition?: string;
  region?: string;
}

export interface Post {
  slug: string;
  category: Category;
  frontmatter: PostFrontmatter;
  content: string;
}

export interface CategoryMeta {
  key: Category;
  label: string;
  labelBn: string;
  description: string;
  descriptionBn: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    key: 'travel',
    label: 'Travel',
    labelBn: 'ভ্রমণ',
    description: 'Eco-tourism guides and trip reports across Bengal',
    descriptionBn: 'বাংলার স্থিতিশীল ভ্রমণ গাইড ও ভ্রমণ কাহিনি',
  },
  {
    key: 'food',
    label: 'Food',
    labelBn: 'খাবার',
    description: 'Traditional recipes and culinary heritage',
    descriptionBn: 'ঐতিহ্যবাহী রান্না ও খাদ্য সংস্কৃতি',
  },
  {
    key: 'artists',
    label: 'Artists',
    labelBn: 'শিল্পী',
    description: 'Folk artist biographies, lyrics, and commentary',
    descriptionBn: 'লোকশিল্পীর জীবনী, গান ও ব্যাখ্যা',
  },
  {
    key: 'lessons',
    label: 'Lessons',
    labelBn: 'শিক্ষা',
    description: 'Folk music learning resources — dotara, tabla, sargam',
    descriptionBn: 'লোকসঙ্গীত শিক্ষা — দোতারা, তবলা, সারগাম',
  },
  {
    key: 'guidelines',
    label: 'Guidelines',
    labelBn: 'নির্দেশনা',
    description: 'Eco-tourism reference and responsible travel guides',
    descriptionBn: 'স্থিতিশীল ভ্রমণ নির্দেশনা ও সচেতনতা',
  },
];
