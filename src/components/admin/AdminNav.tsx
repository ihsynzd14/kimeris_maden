"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type IconProps = { className?: string };

function DashboardIcon({ className }: IconProps) {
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
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function TextsIcon({ className }: IconProps) {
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
      <path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8L14 3.5Z" />
      <path d="M14 3.5V8h4.5" />
      <path d="M9 12.5h6M9 16h4" />
    </svg>
  );
}

function ImagesIcon({ className }: IconProps) {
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
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.25" />
      <path d="m4.5 17 4.5-4.5 3 3L15.5 12l4 4.5" />
    </svg>
  );
}

function VideosIcon({ className }: IconProps) {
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
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m10 9.25 4.5 2.75L10 14.75v-5.5Z" />
    </svg>
  );
}

function PostsIcon({ className }: IconProps) {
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
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H18v13.5a2.5 2.5 0 0 1-2.5 2.5H6.5A2.5 2.5 0 0 1 4 17.5v-11Z" />
      <path d="M18 8h1.5A1.5 1.5 0 0 1 21 9.5v6a2.5 2.5 0 0 1-2.5 2.5H15" />
      <path d="M7.5 8.5h7M7.5 12h7M7.5 15.5h4" />
    </svg>
  );
}

const sections = [
  {
    label: "Genel",
    links: [{ href: "/admin", label: "Gösterge Paneli", icon: DashboardIcon }],
  },
  {
    label: "İçerik",
    links: [
      { href: "/admin/texts", label: "Metinler", icon: TextsIcon },
      { href: "/admin/images", label: "Görseller", icon: ImagesIcon },
      { href: "/admin/videos", label: "Videolar", icon: VideosIcon },
      { href: "/admin/posts", label: "Yazılar", icon: PostsIcon },
    ],
  },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Yönetim menüsü"
      className="no-scrollbar relative flex-1 min-h-0 overflow-y-auto px-3 pb-2 pt-1"
    >
      {sections.map((section, sectionIndex) => (
        <div key={section.label} className={sectionIndex > 0 ? "mt-5" : ""}>
          <p className="px-3 pb-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-soft/45 group-data-[collapsed=true]/sidebar:hidden">
            {section.label}
          </p>
          <div className="flex flex-col gap-0.5">
            {section.links.map((link, linkIndex) => {
              const active =
                link.href === "/admin"
                  ? pathname === "/admin"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
              const Icon = link.icon;
              const delay = `${120 + (sectionIndex * 4 + linkIndex) * 45}ms`;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-label={link.label}
                  title={link.label}
                  aria-current={active ? "page" : undefined}
                  style={{ animationDelay: delay }}
                  className={`group relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-safe:animate-[admin-item-in_520ms_cubic-bezier(0.16,1,0.3,1)_backwards] group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:gap-0 group-data-[collapsed=true]/sidebar:px-0 ${
                    active
                      ? "bg-white/[0.07] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      : "text-soft/70 hover:translate-x-0.5 hover:bg-white/[0.04] hover:text-paper"
                  }`}
                >
                  <span
                    className={`flex shrink-0 items-center justify-center transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      active
                        ? "text-seam-bright"
                        : "text-soft/40 group-hover:text-soft/80"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="truncate group-data-[collapsed=true]/sidebar:hidden">
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`ml-auto h-1 w-1 rounded-full transition-opacity duration-500 group-data-[collapsed=true]/sidebar:hidden ${
                      active
                        ? "bg-seam-bright opacity-100 shadow-[0_0_8px_rgba(200,127,123,0.7)]"
                        : "opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
