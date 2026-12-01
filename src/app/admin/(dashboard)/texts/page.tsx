"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

type TextRow = {
  id: string;
  key: string;
  content: string;
  description: string;
  updated_at: string;
};

export default function TextsPage() {
  const [texts, setTexts] = useState<TextRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const supabase = createClient();

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from("texts")
      .select("*")
      .order("key");
    setTexts(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(row: TextRow) {
    setEditId(row.id);
    setEditContent(row.content);
  }

  function cancelEdit() {
    setEditId(null);
    setEditContent("");
  }

  async function saveEdit(id: string) {
    setSaving(id);
    await supabase.from("texts").update({ content: editContent, updated_at: new Date().toISOString() }).eq("id", id);
    setSaving(null);
    setEditId(null);
    load();
  }

  if (loading) {
    return (
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Metinler</h1>
        <p className="mt-8 text-muted" style={{ fontSize: "1rem" }}>Yükleniyor…</p>
      </div>
    );
  }

  if (texts.length === 0) {
    return (
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Metinler</h1>
        <p className="mt-8 text-muted" style={{ fontSize: "1rem" }}>
          Henüz metin tanımlanmamış. Veritabanına bir kayıt ekleyin.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Metinler</h1>
      <p className="mt-1 text-muted" style={{ fontSize: "1rem" }}>
        Sitede kullanılan metin blokları — tıklayarak düzenleyin
      </p>

      <div className="mt-6 rounded-md border border-hairline bg-paper overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-hairline text-left">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft">Anahtar</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft">Açıklama</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft">İçerik</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-soft w-[100px]">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {texts.map((row) => (
              <tr key={row.id} className="border-b border-hairline last:border-none">
                <td className="px-4 py-3 align-top">
                  <code className="text-xs font-medium text-ink bg-canvas rounded px-1.5 py-0.5">
                    {row.key}
                  </code>
                </td>
                <td className="px-4 py-3 text-sm text-muted align-top">
                  {row.description}
                </td>
                <td className="px-4 py-3 align-top">
                  {editId === row.id ? (
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={3}
                      className="w-full rounded-md border border-hairline bg-paper px-3 py-2 text-sm text-ink outline-none focus-visible:border-seam resize-y min-h-[60px]"
                      style={{ fontSize: "0.9375rem" }}
                    />
                  ) : (
                    <p
                      className="text-sm text-ink cursor-pointer hover:text-seam whitespace-pre-wrap"
                      onClick={() => startEdit(row)}
                      style={{ fontSize: "0.9375rem" }}
                    >
                      {row.content || <span className="text-soft italic">Boş</span>}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 align-top">
                  {editId === row.id ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => saveEdit(row.id)}
                        disabled={saving === row.id}
                        className="min-h-[44px] rounded-md bg-ink px-3 text-xs font-bold text-paper hover:bg-seam transition-colors"
                      >
                        {saving === row.id ? "…" : "Kaydet"}
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="min-h-[44px] rounded-md px-3 text-xs font-medium text-muted hover:text-ink transition-colors"
                      >
                        İptal
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => startEdit(row)}
                      className="min-h-[44px] rounded-md px-3 text-xs font-medium text-muted hover:text-seam transition-colors"
                    >
                      Düzenle
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}