import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import NewsArchive from "@/components/news/NewsArchive";
import Reveal from "@/components/news/Reveal";
import { formatPostDate, getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Haberler ve Duyurular",
  description:
    "KIMERIS MADEN'in kurumsal duyuruları, saha notları ve proje haberleri.",
};

export const instant = false;

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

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

function ArrowDown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 4v12m0 0 5-5m-5 5-5-5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default async function NewsPage() {
  const posts = await getPublishedPosts();
  const items = posts.map((post) => ({
    ...post,
    dateLabel: formatPostDate(post.published_at ?? post.created_at),
  }));
  const latest = items[0];
  const count = String(items.length).padStart(2, "0");

  return (
    <>
      <SiteHeader />

      <main id="main" className="news-surface">
        <section className="relative overflow-hidden border-b border-hairline bg-paper">
          <div className="mx-auto grid w-full max-w-7xl gap-14 px-6 pb-20 pt-16 md:pt-20 lg:grid-cols-[minmax(0,1.28fr)_minmax(300px,0.72fr)] lg:items-center lg:gap-20 lg:px-12 lg:pb-28 lg:pt-24">
            <div className="min-w-0">
              <div className="news-rise news-rise-1 flex items-center gap-4">
                <span className="inline-flex rounded-full border border-hairline bg-paper px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  KIMERIS / Journal
                </span>
                <span className="h-px flex-1 bg-hairline" />
                <span className="font-display text-[10px] font-medium uppercase tracking-[0.2em] text-soft">
                  Cilt 01
                </span>
              </div>

              <h1 className="news-rise news-rise-2 mt-10 font-editorial text-[clamp(2.8rem,13.5vw,5.4rem)] font-normal leading-[0.84] tracking-[-0.055em] text-ink sm:text-[clamp(4.4rem,9vw,7rem)] lg:text-[clamp(5rem,7.6vw,8.4rem)]">
                Haberler
                <span className="mt-1 block italic text-seam sm:whitespace-nowrap">
                  ve Duyurular
                </span>
              </h1>

              <p className="news-rise news-rise-3 mt-9 max-w-[52ch] text-[15px] leading-[1.9] text-muted sm:text-base">
                Sahadan gelen gelişmeler, kurumsal kararlar ve geleceğe
                bırakacağımız iz üzerine notlar. Her kayıt, yaptığımız işin
                arkasındaki düşünceyi görünür kılar.
              </p>

              <div className="news-rise news-rise-4 mt-10 flex flex-col gap-5 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  <span>{count} yayınlanmış kayıt</span>
                  <span className="h-1 w-1 rounded-full bg-seam" aria-hidden="true" />
                  <span>Son kayıt / {latest?.dateLabel ?? "Yakında"}</span>
                </div>

                <a
                  href="#arsiv"
                  className={`group inline-flex items-center gap-3 self-start font-display text-xs font-semibold text-ink transition-colors duration-500 ${EASE} hover:text-seam sm:self-auto`}
                >
                  Arşivi görüntüle
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-ink/[0.04] transition-[transform,background-color,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0.5 group-hover:bg-seam group-hover:text-paper">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>

            <div className="news-rise news-rise-3 relative mx-auto w-full max-w-[430px] lg:max-w-none">
              <Link
                href={latest ? `/news/${latest.slug}` : "#arsiv"}
                className={`group block`}
              >
                <div
                  className={`aspect-square rounded-[2.25rem] bg-ink/[0.035] p-2 ring-1 ring-ink/[0.06] transition-[transform,box-shadow,background-color] duration-700 ${EASE} hover:-translate-y-1 hover:bg-ink/[0.05] hover:shadow-[0_40px_100px_-52px_rgba(23,19,16,0.55)]`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-ink-strong">
                    <Image
                      src="/kimeris_gazete.png"
                      alt="KIMERIS MADEN yayın arşivi gazetesi"
                      fill
                      preload
                      sizes="(min-width: 1024px) 430px, (min-width: 640px) 430px, 100vw"
                      className="object-cover object-center transition-transform duration-[1300ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-ink-strong/20 via-transparent to-ink-strong/95" />

                    <span className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 bg-ink/45 text-paper">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>

                    <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                      <div>
                        <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-seam-bright">
                          {latest ? "Son kayıt" : "Arşiv"}
                        </p>
                        <p className="mt-3 max-w-[22ch] font-editorial text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.03] tracking-[-0.03em] text-paper">
                          {latest?.title ?? "İlk kayıt hazırlanıyor"}
                        </p>
                        <p className="mt-4 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-soft">
                          {latest?.dateLabel ?? "Yakında"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="absolute -bottom-4 -left-4 hidden rotate-[-3deg] items-center gap-3 rounded-full border border-seam/20 bg-paper px-4 py-2.5 shadow-[0_18px_40px_-28px_rgba(23,19,16,0.4)] sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-seam" />
                <span className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
                  Sahadan / {count}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="arsiv"
          className="scroll-mt-24 border-b border-hairline bg-canvas/60"
        >
          <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
            <Reveal>
              <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
                <div>
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-seam">
                    Arşiv / 2026
                  </p>
                  <h2 className="mt-4 font-editorial text-[clamp(2.8rem,5.6vw,5.4rem)] font-normal leading-[0.88] tracking-[-0.045em] text-ink">
                    Kayıtlar
                  </h2>
                </div>
                <p className="max-w-[48ch] text-sm leading-[1.9] text-muted lg:justify-self-end">
                  Duyurular, proje güncellemeleri ve kurum kültürüne dair
                  yayınlanmış tüm metinler. Kategoriye göre daraltın veya
                  arşivin tamamını okuyun.
                </p>
              </div>
            </Reveal>

            <NewsArchive posts={items} />
          </div>
        </section>

        <section className="bg-paper">
          <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
            <div className="flex flex-col gap-7 border-t border-hairline pt-9 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[38ch] font-editorial text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.03em] text-ink">
                Sahadan gelen her gelişmeyi takip edin.
              </p>
              <Link
                href="/contact"
                className={`group inline-flex items-center gap-4 self-start rounded-full border border-hairline bg-paper py-2 pl-6 pr-2 font-display text-sm font-semibold text-ink transition-[transform,background-color,border-color] duration-700 ${EASE} hover:border-seam/30 hover:bg-canvas active:scale-[0.98] md:self-auto`}
              >
                İletişime geçin
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
