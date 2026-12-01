import { createClient } from "@/lib/supabase/server";
import AdminDashboardView, {
  type Counts,
} from "@/components/admin/AdminDashboardView";

export const instant = false;

async function getCounts(): Promise<Counts> {
  const supabase = await createClient();

  const count = async (table: string, filter?: string) => {
    let query = supabase.from(table).select("*", { count: "exact", head: true });
    if (filter) query = query.eq("status", filter);
    const { count: value, error } = await query;
    return error ? 0 : (value ?? 0);
  };

  const [textCount, imageCount, videoCount, postCount, publishedCount] =
    await Promise.all([
      count("texts"),
      count("images"),
      count("videos"),
      count("posts"),
      count("posts", "published"),
    ]);

  return { textCount, imageCount, videoCount, postCount, publishedCount };
}

export default async function AdminDashboard() {
  const counts = await getCounts();
  return <AdminDashboardView counts={counts} />;
}
