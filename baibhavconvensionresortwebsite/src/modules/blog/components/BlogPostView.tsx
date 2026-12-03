import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Seo } from '@/seo';
import { Breadcrumb } from '@/shared';
import { FaqSection } from '@/shared';
import styles from '@/styles/BlogPage.module.scss';
import { BLOG_FAQS } from '@/shared';
import { SITE } from '@/config';
import { trackEvent } from '@/services/analytics';
import { createBreadcrumbSchema, createFaqSchema } from '@/seo';
import type { ApiBlogPost } from '@/services/blog';

interface BlogPostViewProps {
  post: ApiBlogPost;
}

function formatDate(dateStr?: string | null): { display: string; iso: string } | null {
  if (!dateStr) return null;
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return null;
  const d = new Date(parsed);
  return {
    display: d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    iso: d.toISOString(),
  };
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({ post }) => {
  const canonicalUrl =
    post.seo?.canonicalUrl || `${SITE.domain}/blog/${post.slug}`;
  const coverImage = post.seo?.ogImage || post.coverImageUrl || SITE.ogImage;
  const dateInfo = formatDate(post.publishedAt);

  const blogPostingSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    author: {
      '@type': 'Organization',
      name: post.authorName || SITE.name,
      url: SITE.domain,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.domain,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.domain}/images/baibhablogo-sm.webp`,
      },
    },
    image: coverImage.startsWith('http') ? coverImage : `${SITE.domain}${encodeURI(coverImage)}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  if (dateInfo) {
    blogPostingSchema.datePublished = dateInfo.iso;
    blogPostingSchema.dateModified = dateInfo.iso;
  }

  const jsonLd = [
    createBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blog' },
      { name: post.title, url: `/blog/${post.slug}` },
    ]),
    blogPostingSchema,
    createFaqSchema(BLOG_FAQS),
  ];

  return (
    <>
      <Seo
        title={post.seo?.metaTitle || post.title}
        description={post.seo?.metaDescription || post.excerpt}
        canonicalUrl={canonicalUrl}
        image={coverImage}
        imageAlt={post.coverImageAlt || `${post.title} - Baibhab Resorts Bhubaneswar`}
        path={`/blog/${post.slug}`}
        type="article"
        jsonLd={jsonLd}
      />
      <div className="container" style={{ paddingTop: 96 }}>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: post.title },
          ]}
        />
      </div>

      <article className={`${styles.article} container`} style={{ marginTop: 32, marginBottom: 96 }}>
        <div data-reveal>
          <h1 className="h2" style={{ marginBottom: 16 }}>{post.title}</h1>
          <div className={styles.articleMeta}>
            {dateInfo && (
              <>
                <time dateTime={dateInfo.iso}>{dateInfo.display}</time>
                <span>|</span>
              </>
            )}
            <span>{post.authorName || SITE.name}</span>
            {typeof post.readTime === 'number' && post.readTime > 0 && (
              <>
                <span>|</span>
                <span>{post.readTime} min read</span>
              </>
            )}
          </div>

          {post.coverImageUrl && (
            <Image
              src={post.coverImageUrl}
              alt={post.coverImageAlt || `${post.title} at Baibhab Resorts & Conventions`}
              width={1600}
              height={1040}
              sizes="(max-width: 768px) 100vw, 760px"
              style={{ width: '100%', height: 'auto', borderRadius: 16, marginBottom: 48 }}
              priority
            />
          )}
        </div>

        <div
          className={styles.articleContent}
          data-reveal
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {/* Cross-Link Conversion Row */}
        <div className={styles.ctaRow} style={{ marginTop: 48 }} data-reveal>
          <a
            href={SITE.bookingEngine}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={() =>
              trackEvent('booking_click', {
                link_location: 'blog_post_cta',
                destination_url: SITE.bookingEngine,
              })
            }
          >
            Book a Room
          </a>
          <Link href="/contact?inquiry=Banquets+%2F+Events" className="btn btn-outline">
            Send an Event Inquiry
          </Link>
          <Link href="/blog" className="btn btn-outline">
            Back to All Stories
          </Link>
        </div>
      </article>

      <FaqSection
        items={BLOG_FAQS}
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        subtitle="Quick answers about Baibhab Resorts near Phulnakhara and Nakhara."
      />
    </>
  );
};

export default BlogPostView;
