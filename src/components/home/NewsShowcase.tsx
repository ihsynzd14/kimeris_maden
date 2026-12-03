import Link from "next/link";
import Reveal from "@/components/news/Reveal";
import StrataField from "@/components/ui/StrataField";
import type { PublicPost } from "@/lib/posts";
import { cn } from "@/lib/utils";

export type NewsShowcasePost = PublicPost & { dateLabel: string };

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

function PostImage({
  post,
  className,
  eager = false,
}: {
  post: NewsShowcasePost;
  className?: string;
  eager?: boolean;
}) {
  if (!post.cover_image_url) return null;

  return (
    // Supabase storage URLs are dynamic; next/image remote patterns are not configured.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={post.cover_image_url}
      alt={`${post.title} kapak görseli`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn(
        `h-full w-full object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.03]`,
        className,
      )}
    />
  );
}

function IssueNumber({ value, className }: { value: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none font-display font-extrabold leading-none tracking-[-0.08em] text-transparent",
        className,
      )}
      style={{ WebkitTextStroke: "1px rgba(253,251,247,0.22)" }}
    >
      {value}
    </span>
  );
}

function FeaturedCard({ post, index }: { post: NewsShowcasePost; index: number }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className="group relative h-full overflow-hidden border border-hairline bg-paper shadow-[0_30px_60px_-58px_rgba(32,26,24,0.55)]">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-seam transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <Link
        href={`/news/${post.slug}`}
        className="grid h-full lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
      >
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-seam">
              <span className="h-1 w-1 rounded-full bg-seam" aria-hidden="true" />
              Öne çıkan / {number}
            </span>
            <time
              dateTime={post.published_at ?? post.created_at}
              className="font-mono text-[10px] uppercase tracking-[0.12em] text-soft"
            >
              {post.dateLabel}
            </time>
          </div>

          <div className="mt-6 lg:mt-7">
            <h3
              className={`mt-6 max-w-[24ch] font-display text-[clamp(1.5rem,2.7vw,2.5rem)] font-extrabold leading-[1.3] tracking-[-0.04em] text-ink transition-colors duration-500 lg:line-clamp-2 ${EASE} group-hover:text-seam`}
            >
              {post.title}
            </h3>
            {post.excerpt && (
              <p className="mt-3 line-clamp-2 max-w-[48ch] text-sm leading-[1.7] text-muted">
                {post.excerpt}
              </p>
            )}
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 pt-6">
            <span className="inline-flex items-center gap-3 font-display text-[11px] font-semibold text-ink">
              Yazıyı oku
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-700 ${EASE} group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-seam`}
              >
                <ArrowIcon className="h-3 w-3" />
              </span>
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-soft sm:block">
              KIMERIS / Journal
            </span>
          </div>
        </div>

        <div className="relative min-h-[253px] overflow-hidden bg-ink-strong lg:min-h-0">
          {post.cover_image_url ? (
            <PostImage post={post} eager className="absolute inset-0" />
          ) : (
            <>
              <StrataField
                tone="paper"
                variant="core"
                className="absolute inset-0 h-full w-full opacity-70"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(200,127,123,0.16),transparent_55%)]" />
            </>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-strong/90 via-ink-strong/10 to-ink-strong/30" />

          <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 lg:p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex max-w-[70%] items-center gap-2 rounded-full border border-paper/20 bg-ink-strong/40 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/80 backdrop-blur-sm">
                <span className="h-1 w-1 shrink-0 rounded-full bg-seam-bright" aria-hidden="true" />
                <span className="truncate">{post.category}</span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/50">
                Cilt 01
              </span>
            </div>

            <div className="relative flex items-end justify-between gap-4">
              <p className="max-w-[16ch] font-mono text-[9px] uppercase leading-[1.6] tracking-[0.16em] text-paper/60">
                Sahadan gelen gelişmeler
              </p>
              <IssueNumber
                value={number}
                className={`text-[clamp(4.5rem,7vw,7.5rem)] transition-transform duration-700 ${EASE} group-hover:-translate-y-1`}
              />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

function IndexCard({
  post,
  index,
  className,
}: {
  post: NewsShowcasePost;
  index: number;
  className?: string;
}) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className={cn(
        "group relative flex min-h-[133px] gap-4 border-b border-r border-hairline bg-paper p-3 transition-colors duration-500 hover:bg-canvas sm:p-4 lg:h-full lg:flex-col lg:gap-0 lg:p-0",
        className,
      )}
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-hairline bg-ink-strong sm:h-24 sm:w-24 lg:h-[112px] lg:w-full lg:border-0 lg:border-b">
        {post.cover_image_url ? (
          <PostImage post={post} className="absolute inset-0" />
        ) : (
          <>
            <StrataField
              tone="paper"
              variant="core"
              className="absolute inset-0 h-full w-full opacity-50 transition-opacity duration-500 group-hover:opacity-70"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-strong/70 to-transparent" />
            <span
              aria-hidden="true"
              className="absolute bottom-1 right-2 font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.08em] text-transparent"
              style={{ WebkitTextStroke: "1px rgba(253,251,247,0.3)" }}
            >
              {String(index + 2).padStart(2, "0")}
            </span>
          </>
        )}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 ring-1 ring-inset",
            post.cover_image_url ? "ring-ink/[0.04]" : "ring-paper/10",
          )}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between lg:p-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <time
              dateTime={post.published_at ?? post.created_at}
              className="font-mono text-[10px] uppercase tracking-[0.12em] text-soft"
            >
              {post.dateLabel}
            </time>
            <span className="font-mono text-[10px] text-soft tabular-nums">
              {String(index + 2).padStart(2, "0")}
            </span>
          </div>
          <h3
            className={`mt-1.5 font-display text-[15px] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors duration-500 ${EASE} group-hover:text-seam lg:mt-3 lg:line-clamp-2 lg:text-[17px] lg:leading-[1.3]`}
          >
            {post.title}
          </h3>
          <p className="mt-2 hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted lg:block">
            {post.category}
          </p>
        </div>

        <span className="mt-3 flex items-center justify-between gap-3 lg:mt-4">
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-muted transition-colors duration-500 group-hover:text-seam">
            Oku
          </span>
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-ink transition-[transform,background-color,color,border-color] duration-700 ${EASE} group-hover:-translate-y-0.5 group-hover:border-ink group-hover:bg-ink group-hover:text-paper`}
          >
            <ArrowIcon className="h-2.5 w-2.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

