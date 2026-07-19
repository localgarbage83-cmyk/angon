import { Suspense } from 'react';
import { getAllPosts } from '@/lib/content';
import { PostCard } from '@/components/PostCard';
import { TagFilter } from '@/components/TagFilter';

export default function TravelPage() {
  const allPosts = getAllPosts('travel');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h1 className="font-bengali text-3xl sm:text-4xl font-bold text-ink mb-2">
          ভ্রমণ
        </h1>
        <p className="text-sm text-clay-dark font-mono">
          Eco-tourism guides and trip reports across Bengal
        </p>
      </header>

      <TagFilter />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {allPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {allPosts.length === 0 && (
        <div className="text-center py-16">
          <p className="font-bengali text-ink/50 text-lg">
            এখনো কোনো ভ্রমণ লেখা যোগ করা হয়নি।
          </p>
          <p className="text-sm text-clay-dark font-mono mt-2">
            No travel posts yet. Check back soon.
          </p>
        </div>
      )}
    </div>
  );
}
