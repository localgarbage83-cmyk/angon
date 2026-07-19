import { getAllPosts } from '@/lib/content';
import { PostCard } from '@/components/PostCard';

export default function ArtistsPage() {
  const posts = getAllPosts('artists');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h1 className="font-bengali text-3xl sm:text-4xl font-bold text-ink mb-2">
          শিল্পী সংরক্ষণাগার
        </h1>
        <p className="text-sm text-clay-dark font-mono">
          Folk artist biographies, lyrics, and commentary
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-16">
          <p className="font-bengali text-ink/50 text-lg">
            এখনো কোনো শিল্পীর প্রোফাইল যোগ করা হয়নি।
          </p>
          <p className="text-sm text-clay-dark font-mono mt-2">
            No artist profiles yet. Check back soon.
          </p>
        </div>
      )}
    </div>
  );
}
