import Link from 'next/link';
import { getFeaturedPosts, getAllPosts } from '@/lib/content';
import { PostCard } from '@/components/PostCard';
import { CommunitySection } from '@/components/CommunitySection';
import { ArrowRight, MapPin, Utensils, Users, BookOpen, FileText } from 'lucide-react';
import { CATEGORIES } from '@/types';

const categoryIcons = {
  travel: MapPin,
  food: Utensils,
  artists: Users,
  lessons: BookOpen,
  guidelines: FileText,
};

export default function HomePage() {
  const featuredPosts = getFeaturedPosts(6);
  const allPosts = getAllPosts('travel');
  const recentTravel = allPosts.slice(0, 3);
  const artists = getAllPosts('artists').slice(0, 3);
  const lessons = getAllPosts('lessons').slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="py-16 sm:py-24 text-center">
        <h1 className="font-bengali text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-4 leading-tight">
          আঙন
        </h1>
        <p className="font-bengali text-lg sm:text-xl text-ink/70 max-w-2xl mx-auto mb-2 leading-relaxed">
          বাংলার অস্পৃশ্য সাংস্কৃতিক ঐতিহ্যের এক ব্যক্তিগত সংরক্ষণাগার
        </p>
        <p className="text-sm text-clay-dark font-mono max-w-xl mx-auto">
          A personal archive of Bengal&apos;s intangible cultural heritage — eco-tourism,
          traditional recipes, folk music, and artist archives.
        </p>
      </section>

      {/* Category Grid */}
      <section className="py-8 border-t border-clay-light">
        <h2 className="font-bengali text-xl font-semibold text-ink mb-6 text-center">
          বিভাগসমূহ
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = categoryIcons[cat.key];
            return (
              <Link
                key={cat.key}
                href={`/${cat.key}`}
                className="group flex flex-col items-center p-4 rounded-xl border border-clay-light bg-white/40 hover:bg-white hover:border-clay hover:shadow-md transition-all duration-300"
              >
                <Icon size={24} className="text-clay-dark group-hover:text-terracotta transition-colors mb-2" />
                <span className="font-bengali text-sm font-medium text-ink group-hover:text-terracotta transition-colors">
                  {cat.labelBn}
                </span>
                <span className="text-xs text-clay-dark font-mono mt-0.5">
                  {cat.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-12 border-t border-clay-light">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bengali text-xl font-semibold text-ink">
              নির্বাচিত লেখা
            </h2>
            <Link
              href="/travel"
              className="text-sm text-terracotta hover:text-terracotta-dark font-mono flex items-center gap-1 transition-colors"
            >
              সব দেখুন <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <PostCard key={`${post.category}-${post.slug}`} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Artists Preview */}
      {artists.length > 0 && (
        <section className="py-12 border-t border-clay-light">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bengali text-xl font-semibold text-ink">
              শিল্পী সংরক্ষণাগার
            </h2>
            <Link
              href="/artists"
              className="text-sm text-terracotta hover:text-terracotta-dark font-mono flex items-center gap-1 transition-colors"
            >
              সব দেখুন <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {artists.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Lessons Preview */}
      {lessons.length > 0 && (
        <section className="py-12 border-t border-clay-light">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bengali text-xl font-semibold text-ink">
              সঙ্গীত শিক্ষা
            </h2>
            <Link
              href="/lessons"
              className="text-sm text-terracotta hover:text-terracotta-dark font-mono flex items-center gap-1 transition-colors"
            >
              সব দেখুন <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Travel Preview */}
      {recentTravel.length > 0 && (
        <section className="py-12 border-t border-clay-light">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bengali text-xl font-semibold text-ink">
              সাম্প্রতিক ভ্রমণ
            </h2>
            <Link
              href="/travel"
              className="text-sm text-terracotta hover:text-terracotta-dark font-mono flex items-center gap-1 transition-colors"
            >
              সব দেখুন <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentTravel.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      <CommunitySection />
    </div>
  );
}