function EmptyState() {
  return (
    <Reveal className="mt-8">
      <div className="grid border border-hairline bg-paper lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:py-16">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-seam">
            Arşiv hazırlanıyor
          </p>
          <p className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">
            Henüz yayınlanmış haber yok.
          </p>
          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted">
            Kurumsal duyurularımız ve proje haberlerimiz yayımlandıkça bu bölümde
            yer alacak.
          </p>
          <Link
            href="/contact"
            className={`group mt-6 inline-flex w-fit items-center gap-3 rounded-full border border-hairline bg-paper py-1.5 pl-4 pr-1.5 font-display text-xs font-semibold text-ink transition-[background-color,border-color,transform] duration-700 ${EASE} hover:border-seam/30 hover:bg-canvas active:scale-[0.98]`}
          >
            İletişime geçin
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-700 ${EASE} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
            >
              <ArrowIcon className="h-3 w-3" />
            </span>
          </Link>
        </div>

        <div className="relative hidden min-h-[220px] overflow-hidden border-l border-hairline bg-ink-strong lg:block">
          <StrataField
            tone="paper"
            variant="core"
            className="absolute inset-0 h-full w-full opacity-70"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-strong/80 to-transparent" />
          <span className="absolute inset-x-6 bottom-6 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/60">
            KIMERIS / Haber arşivi
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export default function NewsShowcase({ posts }: { posts: NewsShowcasePost[] }) {
  const visible = posts.slice(0, 5);
  const [featured, ...rest] = visible;
  const secondary = rest.slice(0, 4);
  const gridCols =
    secondary.length === 1
      ? "lg:grid-cols-1"
      : secondary.length === 2
        ? "lg:grid-cols-2"
        : secondary.length === 3
          ? "lg:grid-cols-3"
          : "lg:grid-cols-4";

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="relative isolate overflow-hidden border-t border-hairline bg-paper"
    >
      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:py-24 lg:px-12">
        <Reveal>
          <div className="flex items-center justify-between gap-4 border-b border-hairline pb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-soft">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-seam" aria-hidden="true" />
              KIMERIS / Journal
            </span>
            <span className="hidden sm:block">Cilt 01 / 2026</span>
            <span className="tabular-nums">{visible.length} kayıt</span>
          </div>

          <div className="mt-8 grid gap-6 border-b border-hairline pb-6 lg:min-h-[136px] lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-seam">
                <span className="h-px w-8 bg-seam" aria-hidden="true" />
                Haber merkezi / 01
              </p>
              <h2
                id="news-heading"
                className="mt-3 max-w-[18ch] font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink"
              >
                Haberler <span className="text-seam">ve</span> Duyurular
              </h2>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-hairline lg:pl-8">
              <p className="max-w-[42ch] text-sm leading-[1.7] text-muted">
                Sahadan gelen gelişmeler, kurumsal kararlar ve yayımlanan son
                kayıtlar.
              </p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-soft sm:block">
                  Son / {featured?.dateLabel ?? "Yakında"}
                </span>
                <Link
                  href="/news"
                  className={`group ml-auto inline-flex min-h-10 items-center gap-3 rounded-full bg-ink py-1.5 pl-4 pr-1.5 font-display text-[11px] font-semibold text-paper transition-colors duration-500 ${EASE} hover:bg-seam active:scale-[0.98]`}
                >
                  Tüm arşiv
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-700 ${EASE} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
                  >
                    <ArrowIcon className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {!featured ? (
          <EmptyState />
        ) : (
          <>
            <Reveal className="mt-8 lg:h-[340px]">
              <FeaturedCard post={featured} index={0} />
            </Reveal>

            {secondary.length > 0 && (
              <Reveal
                className="mt-4 lg:h-[293px]"
                delay={80}
              >
                <div
                  className={cn(
                    "grid h-full overflow-hidden border-l border-t border-hairline bg-paper sm:grid-cols-2",
                    gridCols,
                  )}
                >
                  {secondary.map((post, index) => (
                    <IndexCard
                      key={post.id}
                      post={post}
                      index={index}
                      className={cn(secondary.length === 1 && "sm:col-span-2")}
                    />
                  ))}
                </div>
              </Reveal>
            )}
          </>
        )}
      </div>
    </section>
  );
}
