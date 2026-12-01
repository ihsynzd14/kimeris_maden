"use client";

import { createClient } from "@/lib/supabase/client";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type FormEvent,
} from "react";
import EditorDialog from "./EditorDialog";
import { EditorIcon, type EditorIconName } from "./EditorIcons";

type MediaMode = "content" | "cover";
type MediaTab = "upload" | "library" | "url";

type ImageRow = {
  id: string;
  title: string;
  alt_text: string;
  url: string;
};

type MediaDialogProps = {
  mode: MediaMode;
  onInsert: (image: { src: string; alt: string }) => void;
  onClose: () => void;
};

const TABS: Array<{
  id: MediaTab;
  label: string;
  icon: EditorIconName;
}> = [
  { id: "upload", label: "Yükle", icon: "upload" },
  { id: "library", label: "Kütüphane", icon: "library" },
  { id: "url", label: "URL", icon: "link" },
];

export default function MediaDialog({
  mode,
  onInsert,
  onClose,
}: MediaDialogProps) {
  const supabase = useMemo(() => createClient(), []);
  const fileInput = useRef<HTMLInputElement>(null);

  const [tab, setTab] = useState<MediaTab>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [alt, setAlt] = useState("");
  const [url, setUrl] = useState("");
  const [urlAlt, setUrlAlt] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const [library, setLibrary] = useState<ImageRow[]>([]);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [libraryLoaded, setLibraryLoaded] = useState(false);

  const isCover = mode === "cover";

  function closeDialog() {
    if (!busy) onClose();
  }

  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  async function loadLibrary() {
    setLibraryLoading(true);
    setError("");

    const { data, error: loadError } = await supabase
      .from("images")
      .select("id, title, alt_text, url")
      .order("created_at", { ascending: false });

    if (loadError) {
      setError("Görsel kütüphanesi yüklenemedi: " + loadError.message);
    } else {
      setLibrary((data ?? []) as ImageRow[]);
    }

    setLibraryLoaded(true);
    setLibraryLoading(false);
  }

  function chooseFile(nextFile: File | null) {
    if (busy) return;

    setError("");

    if (!nextFile) {
      setFile(null);
      setPreview("");
      return;
    }

    if (!nextFile.type.startsWith("image/")) {
      setError("Yalnızca görsel dosyaları yüklenebilir.");
      return;
    }

    const baseName = nextFile.name.replace(/\.[^/.]+$/, "");
    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
    setAlt(baseName.replace(/[-_]+/g, " ").trim());
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragOver(false);
    chooseFile(event.dataTransfer.files?.[0] ?? null);
  }

  async function uploadImage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setError("Yüklemek için bir görsel seçin.");
      return;
    }

    setBusy(true);
    setError("");

    const baseName = file.name.replace(/\.[^/.]+$/, "").trim() || "gorsel";
    const extension =
      file.name
        .split(".")
        .pop()
        ?.toLowerCase()
        .replace(/[^a-z0-9]/g, "") || "jpg";
    const path = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 10)}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("images")
      .upload(path, file, { cacheControl: "31536000" });

    if (uploadError) {
      setError("Yükleme başarısız: " + uploadError.message);
      setBusy(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("images").getPublicUrl(path);

    const altText = alt.trim() || baseName;

    const { error: dbError } = await supabase.from("images").insert({
      title: baseName,
      alt_text: altText,
      url: publicUrl,
      storage_path: path,
    });

    if (dbError) {
      await supabase.storage.from("images").remove([path]);
      setError("Görsel kütüphaneye kaydedilemedi: " + dbError.message);
      setBusy(false);
      return;
    }

    onInsert({ src: publicUrl, alt: altText });
    onClose();
  }

  function insertUrl(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const src = url.trim();

    if (!src) {
      setError("Görsel adresi gerekli.");
      return;
    }

    if (!/^(https?:\/\/|\/\/|\/)/i.test(src)) {
      setError("Geçerli bir görsel URL'si girin.");
      return;
    }

    onInsert({ src, alt: urlAlt.trim() });
    onClose();
  }

  return (
    <EditorDialog
      title={isCover ? "Kapak görseli" : "Görsel ekle"}
      description={
        isCover
          ? "Yazının liste ve sosyal medya görünümünde kullanılacak görseli seçin."
          : "Bilgisayarınızdan yükleyin, kütüphaneden seçin veya doğrudan URL girin."
      }
      size="lg"
      onClose={closeDialog}
    >
      <div
        className="flex gap-1 rounded-md bg-canvas p-1"
        role="tablist"
        aria-label="Görsel kaynağı"
      >
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            disabled={busy}
            onClick={() => {
              setTab(item.id);
              setError("");

              if (item.id === "library" && !libraryLoaded) {
                void loadLibrary();
              }
            }}
            className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-[5px] px-3 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
              tab === item.id
                ? "bg-paper text-ink shadow-[0_1px_2px_rgba(32,26,24,0.08)]"
                : "text-muted hover:text-ink"
            }`}
          >
            <EditorIcon name={item.icon} className="h-3.5 w-3.5" />
            {item.label}
          </button>
        ))}
      </div>

      {tab === "upload" && (
        <form onSubmit={uploadImage} className="mt-5">
          <div
            role="button"
            tabIndex={0}
            onClick={() => fileInput.current?.click()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                fileInput.current?.click();
              }
            }}
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`group relative flex min-h-[220px] cursor-pointer items-center justify-center overflow-hidden rounded-md border-2 border-dashed transition-colors ${
              dragOver
                ? "border-seam bg-seam/5"
                : "border-hairline bg-canvas/60 hover:border-soft"
            }`}
          >
            {preview ? (
              <>
                {/* Object URL preview: next/image cannot optimise local blobs. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Seçilen görselin önizlemesi"
                  className="absolute inset-0 h-full w-full object-contain p-3"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-3 py-1.5 text-[11px] font-medium text-paper backdrop-blur">
                  Değiştir
                </span>
              </>
            ) : (
              <div className="px-6 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-paper text-seam">
                  <EditorIcon name="upload" className="h-4.5 w-4.5" />
                </span>
                <p className="mt-3 text-sm font-medium text-ink">
                  Görseli buraya sürükleyin
                </p>
                <p className="mt-1 text-xs text-muted">
                  veya dosya seçmek için tıklayın
                </p>
              </div>
            )}

            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                chooseFile(event.target.files?.[0] ?? null);
                event.target.value = "";
              }}
            />
          </div>

          {file && !isCover && (
            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-soft">
                Alternatif metin
              </span>
              <input
                type="text"
                value={alt}
                onChange={(event) => setAlt(event.target.value)}
                placeholder="Görseli kısa ve açıklayıcı biçimde tanımlayın"
                className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
              />
              <span className="text-[11px] leading-relaxed text-soft">
                Erişilebilirlik ve arama motorları için önerilir.
              </span>
            </label>
          )}

          {file && (
            <p className="mt-2 truncate text-xs text-muted">{file.name}</p>
          )}

          {error && (
            <p role="alert" className="mt-3 text-sm text-seam">
              {error}
            </p>
          )}

          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={closeDialog}
              className="min-h-10 rounded-md border border-hairline bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-soft"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={busy || !file}
              className="btn-primary min-h-10 px-5 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy
                ? "Yükleniyor…"
                : isCover
                  ? "Kapak olarak kullan"
                  : "Görseli ekle"}
            </button>
          </div>
        </form>
      )}

      {tab === "library" && (
        <div className="mt-5">
          {libraryLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-[4/3] animate-pulse rounded-md border border-hairline bg-canvas"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-md border border-seam/25 bg-seam/5 p-4">
              <p role="alert" className="text-sm text-seam">
                {error}
              </p>
              <button
                type="button"
                onClick={() => {
                  void loadLibrary();
                }}
                className="mt-3 min-h-10 rounded-md border border-hairline bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-soft"
              >
                Tekrar dene
              </button>
            </div>
          ) : library.length === 0 ? (
            <div className="rounded-md border border-hairline bg-canvas/60 px-5 py-10 text-center">
              <EditorIcon
                name="image"
                className="mx-auto h-6 w-6 text-soft"
              />
              <p className="mt-3 text-sm font-medium text-ink">
                Kütüphane henüz boş
              </p>
              <p className="mt-1 text-xs text-muted">
                Yükle sekmesinden ilk görselinizi ekleyin.
              </p>
            </div>
          ) : (
            <>
              <div className="grid max-h-[52vh] grid-cols-2 gap-3 overflow-y-auto pb-1 sm:grid-cols-3">
                {library.map((image) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => {
                      onInsert({
                        src: image.url,
                        alt: image.alt_text || image.title,
                      });
                      onClose();
                    }}
                    className="group overflow-hidden rounded-md border border-hairline bg-paper text-left transition-colors hover:border-seam/50 focus-visible:border-seam"
                    aria-label={`${image.title || image.alt_text} görselini ekle`}
                  >
                    <span className="block aspect-[4/3] overflow-hidden bg-canvas">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.url}
                        alt={image.alt_text || image.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="block truncate px-2.5 py-2 text-xs font-medium text-ink">
                      {image.title || "Görsel"}
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-soft">
                Eklemek için görsele tıklayın.
              </p>
            </>
          )}
        </div>
      )}

      {tab === "url" && (
        <form onSubmit={insertUrl} className="mt-5">
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-soft">
                Görsel URL
              </span>
              <input
                data-autofocus
                type="text"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  setError("");
                }}
                placeholder="https://…"
                className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
              />
            </label>

            {!isCover && (
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-widest text-soft">
                  Alternatif metin
                </span>
                <input
                  type="text"
                  value={urlAlt}
                  onChange={(event) => setUrlAlt(event.target.value)}
                  placeholder="Görseli kısa ve açıklayıcı biçimde tanımlayın"
                  className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
                />
              </label>
            )}

            {error && (
              <p role="alert" className="text-sm text-seam">
                {error}
              </p>
            )}
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={closeDialog}
              className="min-h-10 rounded-md border border-hairline bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-soft"
            >
              İptal
            </button>
            <button
              type="submit"
              className="btn-primary min-h-10 px-5 py-2 text-sm"
            >
              {isCover ? "Kapak olarak kullan" : "Görseli ekle"}
            </button>
          </div>
        </form>
      )}
    </EditorDialog>
  );
}
