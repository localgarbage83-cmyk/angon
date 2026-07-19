import { notFound } from 'next/navigation';
import { getPostBySlug, getAllSlugs } from '@/lib/content';
import { MarkdownContent } from '@/components/MarkdownContent';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { Calendar, Tag, Video } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export async function generateStaticParams() {
  const slugs = getAllSlugs('lessons');
  return slugs.map((slug) => ({ slug }));
}

export default function LessonDetailPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug('lessons', params.slug);
  if (!post) return notFound();

  const { frontmatter, content } = post;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8 pb-8 border-b border-clay-light">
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
          {frontmatter.youtubeUrl && (
            <span className="flex items-center gap-1.5 text-terracotta">
              <Video size={14} />
              Video lesson
            </span>
          )}
        </div>
      </header>

      {frontmatter.youtubeUrl && (
        <YouTubeEmbed url={frontmatter.youtubeUrl} />
      )}

      <MarkdownContent content={content} />
    </article>
  );
}
