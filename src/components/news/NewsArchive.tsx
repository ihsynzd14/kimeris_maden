"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import StrataField from "@/components/ui/StrataField";
import type { PublicPost } from "@/lib/posts";
import Reveal from "./Reveal";

export type NewsPost = PublicPost & { dateLabel: string };

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

function fold(value: string) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="8.5" cy="8.5" r="5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="m12.3 12.3 4.2 4.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="m5.5 5.5 9 9m0-9-9 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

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

function BlogCard({
  post,
  index,
  delay,
}: {
  post: NewsPost;
  index: number;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        href={`/news/${post.slug}`}
        className={`group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-hairline bg-paper transition-[border-color,box-shadow,transform] duration-700 ${EASE} hover:-translate-y-1 hover:border-seam/30 hover:shadow-[0_30px_70px_-55px_rgba(23,19,16,0.45)]`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
          <CoverMedia
            post={post}
            className={`h-full w-full object-cover transition-transform duration-[1100ms] ${EASE} group-hover:scale-[1.05]`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-strong/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-paper/20 bg-paper/90 px-3 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.16em] text-ink">
            {post.category}
          </span>
          <span className="absolute bottom-4 right-4 font-display text-[10px] font-medium uppercase tracking-[0.16em] text-paper/70">
            {String(index + 2).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            <time dateTime={post.published_at ?? post.created_at}>
              {post.dateLabel}
            </time>
          </div>

          <h3
            className={`mt-3 font-editorial text-[clamp(1.4rem,2vw,1.8rem)] leading-[1.02] tracking-[-0.03em] text-ink transition-colors duration-500 ${EASE} group-hover:text-seam`}
          >
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted">
              {post.excerpt}
            </p>
          )}

          <span className="mt-auto flex items-center justify-between gap-4 border-t border-hairline pt-5">
            <span className="font-display text-[11px] font-semibold text-ink transition-colors duration-500 group-hover:text-seam">
              Yazıyı oku
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink transition-[transform,background-color,color,border-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
              <ArrowIcon className="h-3 w-3" />
            </span>
          </span>
        </div>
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

function NoResults({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const term = query.trim();

  return (
    <Reveal className="mt-10">
      <div className="rounded-[2rem] border border-hairline bg-paper px-6 py-16 text-center">
        <p className="font-editorial text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.03em] text-ink">
          Sonuç bulunamadı.
        </p>
        <p className="mx-auto mt-4 max-w-[52ch] text-sm leading-relaxed text-muted">
          {term
            ? `"${term}" için eşleşen bir kayıt yok. Farklı bir kelime deneyin veya kategori filtresini kaldırın.`
            : "Bu kategoride yayımlanmış kayıt yok. Tüm kayıtları görüntüleyebilirsiniz."}
        </p>
        <button
          type="button"
          onClick={onClear}
          className={`mt-7 inline-flex min-h-11 items-center rounded-full border border-hairline bg-paper px-5 font-display text-xs font-semibold text-ink transition-[border-color,background-color,color] duration-500 ${EASE} hover:border-seam/40 hover:bg-canvas hover:text-seam`}
        >
          Filtreleri temizle
        </button>
      </div>
    </Reveal>
  );
}

export default function NewsArchive({ posts }: { posts: NewsPost[] }) {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((post) => post.category).filter(Boolean)),
    );
    return ["Tümü", ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    const term = fold(query.trim());

    return posts.filter((post) => {
      const inCategory =
        activeCategory === "Tümü" || post.category === activeCategory;
      if (!inCategory) return false;
      if (!term) return true;

      return fold(
        `${post.title} ${post.excerpt} ${post.category} ${post.dateLabel}`,
      ).includes(term);
    });
  }, [activeCategory, posts, query]);

  const clearFilters = () => {
    setQuery("");
    setActiveCategory("Tümü");
    searchRef.current?.focus();
  };

  const [featured, ...rest] = filtered;

  return (
    <div>
      <Reveal>
        <div className="mt-12 border-y border-hairline py-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <form
              role="search"
              onSubmit={(event) => event.preventDefault()}
              className="relative w-full max-w-xl"
            >
              <label htmlFor="news-search" className="sr-only">
                Haberlerde ara
              </label>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
              <input
                ref={searchRef}
                id="news-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Başlık, kategori veya kelime ara"
                autoComplete="off"
                className="min-h-12 w-full appearance-none rounded-full border border-hairline bg-paper py-3 pl-11 pr-12 text-sm text-ink outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-soft focus:border-seam focus:bg-paper focus:ring-2 focus:ring-seam/10 [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchRef.current?.focus();
                  }}
                  aria-label="Aramayı temizle"
                  className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-canvas hover:text-ink"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </form>

            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="shrink-0 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-soft"
            >
              {query.trim()
                ? `Arama sonucu: ${filtered.length} kayıt`
                : `${filtered.length} kayıt`}
            </p>
          </div>

          <div
            className="mt-4 flex flex-wrap gap-2"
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
                  className={`min-h-11 rounded-full border px-4 font-display text-[11px] font-semibold uppercase tracking-[0.14em] transition-[background-color,color,border-color,transform] duration-500 ${EASE} active:scale-[0.97] ${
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
        </div>
      </Reveal>

      {posts.length === 0 ? (
        <EmptyArchive />
      ) : filtered.length === 0 ? (
        <NoResults query={query} onClear={clearFilters} />
      ) : (
        <>
          {featured && <FeaturedPost key={featured.id} post={featured} />}

          {rest.length > 0 && (
            <div className="mt-16 lg:mt-20">
              <Reveal>
                <div className="flex items-end justify-between gap-6 border-b border-hairline pb-5">
                  <div>
                    <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-seam">
                      Arşiv akışı
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl leading-none tracking-[-0.03em] text-ink sm:text-4xl">
                      Diğer blog yazıları
                    </h3>
                  </div>
                  <span className="font-editorial text-lg italic text-soft">
                    {String(rest.length).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {rest.map((post, index) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    index={index}
                    delay={(index % 2) * 80}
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
