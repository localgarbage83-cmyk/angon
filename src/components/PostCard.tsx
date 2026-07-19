import Link from 'next/link';
import { Calendar, Tag, MapPin, Music, BookOpen, FileText } from 'lucide-react';
import { formatDate, cn } from '@/lib/utils';
import type { Post } from '@/types';

const categoryIcons = {
  travel: MapPin,
  food: Tag,
  artists: Music,
  lessons: BookOpen,
  guidelines: FileText,
};

const categoryLabels = {
  travel: 'ভ্রমণ',
  food: 'খাবার',
  artists: 'শিল্পী',
  lessons: 'শিক্ষা',
  guidelines: 'নির্দেশনা',
};

interface PostCardProps {
  post: Post;
  variant?: 'default' | 'compact' | 'featured';
}

export function PostCard({ post, variant = 'default' }: PostCardProps) {
  const { slug, category, frontmatter } = post;
  const Icon = categoryIcons[category];

  if (variant === 'featured') {
    return (
      <Link
        href={`/${category}/${slug}`}
        className="group block relative overflow-hidden rounded-xl border border-clay-light bg-white/50 hover:bg-white transition-all duration-300 hover:shadow-lg hover:border-clay"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-clay-light/50 text-clay-dark">
              <Icon size={12} />
              {categoryLabels[category]}
            </span>
            {frontmatter.postType === 'trip-report' && (
              <span className="px-2 py-1 rounded-full text-xs font-mono bg-moss/10 text-moss">
                Trip Report
              </span>
            )}
            {frontmatter.sustainabilityNote && (
              <span className="px-2 py-1 rounded-full text-xs font-mono bg-moss/10 text-moss">
                Eco
              </span>
            )}
          </div>
          <h3 className="font-bengali text-xl sm:text-2xl font-bold text-ink group-hover:text-terracotta transition-colors mb-2">
            {frontmatter.title}
          </h3>
          <p className="font-bengali text-ink/70 text-sm leading-relaxed line-clamp-3">
            {frontmatter.excerpt}
          </p>
          <div className="flex items-center gap-3 mt-4 text-xs text-clay-dark font-mono">
            {frontmatter.date && (
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {formatDate(frontmatter.date)}
              </span>
            )}
            {frontmatter.tags && frontmatter.tags.length > 0 && (
              <span className="flex items-center gap-1">
                <Tag size={12} />
                {frontmatter.tags.slice(0, 3).join(', ')}
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link
        href={`/${category}/${slug}`}
        className="group flex items-start gap-3 p-3 rounded-lg hover:bg-clay-light/30 transition-colors"
      >
        <span className="mt-1 text-clay-dark">
          <Icon size={14} />
        </span>
        <div>
          <h4 className="font-bengali text-sm font-medium text-ink group-hover:text-terracotta transition-colors">
            {frontmatter.title}
          </h4>
          {frontmatter.date && (
            <span className="text-xs text-clay-dark font-mono">
              {formatDate(frontmatter.date)}
            </span>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/${category}/${slug}`}
      className="group block p-5 rounded-xl border border-clay-light bg-white/40 hover:bg-white hover:border-clay transition-all duration-300"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono bg-clay-light/40 text-clay-dark">
          <Icon size={11} />
          {categoryLabels[category]}
        </span>
        {frontmatter.postType === 'trip-report' && (
          <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-moss/10 text-moss">
            Trip Report
          </span>
        )}
        {frontmatter.sustainabilityNote && (
          <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-moss/10 text-moss">
            Eco
          </span>
        )}
      </div>
      <h3 className="font-bengali text-lg font-semibold text-ink group-hover:text-terracotta transition-colors mb-1.5">
        {frontmatter.title}
      </h3>
      <p className="font-bengali text-ink/60 text-sm leading-relaxed line-clamp-2">
        {frontmatter.excerpt}
      </p>
      <div className="flex items-center gap-3 mt-3 text-xs text-clay-dark font-mono">
        {frontmatter.date && (
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {formatDate(frontmatter.date)}
          </span>
        )}
        {frontmatter.tags && frontmatter.tags.length > 0 && (
          <span className="flex items-center gap-1">
            <Tag size={11} />
            {frontmatter.tags.slice(0, 2).join(', ')}
          </span>
        )}
      </div>
    </Link>
  );
}
