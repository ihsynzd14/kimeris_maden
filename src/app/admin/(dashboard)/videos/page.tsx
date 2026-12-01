"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useRef, useState } from "react";

type VideoRow = {
  id: string;
  title: string;
  url: string;
  platform: "upload" | "youtube" | "vimeo";
  thumbnail_url: string | null;
  storage_path: string | null;
  created_at: string;
};

export default function VideosPage() {
  const [videos, setVideos] = useState<VideoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"library" | "upload" | "embed">("library");
  const [title, setTitle] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  async function load() {
    const { data } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });
    setVideos(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function detectPlatform(url: string): "youtube" | "vimeo" | "upload" {
    if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
    if (url.includes("vimeo.com")) return "vimeo";
    return "upload";
  }

  function getYouTubeThumbnail(url: string): string {
    const match = url.match(/(?:v=|\/)([a-zA-Z0-9_-]{11})/);
    if (match) return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`;
    return "";
  }

  async function addEmbed() {
    setError("");
    if (!title.trim() || !embedUrl.trim()) {
      setError("Baslik ve URL gerekli.");
      return;
    }

    const platform = detectPlatform(embedUrl);
    if (platform === "upload") {
      setError("Gecerli bir YouTube veya Vimeo adresi girin.");
      return;
    }

    const thumbnail_url = platform === "youtube" ? getYouTubeThumbnail(embedUrl) : null;

    const { error: dbError } = await supabase.from("videos").insert({
      title: title.trim(),
      url: embedUrl.trim(),
      platform,
      thumbnail_url,
    });

    if (dbError) {
      setError("Kayit hatasi: " + dbError.message);
      return;
    }

    setTitle("");
    setEmbedUrl("");
    setTab("library");
    load();
  }

  async function uploadVideo(file: File) {
    setUploading(true);
    setError("");

    const ext = file.name.split(".").pop();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("videos")
      .upload(path, file);

    if (uploadError) {
      setError("Yukleme basarisiz: " + uploadError.message);
      setUploading(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("videos").getPublicUrl(path);

    const videoTitle = file.name.replace(/\.[^/.]+$/, "");

    const { error: dbError } = await supabase.from("videos").insert({
      title: videoTitle,
      url: publicUrl,
      storage_path: path,
      platform: "upload",
    });

    if (dbError) {
      setError("Kayit hatasi: " + dbError.message);
    }

    setUploading(false);
    setTab("library");
    load();
  }

  async function handleDelete(video: VideoRow) {
    if (!confirm(`"${video.title}" silinsin mi?`)) return;

    if (video.storage_path) {
      await supabase.storage.from("videos").remove([video.storage_path]);
    }
    await supabase.from("videos").delete().eq("id", video.id);
    load();
  }

  if (loading) {
    return (
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Videolar</h1>
        <p className="mt-8 text-muted" style={{ fontSize: "1rem" }}>
          Yukleniyor…
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Videolar</h1>
      <p className="mt-1 text-muted" style={{ fontSize: "1rem" }}>
        Video kutuphanesi — dosya yukleyin veya baglanti ekleyin
      </p>

      {/* Tabs */}
      <div className="mt-6 flex gap-2">
        {[
          ["library", "Kutuphane"],
          ["upload", "Dosya Yukle"],
          ["embed", "Baglanti Ekle"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => { setTab(key as typeof tab); setError(""); }}
            className={`min-h-[44px] rounded-md px-4 text-sm font-medium transition-colors ${
              tab === key
                ? "bg-ink text-paper"
                : "border border-hairline bg-paper text-ink hover:border-soft"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Upload tab */}
      {tab === "upload" && (
        <div className="mt-6 rounded-md border border-hairline bg-paper p-8">
          <div
            className="flex min-h-[120px] cursor-pointer items-center justify-center rounded-md border-2 border-dashed border-hairline hover:border-soft transition-colors"
            onClick={() => fileInput.current?.click()}
          >
            <p className="text-sm text-muted">
              {uploading ? "Yukleniyor…" : "Video dosyasi surukleyin veya tiklayarak secin"}
            </p>
            <input
              ref={fileInput}
              type="file"
              accept="video/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadVideo(file);
              }}
              className="hidden"
            />
          </div>
          {error && (
            <p className="mt-3 text-sm text-seam">{error}</p>
          )}
        </div>
      )}

      {/* Embed tab */}
      {tab === "embed" && (
        <div className="mt-6 rounded-md border border-hairline bg-paper p-6">
          <div className="flex flex-col gap-4 max-w-lg">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-ink">Baslik</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Video basligi"
                className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-ink outline-none focus-visible:border-seam"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-ink">
                YouTube veya Vimeo URL
              </span>
              <input
                type="text"
                value={embedUrl}
                onChange={(e) => setEmbedUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=…"
                className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-ink outline-none focus-visible:border-seam"
              />
            </label>
            {error && <p className="text-sm text-seam">{error}</p>}
            <button onClick={addEmbed} className="btn-primary self-start">
              Ekle
            </button>
          </div>
        </div>
      )}

      {/* Library tab */}
      {tab === "library" && (
        <>
          {videos.length === 0 ? (
            <p className="mt-8 text-muted" style={{ fontSize: "1rem" }}>
              Henuz video eklenmemis.
            </p>
          ) : (
            <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="rounded-md border border-hairline bg-paper overflow-hidden"
                >
                  <div className="aspect-video bg-ink-strong flex items-center justify-center overflow-hidden">
                    {video.platform === "youtube" && video.thumbnail_url ? (
                      <img
                        src={video.thumbnail_url}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    ) : video.platform === "vimeo" ? (
                      <p className="text-sm text-soft/60">Vimeo</p>
                    ) : (
                      <video
                        src={video.url}
                        className="h-full w-full object-cover"
                        preload="metadata"
                      />
                    )}
                  </div>
                  <div className="p-3">
                    <p className="truncate text-sm font-medium text-ink">
                      {video.title}
                    </p>
                    <p className="text-xs text-soft">
                      {video.platform === "youtube"
                        ? "YouTube"
                        : video.platform === "vimeo"
                          ? "Vimeo"
                          : "Yukleme"}
                    </p>
                    <div className="mt-2">
                      <button
                        onClick={() => handleDelete(video)}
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
        </>
      )}
    </div>
  );
}