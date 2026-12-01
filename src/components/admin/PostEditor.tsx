"use client";

import ImageExtension from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Youtube from "@tiptap/extension-youtube";
import type { Editor, JSONContent } from "@tiptap/core";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { EditorIcon } from "./editor/EditorIcons";
import LinkDialog from "./editor/LinkDialog";
import MediaDialog from "./editor/MediaDialog";
import EditorToolbar from "./editor/EditorToolbar";
import YoutubeDialog from "./editor/YoutubeDialog";

type PostEditorProps = {
  initialTitle: string;
  initialSlug: string;
  initialExcerpt: string;
  initialContent: object | null;
  initialCategory: string;
  initialCoverUrl: string;
  initialStatus: string;
  initialPublishedAt: string | null;
  postId: string | null;
  authorId: string;
};

type MediaTarget = "content" | "cover" | null;

const CATEGORIES = [
  "Kurumsal",
  "Projeler",
  "Sürdürülebilirlik",
  "Etkinlikler",
  "Duyurular",
];

const STATUS_OPTIONS = [
  { value: "draft", label: "Taslak" },
  { value: "published", label: "Yayında" },
  { value: "archived", label: "Arşivde" },
];

const TURKISH_CHARACTERS: Record<string, string> = {
  ç: "c",
  Ç: "c",
  ğ: "g",
  Ğ: "g",
  ı: "i",
  İ: "i",
  ö: "o",
  Ö: "o",
  ş: "s",
  Ş: "s",
  ü: "u",
  Ü: "u",
};

function slugify(value: string) {
  return value
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (character) => TURKISH_CHARACTERS[character] ?? character)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizeContent(value: object | null | undefined): JSONContent {
  if (!value || Array.isArray(value)) {
    return { type: "doc", content: [{ type: "paragraph" }] };
  }

  return value as JSONContent;
}

function EditorStats({ editor }: { editor: Editor }) {
  const stats = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => {
      const text = currentEditor.getText();
      const trimmed = text.trim();

      return {
        words: trimmed ? trimmed.split(/\s+/).length : 0,
        characters: text.length,
      };
    },
  });

  return (
    <span className="text-muted">
      {stats.words} kelime
      <span className="px-1.5 text-soft">·</span>
      {stats.characters} karakter
      <span className="hidden pl-1.5 text-soft sm:inline">
        · Ctrl+S ile kaydet
      </span>
    </span>
  );
}

