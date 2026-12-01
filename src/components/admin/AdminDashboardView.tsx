import Link from "next/link";
import {
  ArrowUpRightIcon,
  ImagesIcon,
  PlusIcon,
  PostsIcon,
  TextsIcon,
  VideosIcon,
} from "@/components/admin/AdminIcons";

export type Counts = {
  textCount: number;
  imageCount: number;
  videoCount: number;
  postCount: number;
  publishedCount: number;
};

function Shell({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`h-full rounded-[2rem] p-1.5 ring-1 transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        dark
          ? "bg-ink/10 ring-ink/10"
          : "bg-ink/[0.04] ring-ink/[0.06]"
      } ${className}`}
    >
      <div
        className={`flex h-full flex-col overflow-hidden rounded-[calc(2rem-0.375rem)] ${
          dark
            ? "bg-ink-strong shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            : "bg-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

const rise =
  "motion-safe:animate-[dashboard-rise_800ms_cubic-bezier(0.16,1,0.3,1)_backwards]";

export default function AdminDashboardView({ counts }: { counts: Counts }) {
  const { textCount, imageCount, videoCount, postCount, publishedCount } =
    counts;

  const totalContent = textCount + imageCount + videoCount + postCount;
  const publishRate =
    postCount > 0 ? Math.round((publishedCount / postCount) * 100) : 0;
  const draftCount = Math.max(postCount - publishedCount, 0);

  const mix = [
    {
      label: "Metinler",
      count: textCount,
      href: "/admin/texts",
      bar: "bg-seam-bright",
      dot: "bg-seam-bright",
    },
    {
      label: "Görseller",
      count: imageCount,
      href: "/admin/images",
      bar: "bg-paper/70",
      dot: "bg-paper/70",
    },
    {
      label: "Videolar",
      count: videoCount,
      href: "/admin/videos",
      bar: "bg-soft/50",
      dot: "bg-soft/50",
    },
    {
      label: "Yazılar",
      count: postCount,
      href: "/admin/posts",
      bar: "bg-seam",
      dot: "bg-seam",
    },
  ];

  const stats = [
    {
      label: "Metinler",
      count: textCount,
      href: "/admin/texts",
      icon: TextsIcon,
      sub: "içerik kaydı",
    },
    {
      label: "Görseller",
      count: imageCount,
      href: "/admin/images",
      icon: ImagesIcon,
      sub: "medya kaydı",
    },
    {
      label: "Videolar",
      count: videoCount,
      href: "/admin/videos",
      icon: VideosIcon,
      sub: "medya kaydı",
    },
    {
      label: "Yazılar",
      count: postCount,
      href: "/admin/posts",
      icon: PostsIcon,
      sub: `${publishedCount} yayında`,
    },
  ];

  const today = new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="flex flex-1 flex-col gap-5 lg:gap-6">
      <header
        className={`flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between ${rise}`}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-seam shadow-[0_0_0_4px_rgba(150,79,76,0.12)]" />
            Genel Bakış
          </span>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-ink">
            Gösterge Paneli
          </h1>
          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted">
            İçerik kütüphanesinin tamamı tek bakışta. Metinler, görseller,
            videolar ve yazılar — hepsi aynı merkezde.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 xl:items-end">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-soft">
            {today}
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-hairline bg-paper px-5 text-[12px] font-medium text-muted transition-[color,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-seam/40 hover:text-ink active:scale-[0.98]"
            >
              Siteyi Görüntüle
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-seam transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/admin/posts/new"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 font-display text-[13px] font-bold text-paper transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.01] active:scale-[0.98]"
            >
              Yeni Yazı
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5">
                <PlusIcon className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </header>

      <div className="grid flex-1 grid-cols-1 gap-4 md:min-h-[680px] md:grid-cols-12 md:grid-rows-[minmax(230px,1.15fr)_minmax(220px,1fr)_minmax(190px,1fr)] lg:gap-5">
        <section
          className={`md:col-span-7 md:row-span-2 ${rise}`}
          style={{ animationDelay: "80ms" }}
        >
          <Shell dark>
            <div className="relative flex h-full flex-col p-6 text-soft lg:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(200,127,123,0.24),transparent_70%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-soft/50">
                    Toplam İçerik
                  </p>
                  <p className="mt-3 font-display text-[clamp(4.5rem,9vw,8rem)] font-extrabold leading-[0.8] tracking-[-0.055em] text-paper tabular-nums">
                    {totalContent}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-soft/55">
                  Kütüphane
                </span>
              </div>

              <p className="relative mt-5 max-w-[40ch] text-sm leading-relaxed text-soft/60">
                Tüm içerik türlerinin tek merkezde toplandığı kütüphane. Dağılımı
                izleyin, eksik kalan alanları tamamlayın.
              </p>

              <div className="relative mt-6 flex flex-1 flex-col">
                <div className="grid flex-1 grid-cols-2 gap-2.5">
                  {mix.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="group/tile flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-2 text-[9px] font-medium uppercase tracking-[0.14em] text-soft/55">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ArrowUpRightIcon className="h-3 w-3 shrink-0 text-soft/30 transition-[color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/tile:-translate-y-px group-hover/tile:translate-x-0.5 group-hover/tile:text-seam-bright" />
                      </div>

                      <p className="mt-3 font-display text-[clamp(1.7rem,2.4vw,2.6rem)] font-extrabold leading-none tracking-[-0.04em] text-paper tabular-nums">
                        {item.count}
                      </p>

                      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.07]">
                        <span
                          className={`block h-full origin-left rounded-full ${item.bar}`}
                          style={{
                            transform: `scaleX(${
                              totalContent > 0 ? item.count / totalContent : 0
                            })`,
                          }}
                        />
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-soft/50">
                      İçerik Dağılımı
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-soft/40">
                      {totalContent} kayıt
                    </span>
                  </div>

                  <div className="mt-2.5 flex h-2.5 gap-1 overflow-hidden rounded-full bg-white/[0.06]">
                    {mix.map((item) =>
                      item.count > 0 ? (
                        <span
                          key={item.label}
                          className={`h-full rounded-full ${item.bar}`}
                          style={{ flexBasis: 0, flexGrow: item.count }}
                        />
                      ) : null,
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Shell>
        </section>

        <section
          className={`md:col-span-5 ${rise}`}
          style={{ animationDelay: "140ms" }}
        >
          <Shell>
            <div className="flex h-full flex-col p-5 lg:p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Yayın Oranı
                </p>
                <span className="text-[10px] uppercase tracking-[0.18em] text-soft">
                  {postCount} yazı
                </span>
              </div>

              <div className="mt-4 flex flex-1 items-center gap-5">
                <div className="relative h-24 w-24 shrink-0 lg:h-28 lg:w-28">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      strokeWidth="7"
                      className="stroke-hairline"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      strokeWidth="7"
                      strokeLinecap="round"
                      pathLength={100}
                      strokeDasharray={`${publishRate} 100`}
                      className="dashboard-ring stroke-seam"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center font-display text-xl font-extrabold text-ink lg:text-2xl">
                    {publishRate}%
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="font-display text-[clamp(1.9rem,2.6vw,2.6rem)] font-extrabold leading-none tracking-[-0.04em] text-ink">
                    {publishedCount}
                    <span className="text-soft"> / {postCount}</span>
                  </p>
                  <p className="mt-2 text-sm text-muted">yazı yayında</p>
                  <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.18em] text-soft">
                    {draftCount} taslak bekliyor
                  </p>
                </div>
              </div>

              <Link
                href="/admin/posts"
                className="group mt-5 flex min-h-11 items-center justify-between gap-3 rounded-full bg-canvas px-4 text-[12px] font-semibold text-ink transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-hairline"
              >
                Yazıları Yönet
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5">
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </Shell>
        </section>

        <section
          className={`md:col-span-5 ${rise}`}
          style={{ animationDelay: "200ms" }}
        >
          <Shell>
            <div className="flex h-full flex-col p-5 lg:p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Hızlı İşlem
                </p>
                <span className="text-[10px] uppercase tracking-[0.18em] text-soft">
                  2 kısayol
                </span>
              </div>

              <div className="mt-4 flex flex-1 flex-col gap-2.5">
                <Link
                  href="/admin/posts/new"
                  className="group flex flex-1 items-center justify-between gap-4 rounded-2xl bg-ink px-4 py-3 text-paper transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-seam active:scale-[0.99]"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-[13px] font-bold">
                      Yeni Yazı Oluştur
                    </span>
                    <span className="mt-0.5 block text-[10px] text-paper/60">
                      Editörü aç
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </Link>

                <Link
                  href="/admin/texts"
                  className="group flex flex-1 items-center justify-between gap-4 rounded-2xl bg-canvas px-4 py-3 text-ink transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-hairline active:scale-[0.99]"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-[13px] font-bold">
                      Metinleri Düzenle
                    </span>
                    <span className="mt-0.5 block text-[10px] text-muted">
                      Site metinleri
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5">
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </Shell>
        </section>

        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.href}
              href={stat.href}
              className={`group h-full md:col-span-3 ${rise}`}
              style={{ animationDelay: `${260 + index * 60}ms` }}
            >
              <Shell className="group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-40px_rgba(32,26,24,0.45)]">
                <div className="flex h-full flex-col p-5 lg:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-canvas text-seam ring-1 ring-hairline/70">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-soft">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-center">
                    <p className="font-display text-[clamp(3rem,5vw,5rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-ink tabular-nums">
                      {stat.count}
                    </p>
                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[10px] text-soft">{stat.sub}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-hairline pt-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Yönet
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Shell>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
