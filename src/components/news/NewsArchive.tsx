"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import StrataField from "@/components/ui/StrataField";
import type { PublicPost } from "@/lib/posts";
import Reveal from "./Reveal";

export type NewsPost = PublicPost & { dateLabel: string };

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

function ArrowIcon({ className }: { className?: string }) {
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

function ArrowChip({ label }: { label: string }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-ink/[0.04] text-ink transition-[transform,background-color,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:bg-seam group-hover:text-paper">
      <ArrowIcon className="h-3.5 w-3.5" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

function CoverMedia({
  post,
  className,
  eager = false,
}: {
  post: NewsPost;
  className?: string;
  eager?: boolean;
}) {
  if (post.cover_image_url) {
    return (
      // Supabase storage URLs are dynamic; next/image remote patterns are not configured.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={post.cover_image_url}
        alt={`${post.title} kapak görseli`}
        loading={eager ? "eager" : "lazy"}
        className={className}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden bg-ink-strong ${className ?? ""}`}>
      <StrataField
        tone="paper"
        className="absolute inset-0 h-full w-full opacity-75"
      />
      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-paper/60">
          KIMERIS / ARŞİV
        </span>
        <span className="font-editorial text-5xl leading-none text-paper/80">
          KM
        </span>
      </div>
    </div>
  );
}

function FeaturedPost({ post }: { post: NewsPost }) {
  return (
    <Reveal className="mt-12">
      <Link
        href={`/news/${post.slug}`}
        className={`group block rounded-[2rem] bg-ink/[0.035] p-1.5 ring-1 ring-ink/[0.06] transition-[transform,box-shadow,background-color] duration-700 ${EASE} hover:-translate-y-1 hover:bg-ink/[0.05] hover:shadow-[0_36px_90px_-48px_rgba(23,19,16,0.45)]`}
      >
        <div className="grid overflow-hidden rounded-[calc(2rem-0.375rem)] bg-paper lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-[580px]">
            <div className="absolute inset-0">
              <CoverMedia
                post={post}
                eager
                className={`h-full w-full object-cover transition-transform duration-[1200ms] ${EASE} group-hover:scale-[1.035]`}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-strong/70 via-ink-strong/5 to-transparent" />

            <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-7 sm:top-7">
              <span className="rounded-full border border-paper/20 bg-paper/90 px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                {post.category}
              </span>
              <span className="rounded-full border border-paper/20 bg-ink/55 px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-paper">
                Öne çıkan
              </span>
            </div>

            <p className="absolute bottom-6 left-5 right-5 font-display text-xs font-medium text-paper/65 sm:left-7 sm:right-7">
              KIMERIS MADEN / HABER ARŞİVİ
            </p>
          </div>

          <div className="relative flex flex-col overflow-hidden p-6 sm:p-9 lg:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 bottom-20 hidden select-none font-editorial text-[13rem] leading-none text-ink/[0.045] lg:block"
            >
              01
            </span>

            <div className="relative z-10 flex items-center justify-between gap-4">
              <time
                dateTime={post.published_at ?? post.created_at}
                className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
              >
                {post.dateLabel}
              </time>
              <span className="font-editorial text-lg italic text-soft">
                No. 01
              </span>
            </div>

            <h2 className="mt-7 font-editorial text-[clamp(2.1rem,4.2vw,4rem)] font-normal leading-[0.96] tracking-[-0.04em] text-ink">
              {post.title}
            </h2>

            <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.85] text-muted">
              {post.excerpt ||
                "Bu yayının ayrıntılarını ve sahadan gelen güncel bilgileri yazının tamamında okuyabilirsiniz."}
            </p>

            <div className="relative z-10 mt-auto flex items-center justify-between gap-4 border-t border-hairline pt-7">
              <span className="inline-flex items-center gap-3 font-display text-sm font-semibold text-ink">
                Yazıyı oku
                <ArrowChip label="Yazıyı oku" />
              </span>
              <span className="font-display text-[10px] font-medium uppercase tracking-[0.2em] text-soft">
                {post.category}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

function ArchiveRow({
  post,
  index,
  delay,
}: {
  post: NewsPost;
  index: number;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <Link
        href={`/news/${post.slug}`}
        className={`group grid items-center gap-5 py-7 md:grid-cols-[56px_minmax(0,1fr)_170px_44px] lg:grid-cols-[76px_minmax(0,1fr)_230px_44px] lg:gap-8 lg:py-9`}
      >
        <span className="hidden font-editorial text-xl italic text-soft md:block">
          {String(index + 2).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span>{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-seam/70" aria-hidden="true" />
            <time dateTime={post.published_at ?? post.created_at}>
              {post.dateLabel}
            </time>
          </div>

          <h3
            className={`mt-2 font-editorial text-[clamp(1.55rem,2.8vw,2.35rem)] leading-[1.02] tracking-[-0.03em] text-ink transition-colors duration-500 ${EASE} group-hover:text-seam`}
          >
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="mt-2 max-w-[70ch] text-[13px] leading-relaxed text-muted line-clamp-2">
              {post.excerpt}
            </p>
          )}
        </div>

        <div className="relative hidden aspect-[16/10] overflow-hidden rounded-[1rem] bg-canvas md:block">
          <CoverMedia
            post={post}
            className={`h-full w-full object-cover transition-transform duration-[1100ms] ${EASE} group-hover:scale-[1.06]`}
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-ink/5" />
        </div>

        <ArrowChip label="Yazıyı oku" />
      </Link>
    </Reveal>
  );
}

function EmptyArchive() {
  return (
    <Reveal className="mt-12">
      <div className="rounded-[2rem] bg-ink/[0.035] p-1.5 ring-1 ring-ink/[0.06]">
        <div className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-ink-strong px-6 py-20 text-center sm:px-12 sm:py-28">
          <StrataField
            tone="paper"
            className="absolute inset-0 h-full w-full opacity-50"
          />
          <div className="relative mx-auto max-w-xl">
            <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-seam-bright">
              Arşiv hazırlanıyor
            </p>
            <h3 className="mt-6 font-editorial text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.04em] text-paper">
              İlk kayıt yolda.
            </h3>
            <p className="mx-auto mt-6 max-w-[44ch] text-sm leading-relaxed text-soft">
              Kurumsal duyurularımız ve proje haberlerimiz yayımlandıkça bu
              arşivde yer alacak. Bu süreçte bize doğrudan ulaşabilirsiniz.
            </p>
            <Link
              href="/contact"
              className={`group mt-8 inline-flex items-center gap-4 rounded-full border border-paper/20 bg-paper py-2 pl-6 pr-2 font-display text-sm font-semibold text-ink transition-[transform,background-color] duration-700 ${EASE} hover:bg-canvas active:scale-[0.98]`}
            >
              İletişime geçin
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowIcon className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function NewsArchive({ posts }: { posts: NewsPost[] }) {
  const [activeCategory, setActiveCategory] = useState("Tümü");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((post) => post.category).filter(Boolean)),
    );
    return ["Tümü", ...unique];
  }, [posts]);

  const filtered = useMemo(
    () =>
      activeCategory === "Tümü"
        ? posts
        : posts.filter((post) => post.category === activeCategory),
    [activeCategory, posts],
  );

  const [featured, ...rest] = filtered;

  return (
    <div>
      <Reveal>
        <div className="mt-12 flex flex-col gap-6 border-t border-hairline pt-6 md:flex-row md:items-center md:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Haber kategorileri"
          >
            {categories.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] transition-[background-color,color,border-color,transform] duration-500 ${EASE} active:scale-[0.97] ${
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-hairline bg-paper/50 text-muted hover:border-seam/40 hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="shrink-0 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-soft"
          >
            {filtered.length} kayıt
          </p>
        </div>
      </Reveal>

      {posts.length === 0 ? (
        <EmptyArchive />
      ) : filtered.length === 0 ? (
        <Reveal className="mt-12">
          <div className="rounded-[2rem] border border-hairline bg-paper px-6 py-16 text-center">
            <p className="font-editorial text-3xl text-ink">
              Bu kategoride kayıt yok.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("Tümü")}
              className="mt-5 rounded-full border border-hairline px-5 py-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-seam/40 hover:text-seam"
            >
              Tüm kayıtları gör
            </button>
          </div>
        </Reveal>
      ) : (
        <>
          {featured && <FeaturedPost key={featured.id} post={featured} />}

          {rest.length > 0 && (
            <div className="mt-20">
              <Reveal>
                <div className="flex items-end justify-between gap-6 border-b border-hairline pb-5">
                  <div>
                    <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-seam">
                      Arşiv akışı
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl leading-none tracking-[-0.03em] text-ink sm:text-4xl">
                      Diğer kayıtlar
                    </h3>
                  </div>
                  <span className="font-editorial text-lg italic text-soft">
                    {String(rest.length).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>

              <div className="divide-y divide-hairline border-b border-hairline">
                {rest.map((post, index) => (
                  <ArchiveRow
                    key={post.id}
                    post={post}
                    index={index}
                    delay={(index % 4) * 70}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