export default function PostEditor({
  initialTitle,
  initialSlug,
  initialExcerpt,
  initialContent,
  initialCategory,
  initialCoverUrl,
  initialStatus,
  initialPublishedAt,
  postId,
  authorId,
}: PostEditorProps) {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();

  const [title, setTitle] = useState(initialTitle);
  const [slug, setSlug] = useState(initialSlug);
  const [slugTouched, setSlugTouched] = useState(false);
  const [excerpt, setExcerpt] = useState(initialExcerpt);
  const [category, setCategory] = useState(initialCategory);
  const [coverUrl, setCoverUrl] = useState(initialCoverUrl);
  const [status, setStatus] = useState(initialStatus);
  const [publishedAt, setPublishedAt] = useState(initialPublishedAt);
  const [currentPostId, setCurrentPostId] = useState(postId);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [mediaTarget, setMediaTarget] = useState<MediaTarget>(null);
  const [youtubeOpen, setYoutubeOpen] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);

  const titleRef = useRef<HTMLInputElement>(null);
  const slugRef = useRef<HTMLInputElement>(null);
  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveRef = useRef<(newStatus?: string) => void>(() => {});

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          linkOnPaste: true,
          HTMLAttributes: {
            rel: "noopener noreferrer nofollow",
            target: "_blank",
          },
        },
      }),
      Placeholder.configure({
        placeholder:
          "Yazınızı buraya yazın… Görsel, video ve bağlantı eklemek için araç çubuğunu kullanın.",
      }),
      ImageExtension.configure({
        allowBase64: false,
        HTMLAttributes: { class: "editor-image" },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Youtube.configure({
        nocookie: true,
        width: "100%",
        height: 360,
        controls: true,
        modestBranding: true,
        rel: 0,
        HTMLAttributes: { class: "editor-youtube-frame" },
      }),
    ],
    content: normalizeContent(initialContent),
    editorProps: {
      attributes: {
        class: "focus:outline-none",
        "aria-label": "Yazı içeriği",
      },
    },
  });

  useEffect(() => {
    return () => {
      if (savedTimer.current) clearTimeout(savedTimer.current);
    };
  }, []);

  async function save(newStatus?: string) {
    const nextStatus = newStatus ?? status;
    const cleanTitle = title.trim();
    const cleanSlug = slug.trim();

    if (!cleanTitle) {
      setError("Yazı başlığı gerekli.");
      titleRef.current?.focus();
      return;
    }

    if (!cleanSlug) {
      setError("Slug gerekli.");
      slugRef.current?.focus();
      return;
    }

    if (!editor) {
      setError("Düzenleyici henüz hazır değil. Bir saniye sonra tekrar deneyin.");
      return;
    }

    setSaving(true);
    setSaved(false);
    setError("");

    const publishedStamp =
      nextStatus === "published"
        ? publishedAt ?? new Date().toISOString()
        : null;

    const payload: Record<string, unknown> = {
      title: cleanTitle,
      slug: cleanSlug,
      excerpt: excerpt.trim(),
      content: editor.getJSON(),
      category,
      cover_image_url: coverUrl.trim() || null,
      status: nextStatus,
    };

    if (publishedStamp) payload.published_at = publishedStamp;

    let errorMessage = "";
    let insertedId: string | null = null;

    if (currentPostId) {
      payload.updated_at = new Date().toISOString();

      const { error: updateError } = await supabase
        .from("posts")
        .update(payload)
        .eq("id", currentPostId);

      errorMessage = updateError?.message ?? "";
    } else {
      payload.author_id = authorId;

      const { data, error: insertError } = await supabase
        .from("posts")
        .insert(payload)
        .select("id")
        .single();

      errorMessage = insertError?.message ?? "";
      insertedId = (data as { id?: string } | null)?.id ?? null;
    }

    if (errorMessage) {
      setError("Kayıt hatası: " + errorMessage);
      setSaving(false);
      return;
    }

    setStatus(nextStatus);

    if (publishedStamp) setPublishedAt(publishedStamp);

    if (insertedId) {
      setCurrentPostId(insertedId);
      router.replace(`/admin/posts/${insertedId}`);
    }

    setSaving(false);
    setSaved(true);

    if (savedTimer.current) clearTimeout(savedTimer.current);
    savedTimer.current = setTimeout(() => setSaved(false), 2500);
  }

  useEffect(() => {
    saveRef.current = save;
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey)) return;
      if (event.key.toLowerCase() !== "s") return;

      // Let the open dialog handle its own keyboard behavior.
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;

      event.preventDefault();
      saveRef.current();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function handleMediaInsert({ src, alt }: { src: string; alt: string }) {
    if (mediaTarget === "cover") {
      setCoverUrl(src);
      return;
    }

    editor?.chain().focus().setImage({ src, alt }).run();
  }

  const primaryLabel = saving
    ? "Kaydediliyor…"
    : status === "published" && currentPostId
      ? "Güncelle"
      : "Yayınla";

  const categoryOptions = CATEGORIES.includes(category)
    ? CATEGORIES
    : [category, ...CATEGORIES];

  return (
    <div className="mx-auto w-full max-w-[1180px]">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <Link
            href="/admin/posts"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-seam"
          >
            <EditorIcon name="arrowLeft" className="h-3.5 w-3.5" />
            Yazılar
          </Link>

          <h1 className="mt-2 font-display text-2xl font-bold text-ink sm:text-[1.75rem]">
            {currentPostId ? "Yazıyı Düzenle" : "Yeni Yazı"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {currentPostId
              ? "İçeriği güncelleyin, ardından değişiklikleri kaydedin."
              : "Başlıkla başlayın; içeriği zengin metin araçlarıyla oluşturun."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => save("draft")}
            disabled={saving}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-hairline bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-soft disabled:cursor-not-allowed disabled:opacity-50"
          >
            Taslak Kaydet
          </button>
          <button
            type="button"
            onClick={() => save("published")}
            disabled={saving}
            title="Klavye kısayolu: Ctrl+S"
            className="btn-primary min-h-11 gap-2 px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && (
              <span
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-paper/35 border-t-paper"
                aria-hidden="true"
              />
            )}
            {primaryLabel}
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-seam/25 bg-seam/10 px-4 py-3 text-sm text-seam"
        >
          {error}
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-5">
          <section className="rounded-lg border border-hairline bg-paper p-5 sm:p-6">
            <label
              htmlFor="post-title"
              className="text-xs font-bold uppercase tracking-widest text-soft"
            >
              Başlık
            </label>
            <input
              id="post-title"
              ref={titleRef}
              type="text"
              value={title}
              onChange={(event) => {
                const nextTitle = event.target.value;
                setTitle(nextTitle);

                if (!currentPostId && !slugTouched) {
                  setSlug(slugify(nextTitle));
                }
              }}
              placeholder="Yazı başlığı"
              className="mt-2 w-full rounded-sm bg-transparent font-display text-2xl font-bold leading-tight text-ink outline-none placeholder:text-soft focus-visible:ring-2 focus-visible:ring-seam/25 focus-visible:ring-offset-4 sm:text-[2rem]"
            />
            <p className="mt-2 text-xs text-soft">
              Kısa, açık ve arama motoruna uygun bir başlık yazın.
            </p>
          </section>

          <section className="post-editor rounded-lg border border-hairline bg-paper">
            <div className="sticky top-16 z-20 rounded-t-[7px] border-b border-hairline bg-paper/95 px-2 py-2 backdrop-blur-xl sm:px-3">
              {editor ? (
                <EditorToolbar
                  editor={editor}
                  onOpenLink={() => setLinkOpen(true)}
                  onOpenImage={() => setMediaTarget("content")}
                  onOpenYoutube={() => setYoutubeOpen(true)}
                />
              ) : (
                <div
                  className="h-12 animate-pulse rounded-md bg-canvas/70"
                  aria-hidden="true"
                />
              )}
            </div>

            {editor ? (
              <EditorContent editor={editor} />
            ) : (
              <div className="flex min-h-[420px] items-center justify-center px-6 py-8 text-sm text-muted">
                Düzenleyici yükleniyor…
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-[7px] border-t border-hairline px-4 py-2.5 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-seam" />
                Zengin metin
              </span>
              {editor ? (
                <EditorStats editor={editor} />
              ) : (
                <span className="text-muted">
                  0 kelime
                  <span className="px-1.5 text-soft">·</span>
                  0 karakter
                </span>
              )}
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <section className="rounded-lg border border-hairline bg-paper p-5">
            <h2 className="font-display text-sm font-bold text-ink">
              Yayın ayarları
            </h2>

            <div className="mt-4 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-widest text-soft">
                  Durum
                </span>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="min-h-11 rounded-md border border-hairline bg-paper px-3 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-widest text-soft">
                  Kategori
                </span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="min-h-11 rounded-md border border-hairline bg-paper px-3 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
                >
                  {categoryOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-widest text-soft">
                  Slug
                </span>
                <input
                  ref={slugRef}
                  type="text"
                  value={slug}
                  onChange={(event) => {
                    setSlug(event.target.value);
                    setSlugTouched(true);
                  }}
                  placeholder="ornek-yazi-basligi"
                  className="min-h-11 rounded-md border border-hairline bg-paper px-3 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
                />
                <span className="text-[11px] leading-relaxed text-soft">
                  Başlıktan otomatik oluşturulur; gerekirse düzenleyin.
                </span>
              </label>
            </div>
          </section>

          <section className="rounded-lg border border-hairline bg-paper p-5">
            <h2 className="font-display text-sm font-bold text-ink">
              Kapak görseli
            </h2>

            <div className="mt-3 aspect-[16/9] overflow-hidden rounded-md border border-hairline bg-canvas">
              {coverUrl ? (
                // Dynamic Supabase URL; next/image remote patterns are not configured.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverUrl}
                  alt="Kapak görseli önizlemesi"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center px-4 text-center">
                  <EditorIcon
                    name="image"
                    className="h-5 w-5 text-soft"
                  />
                  <p className="mt-2 text-xs text-muted">
                    Kapak görseli seçilmedi
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setMediaTarget("cover")}
                className="min-h-10 flex-1 rounded-md border border-hairline bg-paper px-3 text-sm font-medium text-ink transition-colors hover:border-soft"
              >
                {coverUrl ? "Değiştir" : "Görsel Seç"}
              </button>

              {coverUrl && (
                <button
                  type="button"
                  onClick={() => setCoverUrl("")}
                  aria-label="Kapak görselini kaldır"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-seam/10 hover:text-seam"
                >
                  <EditorIcon name="trash" className="h-4 w-4" />
                </button>
              )}
            </div>

            <details className="group mt-3">
              <summary className="cursor-pointer list-none text-[11px] font-medium text-muted transition-colors hover:text-seam">
                URL ile ekle
              </summary>
              <input
                type="text"
                value={coverUrl}
                onChange={(event) => setCoverUrl(event.target.value)}
                placeholder="https://…"
                className="mt-2 w-full min-h-10 rounded-md border border-hairline bg-paper px-3 text-xs text-ink outline-none transition-colors focus-visible:border-seam"
              />
            </details>
          </section>

          <section className="rounded-lg border border-hairline bg-paper p-5">
            <label
              htmlFor="post-excerpt"
              className="font-display text-sm font-bold text-ink"
            >
              Özet
            </label>
            <textarea
              id="post-excerpt"
              value={excerpt}
              onChange={(event) => setExcerpt(event.target.value)}
              rows={5}
              placeholder="Yazıyı liste ve kartlarda temsil eden kısa bir özet…"
              className="mt-3 w-full resize-y rounded-md border border-hairline bg-paper px-3 py-2.5 text-sm leading-relaxed text-ink outline-none transition-colors focus-visible:border-seam"
            />
            <div className="mt-1.5 flex justify-between gap-3 text-[11px] text-soft">
              <span>Kartlarda görünen kısa açıklama.</span>
              <span className="shrink-0">{excerpt.length}</span>
            </div>
          </section>
        </aside>
      </div>

      {saved && (
        <div
          role="status"
          aria-live="polite"
          className="editor-toast fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2.5 text-xs font-medium text-ink shadow-[0_12px_32px_rgba(32,26,24,0.16)] sm:bottom-8 sm:right-8"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-seam/10 text-seam">
            <EditorIcon name="check" className="h-3 w-3" />
          </span>
          Kaydedildi
        </div>
      )}

      {mediaTarget && (
        <MediaDialog
          mode={mediaTarget}
          onInsert={handleMediaInsert}
          onClose={() => setMediaTarget(null)}
        />
      )}

      {editor && linkOpen && (
        <LinkDialog editor={editor} onClose={() => setLinkOpen(false)} />
      )}

      {editor && youtubeOpen && (
        <YoutubeDialog editor={editor} onClose={() => setYoutubeOpen(false)} />
      )}
    </div>
  );
}
