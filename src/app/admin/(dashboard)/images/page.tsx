"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useRef, useState } from "react";

type ImageRow = {
  id: string;
  title: string;
  alt_text: string;
  url: string;
  storage_path: string;
  category: string | null;
  created_at: string;
};

export default function ImagesPage() {
  const [images, setImages] = useState<ImageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  async function load() {
    const { data } = await supabase
      .from("images")
      .select("*")
      .order("created_at", { ascending: false });
    setImages(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function uploadFile(file: File) {
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("images")
      .upload(path, file);

    if (uploadError) {
      alert("Yukleme basarisiz: " + uploadError.message);
      setUploading(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("images").getPublicUrl(path);

    const title = file.name.replace(/\.[^/.]+$/, "");

    const { error: dbError } = await supabase.from("images").insert({
      title,
      alt_text: title,
      url: publicUrl,
      storage_path: path,
    });

    if (dbError) {
      alert("Kayit hatasi: " + dbError.message);
    }

    setUploading(false);
    load();
  }

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      await uploadFile(file);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }

  async function handleDelete(image: ImageRow) {
    if (!confirm(`"${image.title}" silinsin mi?`)) return;

    await supabase.storage.from("images").remove([image.storage_path]);
    await supabase.from("images").delete().eq("id", image.id);
    load();
  }

  function handleCopy(url: string, id: string) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  if (loading) {
    return (
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Gorseller</h1>
        <p className="mt-1 text-muted" style={{ fontSize: "1rem" }}>
          Gorsel kutuphanesi
        </p>
        <p className="mt-8 text-muted" style={{ fontSize: "1rem" }}>
          Yukleniyor…
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Gorseller</h1>
      <p className="mt-1 text-muted" style={{ fontSize: "1rem" }}>
        Gorsel kutuphanesi — surukleyip birakarak yukleyin
      </p>

      {/* Upload zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`mt-6 flex min-h-[140px] cursor-pointer items-center justify-center rounded-md border-2 border-dashed transition-colors ${
          dragOver ? "border-seam bg-seam/5" : "border-hairline bg-paper hover:border-soft"
        }`}
        onClick={() => fileInput.current?.click()}
      >
        <p className="text-sm text-muted">
          {uploading ? "Yukleniyor…" : "Gorsel surukleyin veya tiklayarak secin"}
        </p>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Gallery */}
      {images.length === 0 ? (
        <p className="mt-8 text-muted" style={{ fontSize: "1rem" }}>
          Henuz gorsel yuklenmemis.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="group rounded-md border border-hairline bg-paper overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden bg-canvas">
                <img
                  src={img.url}
                  alt={img.alt_text}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="truncate text-sm font-medium text-ink">
                  {img.title}
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => handleCopy(img.url, img.id)}
                    className="min-h-[44px] rounded-md border border-hairline px-3 text-xs font-medium text-ink hover:bg-canvas transition-colors"
                  >
                    {copiedId === img.id ? "Kopyalandi!" : "URL Kopyala"}
                  </button>
                  <button
                    onClick={() => handleDelete(img)}
                    className="min-h-[44px] rounded-md px-3 text-xs font-medium text-muted hover:bg-seam/10 hover:text-seam transition-colors"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}