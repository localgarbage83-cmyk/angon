"use client";

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { cn } from '@/lib/utils';

interface MarkdownContentProps {
  content: string;
  className?: string;
  isArtist?: boolean;
}

export function MarkdownContent({ content, className, isArtist = false }: MarkdownContentProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      className={cn(
        'prose-bengali',
        isArtist && 'artist-prose',
        className
      )}
      components={{
        h2: ({ children }) => (
          <h2 className="font-bengali text-2xl font-bold text-ink mt-8 mb-4 border-b border-clay-light pb-2">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="font-bengali text-xl font-semibold text-ink mt-6 mb-3">
            {children}
          </h3>
        ),
        p: ({ children }) => (
          <p className="font-bengali text-ink/80 leading-relaxed-bengali mb-4">
            {children}
          </p>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-3 border-clay pl-4 italic text-clay-dark my-6">
            {children}
          </blockquote>
        ),
        ul: ({ children }) => (
          <ul className="list-disc pl-6 my-4 space-y-2">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal pl-6 my-4 space-y-2">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="font-bengali text-ink/80">
            {children}
          </li>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            className="text-terracotta underline underline-offset-3 decoration-terracotta-light hover:text-terracotta-dark transition-colors"
            target={href?.startsWith('http') ? '_blank' : undefined}
            rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            {children}
          </a>
        ),
        hr: () => <hr className="border-clay-light my-8" />,
        pre: ({ children }) => (
          <pre className="bg-ink text-parchment p-4 rounded-lg overflow-x-auto text-sm font-mono my-4">
            {children}
          </pre>
        ),
        code: ({ children }) => (
          <code className="bg-clay-light text-ink px-1.5 py-0.5 rounded text-sm font-mono">
            {children}
          </code>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
