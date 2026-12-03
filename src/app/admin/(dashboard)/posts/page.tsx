"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type PostRow = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  status: string;
  published_at: string | null;
  updated_at: string;
};

export default function PostsPage() {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const supabase = createClient();

  async function load() {
    setLoading(true);
    let query = supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (filter !== "all") query = query.eq("status", filter);
    if (search.trim()) query = query.ilike("title", `%${search.trim()}%`);

    const { data } = await query;
    setPosts(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, [filter]);

  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(load, 300);
    return () => clearTimeout(timer.current);
  }, [search]);

  async function handleDelete(post: PostRow) {
    if (
      !confirm(
        `"${post.title}" kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`,
      )
    ) {
      return;
    }

    setDeletingId(post.id);
    setError("");

    const { data, error: deleteError } = await supabase
      .from("posts")
      .delete()
      .eq("id", post.id)
      .select("id");

    if (deleteError) {
      setError(`Yazı silinemedi: ${deleteError.message}`);
      setDeletingId(null);
      return;
    }

    if (!data?.length) {
      setError("Yazı silinemedi. Silme yetkiniz olmayabilir.");
      setDeletingId(null);
      return;
    }

    setPosts((current) => current.filter((item) => item.id !== post.id));
    setDeletingId(null);
  }

  const badge = (s: string) =>
    s === "published" ? "Yayında" : s === "draft" ? "Taslak" : "Arşivlenmiş";

  const badgeClass = (s: string) =>
    s === "published"
      ? "bg-seam/10 text-seam"
      : s === "draft"
        ? "bg-soft/10 text-soft"
        : "bg-muted/10 text-muted";

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Yazılar</h1>
          <p className="mt-1 text-muted" style={{ fontSize: "1rem" }}>
            Blog yazıları ve duyurular
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary">
          + Yeni Yazı
        </Link>
      </div>

      <div className="mb-4 flex gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Başlıkta ara…"
          className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-ink outline-none focus-visible:border-seam flex-1"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="min-h-11 rounded-md border border-hairline bg-paper px-3 text-ink outline-none"
        >
          <option value="all">Tümü</option>
          <option value="published">Yayında</option>
          <option value="draft">Taslak</option>
          <option value="archived">Arşivlenmiş</option>
        </select>
      </div>

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-md border border-seam/30 bg-seam/5 px-4 py-3 text-sm text-seam"
        >
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-muted" style={{ fontSize: "1rem" }}>Yükleniyor…</p>
      ) : posts.length === 0 ? (
        <div className="rounded-md border border-hairline bg-paper p-8 text-center">
          <p className="text-muted" style={{ fontSize: "1rem" }}>
            Henüz yazı eklenmemiş.
          </p>
          <Link href="/admin/posts/new" className="link-quiet mt-4">
            İlk yazıyı yaz
          </Link>
        </div>
      ) : (
        <div className="rounded-md border border-hairline bg-paper overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-hairline text-left">
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft">Başlık</th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft">Kategori</th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft">Durum</th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft">Güncelleme</th>
                <th className="px-4 py-3 w-[160px]" />
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-hairline last:border-none hover:bg-canvas">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="font-medium text-ink hover:text-seam transition-colors"
                    >
                      {post.title || <span className="italic text-muted">Başlıksız</span>}
                    </Link>
                    {post.excerpt && (
                      <p className="mt-0.5 text-xs text-muted truncate max-w-80">{post.excerpt}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">{post.category}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${badgeClass(post.status)}`}>
                      {badge(post.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {new Date(post.updated_at).toLocaleDateString("tr-TR")}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/posts/${post.id}`}
                        className="min-h-[44px] rounded-md px-3 text-xs font-medium text-muted hover:text-seam transition-colors inline-flex items-center"
                      >
                        Düzenle
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(post)}
                        disabled={deletingId === post.id}
                        className="min-h-[44px] rounded-md px-3 text-xs font-medium text-seam transition-colors hover:bg-seam/10 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId === post.id ? "Siliniyor…" : "Sil"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}