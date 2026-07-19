import { notFound } from 'next/navigation';
import { getPostBySlug, getAllSlugs } from '@/lib/content';
import { MarkdownContent } from '@/components/MarkdownContent';
import { Music, MapPin, Clock } from 'lucide-react';

export async function generateStaticParams() {
  const slugs = getAllSlugs('artists');
  return slugs.map((slug) => ({ slug }));
}

export default function ArtistDetailPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug('artists', params.slug);
  if (!post) return notFound();

  const { frontmatter, content } = post;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10 pb-8 border-b border-clay-light">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {frontmatter.tradition && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-terracotta/10 text-terracotta">
              <Music size={11} />
              {frontmatter.tradition}
            </span>
          )}
          {frontmatter.region && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-moss/10 text-moss">
              <MapPin size={11} />
              {frontmatter.region}
            </span>
          )}
          {frontmatter.era && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-clay-light/80 text-clay-dark">
              <Clock size={11} />
              {frontmatter.era}
            </span>
          )}
        </div>
        <h1 className="font-bengali text-4xl sm:text-5xl font-bold text-ink mb-4">
          {frontmatter.title}
        </h1>
        <p className="font-bengali text-ink/70 text-lg leading-relaxed">
          {frontmatter.excerpt}
        </p>
      </header>

      <MarkdownContent content={content} isArtist />
    </article>
  );
}
