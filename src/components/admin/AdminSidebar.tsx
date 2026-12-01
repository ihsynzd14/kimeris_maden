import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import AdminNav from "./AdminNav";
import LogoutButton from "./LogoutButton";
import SidebarToggle from "./SidebarToggle";
import { ArrowUpRightIcon, GlobeIcon, PlusIcon } from "./AdminIcons";

async function getProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { missing: "session" } as const;

  const { data, error } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  // Do not redirect on a failed/missing profile row: the proxy
  // bounces logged-in users back from /admin/login, producing
  // an endless 307 loop. Surface the error instead.
  if (error || !data) return { missing: "profile", error } as const;
  return { profile: data } as const;
}

function BrandMark() {
  return (
    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem] bg-white/[0.06] ring-1 ring-white/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]">
      <span
        aria-hidden="true"
        className="absolute inset-[3px] rounded-[0.7rem] bg-gradient-to-br from-seam-bright/25 to-transparent"
      />
      <span className="relative font-display text-[13px] font-extrabold tracking-[-0.02em] text-paper">
        KM
      </span>
    </span>
  );
}

function Brand() {
  return (
    <div className="relative px-5 pb-2 pt-5 group-data-[collapsed=true]/sidebar:px-0 group-data-[collapsed=true]/sidebar:pb-0 group-data-[collapsed=true]/sidebar:pt-4">
      <div className="flex items-center gap-3 group-data-[collapsed=true]/sidebar:flex-col group-data-[collapsed=true]/sidebar:gap-2">
        <Link
          href="/admin"
          aria-label="Kimeris Maden"
          className="group flex min-w-0 items-center gap-3 group-data-[collapsed=true]/sidebar:justify-center"
        >
          <BrandMark />
          <span className="min-w-0 group-data-[collapsed=true]/sidebar:hidden">
            <span className="block truncate font-display text-[12px] font-extrabold uppercase tracking-[0.18em] text-paper">
              Kimeris Maden
            </span>
            <span className="mt-0.5 block text-[9.5px] font-medium uppercase tracking-[0.28em] text-soft/55">
              Yönetim Paneli
            </span>
          </span>
        </Link>
        <SidebarToggle />
      </div>
    </div>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col p-3">
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[1.6rem] bg-ink-strong text-soft shadow-[0_30px_80px_-40px_rgba(23,19,16,0.85)] ring-1 ring-white/[0.07]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(200,127,123,0.18),transparent_70%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        {children}
      </div>
    </div>
  );
}

export default async function AdminSidebar() {
  const result = await getProfile();

  if (result.missing === "session") redirect("/admin/login");

  if (result.missing === "profile") {
    return (
      <Panel>
        <Brand />
        <div className="relative px-3 pt-4 group-data-[collapsed=true]/sidebar:hidden">
          <div className="rounded-2xl bg-white/[0.04] p-1 ring-1 ring-white/[0.06]">
            <div className="rounded-[calc(1rem-0.25rem)] bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-seam-bright">
                Profil yüklenemedi
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-soft/70">
                Supabase &quot;profiles&quot; tablosuna erişilemiyor.{" "}
                <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[10px] text-soft/90">
                  scripts/03-fix-grants.sql
                </code>{" "}
                dosyasını Supabase SQL Editor&apos;de çalıştırın.
              </p>
              {result.error ? (
                <p className="mt-2 font-mono text-[10px] text-soft/50">
                  {result.error.message}
                </p>
              ) : (
                <p className="mt-2 font-mono text-[10px] text-soft/50">
                  profiles kaydı yok — kullanıcının profil satırını oluşturun.
                </p>
              )}
            </div>
          </div>
        </div>
      </Panel>
    );
  }

  const { profile } = result;
  const initials = (profile.full_name ?? "KM")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part: string) => part[0])
    .join("")
    .toUpperCase();

  return (
    <Panel>
      <Brand />

      <div className="relative px-3 pt-4">
        <Link
          href="/admin/posts/new"
          aria-label="Yeni Yazı"
          title="Yeni Yazı"
          className="group flex min-h-11 items-center justify-between gap-3 rounded-full bg-paper py-1.5 pl-4 pr-1.5 font-display text-[13px] font-bold text-ink transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.01] active:scale-[0.98] group-data-[collapsed=true]/sidebar:mx-auto group-data-[collapsed=true]/sidebar:h-11 group-data-[collapsed=true]/sidebar:w-11 group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:gap-0 group-data-[collapsed=true]/sidebar:p-0"
        >
          <span className="flex items-center gap-2">
            <PlusIcon className="h-4 w-4 text-seam" />
            <span className="group-data-[collapsed=true]/sidebar:hidden">
              Yeni Yazı
            </span>
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5 group-data-[collapsed=true]/sidebar:hidden">
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>

      <AdminNav />

      <div className="relative mt-auto border-t border-white/[0.06] p-3 group-data-[collapsed=true]/sidebar:p-1.5">
        <Link
          href="/"
          target="_blank"
          rel="noreferrer"
          aria-label="Siteyi Görüntüle"
          title="Siteyi Görüntüle"
          className="group mb-2 flex min-h-10 items-center justify-between rounded-xl px-3 text-[12px] font-medium text-soft/65 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.04] hover:text-paper group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:px-0"
        >
          <span className="flex items-center gap-2.5">
            <GlobeIcon className="h-4 w-4 text-soft/40 transition-colors duration-500 group-hover:text-seam-bright" />
            <span className="group-data-[collapsed=true]/sidebar:hidden">
              Siteyi Görüntüle
            </span>
          </span>
          <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-50 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-data-[collapsed=true]/sidebar:hidden" />
        </Link>

        <div className="rounded-2xl bg-white/[0.04] p-1 ring-1 ring-white/[0.06] group-data-[collapsed=true]/sidebar:bg-transparent group-data-[collapsed=true]/sidebar:p-0 group-data-[collapsed=true]/sidebar:ring-0">
          <div className="flex items-center gap-3 rounded-[calc(1rem-0.25rem)] bg-white/[0.03] p-2.5 group-data-[collapsed=true]/sidebar:flex-col group-data-[collapsed=true]/sidebar:gap-1.5 group-data-[collapsed=true]/sidebar:bg-transparent group-data-[collapsed=true]/sidebar:p-0">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-seam to-seam-deep font-display text-[11px] font-extrabold text-paper ring-1 ring-white/15">
              {initials}
            </span>
            <span className="min-w-0 flex-1 group-data-[collapsed=true]/sidebar:hidden">
              <span className="block truncate font-display text-[12.5px] font-bold text-paper">
                {profile.full_name}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-soft/60">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-seam-bright shadow-[0_0_8px_rgba(200,127,123,0.7)]" />
                <span className="truncate">{profile.role}</span>
              </span>
            </span>
            <LogoutButton variant="icon" />
          </div>
        </div>
      </div>
    </Panel>
  );
}
