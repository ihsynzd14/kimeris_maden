"use client";

import type { Editor } from "@tiptap/core";
import { useState, type FormEvent } from "react";
import EditorDialog from "./EditorDialog";

type YoutubeDialogProps = {
  editor: Editor;
  onClose: () => void;
};

const VIDEO_ID_PATTERNS = [
  /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
  /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  /(?:youtube\.com\/(?:embed|shorts|live)\/)([a-zA-Z0-9_-]{11})/,
];

function getVideoId(value: string) {
  for (const pattern of VIDEO_ID_PATTERNS) {
    const match = value.match(pattern);
    if (match?.[1]) return match[1];
  }

  return null;
}

export default function YoutubeDialog({
  editor,
  onClose,
}: YoutubeDialogProps) {
  const [url, setUrl] = useState("");
  const [start, setStart] = useState("");
  const [error, setError] = useState("");
  const videoId = getVideoId(url.trim());

  function insertVideo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const src = url.trim();

    if (!src) {
      setError("YouTube bağlantısı gerekli.");
      return;
    }

    if (!videoId) {
      setError("Geçerli bir YouTube video bağlantısı girin.");
      return;
    }

    const startTime = Number.parseInt(start, 10);

    const inserted = editor
      .chain()
      .focus()
      .setYoutubeVideo({
        src,
        width: "100%",
        height: 360,
        start: Number.isFinite(startTime) && startTime > 0 ? startTime : undefined,
      })
      .run();

    if (!inserted) {
      setError("Video eklenemedi. Bağlantıyı kontrol edin.");
      return;
    }

    onClose();
  }

  return (
    <EditorDialog
      title="YouTube videosu ekle"
      description="Video bağlantısını yapıştırın. Video, yazının içine duyarlı bir oynatıcı olarak gömülür."
      onClose={onClose}
    >
      <form onSubmit={insertVideo}>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-soft">
              Video bağlantısı
            </span>
            <input
              data-autofocus
              type="url"
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                setError("");
              }}
              placeholder="https://www.youtube.com/watch?v=…"
              className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
            />
          </label>

          <label className="flex w-36 flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-soft">
              Başlangıç (sn)
            </span>
            <input
              type="number"
              min="0"
              step="1"
              value={start}
              onChange={(event) => setStart(event.target.value)}
              placeholder="0"
              className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
            />
          </label>

          {videoId && (
            <div className="overflow-hidden rounded-md border border-hairline bg-canvas">
              <div className="relative aspect-video">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                  alt="YouTube video önizlemesi"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink/80 text-paper backdrop-blur-sm">
                    <svg
                      viewBox="0 0 24 24"
                      className="ml-0.5 h-5 w-5"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="m8 5 11 7-11 7V5Z" />
                    </svg>
                  </span>
                </span>
              </div>
            </div>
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
            onClick={onClose}
            className="min-h-10 rounded-md border border-hairline bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-soft"
          >
            İptal
          </button>
          <button
            type="submit"
            className="btn-primary min-h-10 px-5 py-2 text-sm"
          >
            Videoyu ekle
          </button>
        </div>
      </form>
    </EditorDialog>
  );
}
