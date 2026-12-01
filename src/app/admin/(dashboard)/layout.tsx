import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminShell from "@/components/admin/AdminShell";
import SetupNotice from "@/components/admin/SetupNotice";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { connection } from "next/server";
import { cookies } from "next/headers";
import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "Yönetim Paneli",
  robots: "noindex, nofollow",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) return <SetupNotice />;

  // Auth/session reads must happen at request time, not prerender.
  await connection();

  const defaultCollapsed =
    (await cookies()).get("admin_sidebar_collapsed")?.value === "1";

  return (
    <AdminShell
      sidebar={<AdminSidebar />}
      header={<AdminHeader />}
      defaultCollapsed={defaultCollapsed}
    >
      {children}
    </AdminShell>
  );
}
