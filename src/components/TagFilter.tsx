"use client";

import { Suspense } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const ALL_TAGS = [
  'eco-tourism',
  'community-led',
  'low-impact',
  'trip-report',
  'heritage',
  'wildlife',
  'river',
  'village',
];

function TagFilterInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const activeTag = searchParams.get('tag');

  const handleTagClick = (tag: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tag) {
      params.set('tag', tag);
    } else {
      params.delete('tag');
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <button
        onClick={() => handleTagClick(null)}
        className={cn(
          'px-3 py-1.5 rounded-full text-xs font-mono transition-colors',
          !activeTag
            ? 'bg-ink text-parchment'
            : 'bg-clay-light/50 text-clay-dark hover:bg-clay-light'
        )}
      >
        সব
      </button>
      {ALL_TAGS.map((tag) => (
        <button
          key={tag}
          onClick={() => handleTagClick(tag)}
          className={cn(
            'px-3 py-1.5 rounded-full text-xs font-mono transition-colors',
            activeTag === tag
              ? 'bg-ink text-parchment'
              : 'bg-clay-light/50 text-clay-dark hover:bg-clay-light'
          )}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

export function TagFilter() {
  return (
    <Suspense fallback={<div className="h-8 bg-clay-light/30 rounded-full w-full animate-pulse" />}>
      <TagFilterInner />
    </Suspense>
  );
}
