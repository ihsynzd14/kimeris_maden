"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const titles = [
  { match: "/admin/posts/new", label: "Yeni Yazı" },
  { match: "/admin/posts", label: "Yazılar" },
  { match: "/admin/texts", label: "Metinler" },
  { match: "/admin/images", label: "Görseller" },
  { match: "/admin/videos", label: "Videolar" },
  { match: "/admin", label: "Gösterge Paneli" },
];

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export default function AdminHeader() {
  const pathname = usePathname();
  const current =
    titles.find((item) =>
      item.match === "/admin"
        ? pathname === "/admin"
        : pathname === item.match || pathname.startsWith(`${item.match}/`),
    )?.label ?? "Yönetim";

  return (
    <header className="sticky top-0 z-30 hidden h-16 shrink-0 items-center justify-between gap-4 border-b border-hairline bg-paper/80 px-6 backdrop-blur-xl lg:flex">
      <div className="flex min-w-0 items-center gap-3">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-seam" />
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
          Yönetim
        </p>
        <span className="h-3 w-px shrink-0 bg-hairline" />
        <p className="truncate font-display text-[13px] font-bold text-ink">
          {current}
        </p>
      </div>

      <Link
        href="/"
        target="_blank"
        rel="noreferrer"
        className="group flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-hairline bg-paper px-4 text-[12px] font-medium text-muted transition-[color,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-seam/40 hover:text-ink active:scale-[0.98]"
      >
        Siteyi Görüntüle
        <ArrowUpRightIcon className="h-3.5 w-3.5 text-seam transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </header>
  );
}
