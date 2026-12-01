"use client";

import { useAdminSidebar } from "./AdminSidebarState";

export default function SidebarToggle() {
  const { collapsed, toggle } = useAdminSidebar();
  const label = collapsed
    ? "Kenar çubuğunu genişlet"
    : "Kenar çubuğunu daralt";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-expanded={!collapsed}
      aria-controls="admin-sidebar"
      className="ml-auto hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-soft/60 ring-1 ring-white/10 transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.12] hover:text-paper active:scale-95 lg:flex group-data-[collapsed=true]/sidebar:ml-0"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          collapsed ? "rotate-180" : ""
        }`}
        aria-hidden="true"
      >
        <path d="m14.5 6-6 6 6 6" />
      </svg>
    </button>
  );
}
