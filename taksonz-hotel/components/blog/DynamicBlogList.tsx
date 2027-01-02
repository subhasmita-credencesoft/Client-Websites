"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Calendar, Clock, X } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPost } from "@/data/blogs";
import { fetchBookOneBlogs } from "@/lib/api/bookoneBlogs";
import styles from "@/app/blog/blog.module.scss";

interface Props {
  initialBlogs: BlogPost[];
}

function toTimestamp(dateStr: string): number {
  const n = Date.parse(dateStr);
  return Number.isNaN(n) ? 0 : n;
}

export function DynamicBlogList({ initialBlogs }: Props) {
  const [posts, setPosts] = useState<BlogPost[]>(initialBlogs);
  const [activeLivePost, setActiveLivePost] = useState<BlogPost | null>(null);

  // Slugs that have pre-rendered static HTML files in out/blog/<slug>/
  const builtSlugs = useMemo(() => new Set(initialBlogs.map((p) => p.slug)), [initialBlogs]);

  useEffect(() => {
    let active = true;

    fetchBookOneBlogs()
      .then((livePosts) => {
        if (!active || livePosts.length === 0) return;
        const liveSlugs = new Set(livePosts.map((p) => p.slug));
        const merged = [
          ...livePosts,
          ...initialBlogs.filter((p) => !liveSlugs.has(p.slug)),
        ].sort((a, b) => toTimestamp(b.publishedAt) - toTimestamp(a.publishedAt));
        setPosts(merged);
      })
      .catch(() => {
        // Keep pre-rendered / seeded posts if the API is blocked or unreachable
      });

    return () => {
      active = false;
    };
  }, [initialBlogs]);

  useEffect(() => {
    if (!activeLivePost) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLivePost(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [activeLivePost]);

  const featured = posts[0];
  const rest = posts.slice(1);

  const renderPostLink = (post: BlogPost, className: string | undefined, children: React.ReactNode) => {
    if (builtSlugs.has(post.slug)) {
      return (
        <Link href={`/blog/${post.slug}`} className={className}>
          {children}
        </Link>
      );
    }
    return (
      <button type="button" className={className} onClick={() => setActiveLivePost(post)}>
        {children}
      </button>
    );
  };

  return (
    <>
      {featured && (
        <Reveal className={styles.featuredCard}>
          <div className={styles.featuredMedia}>
            <Photo
              src={featured.image}
              alt={featured.title}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <span className={styles.categoryBadge}>{featured.category}</span>
          </div>
          <div className={styles.featuredBody}>
            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <Calendar size={14} aria-hidden />
                <time dateTime={featured.publishedAt}>
                  {new Date(featured.publishedAt).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </span>
              <span className={styles.metaItem}>
                <Clock size={14} aria-hidden />
                <span>{featured.readingTime}</span>
              </span>
            </div>
            <h2>{renderPostLink(featured, styles.featuredTitle, featured.title)}</h2>
            <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
            {renderPostLink(
              featured,
              styles.readMore,
              <>
                <span>Read full guide</span>
                <ArrowRight size={16} aria-hidden />
              </>
            )}
          </div>
        </Reveal>
      )}

      <div style={{ height: "3.5rem" }} />

      <div className={styles.gridHeader}>
        <h2 className={styles.gridTitle}>All Guides &amp; Local Insights</h2>
        <p className={styles.gridSub}>
          Latest announcements, travel guides, events, food, and culture in Ludhiana.
        </p>
      </div>

      <div className={styles.grid}>
        {rest.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.06} className={styles.card}>
            {builtSlugs.has(post.slug) ? (
              <Link href={`/blog/${post.slug}`} className={styles.mediaLink} tabIndex={-1} aria-hidden>
                <div className={styles.media}>
                  <Photo src={post.image} alt="" decorative sizes="(min-width: 768px) 33vw, 100vw" />
                  <span className={styles.categoryBadge}>{post.category}</span>
                </div>
              </Link>
            ) : (
              <button
                type="button"
                className={styles.mediaLink}
                tabIndex={-1}
                aria-hidden
                onClick={() => setActiveLivePost(post)}
              >
                <div className={styles.media}>
                  <Photo src={post.image} alt="" decorative sizes="(min-width: 768px) 33vw, 100vw" />
                  <span className={styles.categoryBadge}>{post.category}</span>
                </div>
              </button>
            )}
            <div className={styles.cardBody}>
              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <Calendar size={13} aria-hidden />
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </span>
                <span className={styles.metaItem}>
                  <Clock size={13} aria-hidden />
                  <span>{post.readingTime}</span>
                </span>
              </div>
              <h3>{renderPostLink(post, styles.cardTitle, post.title)}</h3>
              <p className={styles.cardExcerpt}>{post.excerpt}</p>
              {renderPostLink(
                post,
                styles.cardLink,
                <>
                  <span>Read article</span>
                  <ArrowRight size={14} aria-hidden />
                </>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Live Article Reader Modal for brand-new BookOne posts published after static export */}
      {activeLivePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLivePost.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLivePost(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 960,
            background: "rgba(16, 15, 13, 0.78)",
            backdropFilter: "blur(6px)",
            display: "grid",
            placeItems: "center",
            padding: "1rem",
          }}
        >
          <article
            style={{
              width: "100%",
              maxWidth: "780px",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "var(--white)",
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
              boxShadow: "0 32px 80px -20px rgba(0,0,0,0.55)",
              position: "relative",
            }}
          >
            <button
              type="button"
              aria-label="Close article"
              onClick={() => setActiveLivePost(null)}
              style={{
                position: "sticky",
                top: "0.75rem",
                float: "right",
                margin: "0.75rem 0.75rem -2.75rem 0",
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "rgba(32,32,32,0.85)",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                zIndex: 2,
              }}
            >
              <X size={18} />
            </button>
            <div style={{ position: "relative", aspectRatio: "16 / 9", background: "#2b1f16" }}>
              <Photo src={activeLivePost.image} alt={activeLivePost.title} sizes="780px" />
            </div>
            <div style={{ padding: "clamp(1.5rem, 3vw, 2.25rem)", display: "grid", gap: "1rem" }}>
              <div className={styles.metaRow}>
                <span>{activeLivePost.category}</span>
                <span>{activeLivePost.readingTime}</span>
                <time dateTime={activeLivePost.publishedAt}>
                  {new Date(activeLivePost.publishedAt).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </div>
              <h2 style={{ fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2.15rem)" }}>
                {activeLivePost.title}
              </h2>
              {activeLivePost.htmlContent ? (
                <div
                  className="prose"
                  dangerouslySetInnerHTML={{ __html: activeLivePost.htmlContent }}
                />
              ) : (
                <p>{activeLivePost.excerpt}</p>
              )}
            </div>
          </article>
        </div>
      )}
    </>
  );
}
