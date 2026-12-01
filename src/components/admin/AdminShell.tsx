"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AdminSidebarContext } from "./AdminSidebarState";

type Props = {
  sidebar: ReactNode;
  header: ReactNode;
  children: ReactNode;
  defaultCollapsed?: boolean;
};

export default function AdminShell({
  sidebar,
  header,
  children,
  defaultCollapsed = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  function toggleSidebar() {
    setCollapsed((current) => !current);
  }

  // Persist the desktop rail state across visits.
  useEffect(() => {
    document.cookie = `admin_sidebar_collapsed=${collapsed ? "1" : "0"}; path=/; max-age=31536000; samesite=lax`;
  }, [collapsed]);

  // Lock background scroll and support Escape while the drawer is open.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Move focus into the drawer, then back to the trigger on close.
  useEffect(() => {
    if (open) closeRef.current?.focus();
    else if (wasOpen.current) triggerRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  return (
    <AdminSidebarContext.Provider value={{ collapsed, toggle: toggleSidebar }}>
      <div className="flex min-h-dvh bg-canvas">
        <div
          id="admin-sidebar"
          data-collapsed={collapsed ? "true" : "false"}
          className="group/sidebar sticky top-0 hidden h-dvh w-[288px] shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] lg:block data-[collapsed=true]:w-[92px]"
        >
          {sidebar}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-hairline bg-paper/85 px-4 backdrop-blur-xl lg:hidden">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Menüyü aç"
              aria-expanded={open}
              aria-controls="admin-mobile-nav"
              className="group -ml-2 flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-canvas active:scale-[0.94]"
            >
              <span className="flex w-5 flex-col gap-[5px]">
                <span className="h-px w-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px" />
                <span className="h-px w-3.5 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5" />
              </span>
            </button>

            <Link
              href="/admin"
              className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-ink"
            >
              Kimeris Maden
            </Link>

            <span className="ml-auto flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-seam" />
              Yönetim
            </span>
          </div>

          {header}

          <main
            id="main"
            className="flex flex-1 flex-col bg-canvas p-5 sm:p-6 lg:p-8"
          >
            {children}
          </main>
        </div>

        <div
          className={`fixed inset-0 z-50 lg:hidden ${
            open ? "pointer-events-auto" : "pointer-events-none"
          }`}
          aria-hidden={!open}
          inert={!open}
        >
          <div
            onClick={() => setOpen(false)}
            className={`absolute inset-0 bg-ink/45 backdrop-blur-sm transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            id="admin-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Yönetim menüsü"
            className={`absolute inset-y-0 left-0 w-[86vw] max-w-[320px] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div
              className="h-full"
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a")) setOpen(false);
              }}
            >
              {sidebar}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Menüyü kapat"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.08] text-paper transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.14] active:scale-[0.94]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </AdminSidebarContext.Provider>
  );
}
