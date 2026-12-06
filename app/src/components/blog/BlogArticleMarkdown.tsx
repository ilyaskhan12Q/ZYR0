import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BlogCodeBlock } from '@/components/blog/BlogCodeBlock';

function headingId(children: React.ReactNode): string {
  return String(children || '')
    .replace(/[*_`]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-');
}

/**
 * The public article renderer. The admin preview imports this too, so the two
 * cannot drift apart.
 */
export function BlogArticleMarkdown({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 id={headingId(children)} className="scroll-mt-24 text-2xl sm:text-3xl font-heading font-bold text-foreground mt-10 mb-4 pb-2 border-b border-border/50">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 id={headingId(children)} className="scroll-mt-24 text-xl sm:text-2xl font-heading font-bold text-foreground mt-9 mb-3">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 id={headingId(children)} className="scroll-mt-24 text-lg sm:text-xl font-heading font-semibold text-foreground mt-7 mb-2">
            {children}
          </h3>
        ),
        // whitespace-pre-line keeps single author newlines visible.
        // shortcut: visual-only breaks, upgrade to remark-breaks if breaks must exist in the AST.
        p: ({ children }) => (
          <p className="text-base sm:text-[17px] leading-[1.75] text-foreground/90 font-sans my-4 whitespace-pre-line">
            {children}
          </p>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-outside pl-6 space-y-1.5 my-5 text-foreground/90 font-sans">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-outside pl-6 space-y-1.5 my-5 text-foreground/90 font-sans">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="text-base sm:text-[17px] leading-[1.7] text-foreground/90 whitespace-pre-line">
            {children}
          </li>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-primary pl-5 italic text-muted-foreground my-6 font-serif text-lg">
            {children}
          </blockquote>
        ),
        code: ({ children, className }) =>
          !className ? (
            <code className="px-1.5 py-0.5 rounded-md bg-muted font-mono text-xs font-medium text-foreground border border-border/60">
              {children}
            </code>
          ) : (
            <BlogCodeBlock className={className}>{children}</BlogCodeBlock>
          ),
        table: ({ children }) => (
          <div className="overflow-x-auto my-6 border border-border/80 rounded-xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">{children}</table>
          </div>
        ),
        th: ({ children }) => (
          <th className="border-b border-border bg-muted/50 p-3 font-semibold text-foreground">{children}</th>
        ),
        td: ({ children }) => (
          <td className="border-b border-border/40 p-3 text-muted-foreground">{children}</td>
        ),
        img: ({ src, alt }) => (
          <figure className="my-8 rounded-xl overflow-hidden border border-border/80 bg-muted/10">
            <img src={src} alt={alt || ''} className="w-full h-auto object-cover" />
            {alt && (
              <figcaption className="p-2.5 text-center text-xs text-muted-foreground font-mono border-t border-border/40">
                {alt}
              </figcaption>
            )}
          </figure>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            className="text-primary underline underline-offset-2 hover:text-foreground transition-colors"
            {...(/^https?:\/\//i.test(href || '') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {children}
          </a>
        ),
        hr: () => <hr className="my-8 border-border/70" />,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
