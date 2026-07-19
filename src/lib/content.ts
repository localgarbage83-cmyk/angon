import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Category, Post, PostFrontmatter } from '@/types';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function parseFrontmatter(data: Record<string, unknown>): PostFrontmatter {
  return {
    title: String(data.title ?? ''),
    date: data.date ? String(data.date) : undefined,
    excerpt: String(data.excerpt ?? ''),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined,
    postType: data.postType as 'trip-report' | 'destination-guide' | undefined,
    sustainabilityNote: data.sustainabilityNote ? String(data.sustainabilityNote) : undefined,
    youtubeUrl: data.youtubeUrl ? String(data.youtubeUrl) : undefined,
    era: data.era ? String(data.era) : undefined,
    tradition: data.tradition ? String(data.tradition) : undefined,
    region: data.region ? String(data.region) : undefined,
  };
}

export function getAllPosts(category: Category): Post[] {
  const dir = path.join(CONTENT_DIR, category);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, '');
    const fullPath = path.join(dir, file);
    const raw = fs.readFileSync(fullPath, 'utf-8');
    const { data, content } = matter(raw);

    return {
      slug,
      category,
      frontmatter: parseFrontmatter(data),
      content,
    };
  });

  // Sort by date descending; skip date sort for guidelines
  if (category !== 'guidelines') {
    posts.sort((a, b) => {
      const da = a.frontmatter.date ? new Date(a.frontmatter.date).getTime() : 0;
      const db = b.frontmatter.date ? new Date(b.frontmatter.date).getTime() : 0;
      return db - da;
    });
  }

  return posts;
}

export function getPostBySlug(category: Category, slug: string): Post | null {
  const dir = path.join(CONTENT_DIR, category);
  const fullPath = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, 'utf-8');
  const { data, content } = matter(raw);

  return {
    slug,
    category,
    frontmatter: parseFrontmatter(data),
    content,
  };
}

export function getAllSlugs(category: Category): string[] {
  const dir = path.join(CONTENT_DIR, category);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
}

export function getAllPostsAcrossCategories(): Post[] {
  const categories: Category[] = ['travel', 'food', 'artists', 'lessons', 'guidelines'];
  return categories.flatMap((cat) => getAllPosts(cat));
}

export function getFeaturedPosts(limit = 6): Post[] {
  return getAllPostsAcrossCategories()
    .filter((p) => p.frontmatter.date)
    .sort((a, b) => {
      const da = a.frontmatter.date ? new Date(a.frontmatter.date).getTime() : 0;
      const db = b.frontmatter.date ? new Date(b.frontmatter.date).getTime() : 0;
      return db - da;
    })
    .slice(0, limit);
}
