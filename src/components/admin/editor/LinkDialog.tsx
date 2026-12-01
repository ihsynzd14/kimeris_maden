"use client";

import type { Editor } from "@tiptap/core";
import { useState, type FormEvent } from "react";
import EditorDialog from "./EditorDialog";

type LinkDialogProps = {
  editor: Editor;
  onClose: () => void;
};

function normalizeUrl(value: string) {
  const trimmed = value.trim();

  if (!trimmed) return "";
  if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(trimmed)) return trimmed;

  return `https://${trimmed}`;
}

export default function LinkDialog({ editor, onClose }: LinkDialogProps) {
  const { from, to } = editor.state.selection;
  const selectedText = editor.state.doc.textBetween(from, to, " ");
  const hasSelection = selectedText.trim().length > 0;
  const isEditingLink = editor.isActive("link");
  const existingHref = (editor.getAttributes("link").href as string) || "";

  const [url, setUrl] = useState(existingHref);
  const [label, setLabel] = useState(selectedText);
  const [error, setError] = useState("");

  function applyLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const href = normalizeUrl(url);

    if (!href) {
      setError("Bağlantı adresi gerekli.");
      return;
    }

    let applied = false;

    if (isEditingLink) {
      applied = editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href })
        .run();
    } else if (hasSelection) {
      applied = editor.chain().focus().setLink({ href }).run();
    } else {
      applied = editor
        .chain()
        .focus()
        .insertContent({
          type: "text",
          text: label.trim() || href,
          marks: [{ type: "link", attrs: { href } }],
        })
        .run();
    }

    if (!applied) {
      setError("Bağlantı eklenemedi.");
      return;
    }

    onClose();
  }

  function removeLink() {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    onClose();
  }

  return (
    <EditorDialog
      title={isEditingLink ? "Bağlantıyı düzenle" : "Bağlantı ekle"}
      description="Web adresi, e-posta veya sayfa içi bağlantı ekleyin."
      onClose={onClose}
    >
      <form onSubmit={applyLink}>
        <div className="flex flex-col gap-4">
          {hasSelection && (
            <div className="rounded-md border border-hairline bg-canvas/60 px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-soft">
                Seçili metin
              </p>
              <p className="mt-1 truncate text-sm text-ink">
                {selectedText}
              </p>
            </div>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-soft">
              Bağlantı adresi
            </span>
            <input
              data-autofocus
              type="text"
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                setError("");
              }}
              placeholder="https://ornek.com"
              className="min-h-11 rounded-md border border-hairline bg-paper px-4 text-sm text-ink outline-none transition-colors focus-visible:border-seam"
            />
          </label>

          {!hasSelection && !isEditingLink && (
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-soft">
                Görünen metin
              </span>
              <input
                type="text"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder="Boş bırakılırsa adres yazılır"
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

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          {isEditingLink && (
            <button
              type="button"
              onClick={removeLink}
              className="mr-auto min-h-10 rounded-md px-3 text-sm font-medium text-muted transition-colors hover:bg-seam/10 hover:text-seam"
            >
              Bağlantıyı kaldır
            </button>
          )}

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
            {isEditingLink ? "Güncelle" : "Bağlantı ekle"}
          </button>
        </div>
      </form>
    </EditorDialog>
  );
}
