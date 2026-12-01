import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import ArticleBody from "@/components/news/ArticleBody";
import Reveal from "@/components/news/Reveal";
import GeologyPlate from "@/components/ui/GeologyPlate";
import {
  formatPostDate,
  getPublishedPostBySlug,
  getReadingMinutes,
} from "@/lib/posts";

type Params = { params: Promise<{ slug: string }> };

export const instant = false;

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

function ArrowLeft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 10H4m0 0 5-5m-5 5 5 5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 15 15 5M7 5h8v8"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return {
      title: "Haber bulunamadı",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: post.title,
    description: post.excerpt || undefined,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.published_at ?? post.created_at,
      modifiedTime: post.updated_at,
      images: post.cover_image_url ? [{ url: post.cover_image_url }] : undefined,
    },
  };
}

export default async function NewsArticlePage({ params }: Params) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) notFound();

  const dateLabel = formatPostDate(post.published_at ?? post.created_at);
  const readingMinutes = getReadingMinutes(post.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.published_at ?? post.created_at,
    dateModified: post.updated_at,
    articleSection: post.category,
    image: post.cover_image_url ? [post.cover_image_url] : undefined,
    publisher: {
      "@type": "Organization",
      name: "KIMERIS MADEN",
    },
  };

  return (
    <>
      <SiteHeader />

      <main id="main" className="news-surface">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <article>
          <header className="relative border-b border-hairline bg-paper">
            <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-12 lg:px-12 lg:pb-32 lg:pt-16">
              <div className="news-rise news-rise-1 flex items-center justify-between gap-6 border-b border-hairline pb-6">
                <Link
                  href="/news"
                  className={`group inline-flex items-center gap-2 font-display text-xs font-semibold text-muted transition-colors duration-500 ${EASE} hover:text-seam`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-paper transition-[transform,background-color,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-x-0.5 group-hover:bg-seam group-hover:text-paper">
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </span>
                  Haberler
                </Link>

                <span className="font-display text-[10px] font-medium uppercase tracking-[0.2em] text-soft">
                  Arşiv / {post.category}
                </span>
              </div>

              <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:gap-16">
                <div className="min-w-0">
                  <div className="news-rise news-rise-2 flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    <span className="rounded-full border border-hairline bg-paper px-3 py-1.5 text-seam">
                      {post.category}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-seam" aria-hidden="true" />
                    <time dateTime={post.published_at ?? post.created_at}>
                      {dateLabel}
                    </time>
                    <span className="h-1 w-1 rounded-full bg-soft" aria-hidden="true" />
                    <span>{readingMinutes} dk okuma</span>
                  </div>

                  <h1 className="news-rise news-rise-3 mt-8 font-editorial text-[clamp(2.8rem,5.8vw,5.8rem)] font-normal leading-[0.94] tracking-[-0.045em] text-ink">
                    {post.title}
                  </h1>
                </div>

                {post.excerpt && (
                  <p className="news-rise news-rise-4 max-w-[38ch] border-l border-seam/30 pl-5 text-sm leading-[1.9] text-muted lg:justify-self-end">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </div>
          </header>

          <div className="relative z-10 mx-auto -mt-12 w-full max-w-6xl px-6 lg:-mt-16 lg:px-12">
            <Reveal>
              <figure className="rounded-[2rem] bg-ink/[0.04] p-1.5 ring-1 ring-ink/[0.06]">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[calc(2rem-0.375rem)] bg-ink-strong sm:aspect-[16/8]">
                  {post.cover_image_url ? (
                    // Supabase storage URL; remote patterns are not configured.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image_url}
                      alt={`${post.title} kapak görseli`}
                      fetchPriority="high"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <GeologyPlate className="absolute inset-0 h-full w-full opacity-80" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-strong/80 via-transparent to-ink-strong/20" />
                      <div className="absolute inset-0 flex flex-col justify-between p-7 sm:p-10">
                        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-paper/60">
                          KIMERIS / Journal
                        </span>
                        <span className="font-editorial text-5xl text-paper/80 sm:text-7xl">
                          {post.category}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                {post.cover_image_url && (
                  <figcaption className="flex items-center justify-between gap-4 px-4 pb-3 pt-4 font-display text-[10px] font-medium uppercase tracking-[0.16em] text-soft sm:px-5">
                    <span>KIMERIS MADEN / Haber arşivi</span>
                    <span>{post.category}</span>
                  </figcaption>
                )}
              </figure>
            </Reveal>
          </div>

          <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start lg:gap-20">
              <div className="mx-auto w-full max-w-[760px] lg:mx-0">
                {post.content ? (
                  <ArticleBody content={post.content} />
                ) : (
                  <p className="text-base leading-[1.9] text-muted">
                    Bu yayının içeriği yakında eklenecek.
                  </p>
                )}

                <div className="mt-16 flex flex-col gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href="/news"
                    className={`group inline-flex items-center gap-3 font-display text-sm font-semibold text-ink transition-colors duration-500 ${EASE} hover:text-seam`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-paper transition-[transform,background-color,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-x-0.5 group-hover:bg-seam group-hover:text-paper">
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </span>
                    Tüm haberlere dön
                  </Link>

                  <p className="font-display text-[10px] font-medium uppercase tracking-[0.18em] text-soft">
                    KIMERIS MADEN / {post.category}
                  </p>
                </div>
              </div>

              <aside className="hidden lg:sticky lg:top-28 lg:block">
                <div className="border-t border-hairline pt-5">
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-seam">
                    Yayın bilgisi
                  </p>

                  <dl className="mt-6 flex flex-col gap-5">
                    <div>
                      <dt className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-soft">
                        Kategori
                      </dt>
                      <dd className="mt-1 font-display text-sm font-medium text-ink">
                        {post.category}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-soft">
                        Yayın tarihi
                      </dt>
                      <dd className="mt-1 font-display text-sm font-medium text-ink">
                        {dateLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-soft">
                        Okuma süresi
                      </dt>
                      <dd className="mt-1 font-display text-sm font-medium text-ink">
                        {readingMinutes} dakika
                      </dd>
                    </div>
                  </dl>
                </div>

                <Link
                  href="/news"
                  className={`group mt-9 inline-flex items-center gap-3 font-display text-xs font-semibold text-ink transition-colors duration-500 ${EASE} hover:text-seam`}
                >
                  Arşivi görüntüle
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-ink/[0.04] transition-[transform,background-color,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-seam group-hover:text-paper">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </aside>
            </div>
          </div>
        </article>

        <section className="border-t border-hairline bg-canvas/60">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-6 py-16 md:flex-row md:items-end md:justify-between lg:px-12 lg:py-20">
            <p className="max-w-[38ch] font-editorial text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.03em] text-ink">
              Arşivdeki diğer kayıtlara göz atın.
            </p>
            <Link
              href="/news"
              className={`group inline-flex items-center gap-4 self-start rounded-full border border-hairline bg-paper py-2 pl-6 pr-2 font-display text-sm font-semibold text-ink transition-[transform,background-color,border-color] duration-700 ${EASE} hover:border-seam/30 hover:bg-canvas active:scale-[0.98] md:self-auto`}
            >
              Tüm haberler
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
