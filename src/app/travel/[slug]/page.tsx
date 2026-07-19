import { notFound } from 'next/navigation';
import { getPostBySlug, getAllSlugs } from '@/lib/content';
import { MarkdownContent } from '@/components/MarkdownContent';
import { Tag, Calendar, Leaf } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export async function generateStaticParams() {
  const slugs = getAllSlugs('travel');
  return slugs.map((slug) => ({ slug }));
}

export default function TravelDetailPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug('travel', params.slug);
  if (!post) return notFound();

  const { frontmatter, content } = post;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8 pb-8 border-b border-clay-light">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {frontmatter.postType === 'trip-report' && (
            <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-moss/10 text-moss">
              Trip Report
            </span>
          )}
          {frontmatter.sustainabilityNote && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono bg-moss/10 text-moss">
              <Leaf size={11} />
              Eco
            </span>
          )}
        </div>
        <h1 className="font-bengali text-3xl sm:text-4xl font-bold text-ink mb-3">
          {frontmatter.title}
        </h1>
        <p className="font-bengali text-ink/70 text-lg leading-relaxed mb-4">
          {frontmatter.excerpt}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-clay-dark font-mono">
          {frontmatter.date && (
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {formatDate(frontmatter.date)}
            </span>
          )}
          {frontmatter.tags && frontmatter.tags.length > 0 && (
            <span className="flex items-center gap-1.5">
              <Tag size={14} />
              {frontmatter.tags.join(', ')}
            </span>
          )}
        </div>
        {frontmatter.sustainabilityNote && (
          <div className="mt-4 p-4 rounded-lg bg-moss/5 border border-moss/20">
            <p className="font-bengali text-sm text-moss-dark leading-relaxed">
              <span className="font-semibold">সustainability Note:</span>{' '}
              {frontmatter.sustainabilityNote}
            </p>
          </div>
        )}
      </header>

      <MarkdownContent content={content} />
    </article>
  );
}
