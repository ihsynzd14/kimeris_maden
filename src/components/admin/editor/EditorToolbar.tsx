"use client";

import type { Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import type { ReactNode } from "react";
import { EditorIcon } from "./EditorIcons";

type ToolbarProps = {
  editor: Editor;
  onOpenLink: () => void;
  onOpenImage: () => void;
  onOpenYoutube: () => void;
};

type ToolButtonProps = {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
};

function ToolButton({
  label,
  active = false,
  disabled = false,
  onClick,
  children,
}: ToolButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={`inline-flex h-9 min-w-9 items-center justify-center rounded-[5px] px-1.5 transition-colors active:scale-[0.96] disabled:pointer-events-none disabled:opacity-30 ${
        active
          ? "bg-ink text-paper hover:bg-seam"
          : "text-muted hover:bg-canvas hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-5 w-px shrink-0 bg-hairline" aria-hidden />;
}

export default function EditorToolbar({
  editor,
  onOpenLink,
  onOpenImage,
  onOpenYoutube,
}: ToolbarProps) {
  const state = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => {
      return {
        bold: currentEditor.isActive("bold"),
        italic: currentEditor.isActive("italic"),
        underline: currentEditor.isActive("underline"),
        strike: currentEditor.isActive("strike"),
        bulletList: currentEditor.isActive("bulletList"),
        orderedList: currentEditor.isActive("orderedList"),
        blockquote: currentEditor.isActive("blockquote"),
        code: currentEditor.isActive("code"),
        link: currentEditor.isActive("link"),
        alignLeft: currentEditor.isActive({ textAlign: "left" }),
        alignCenter: currentEditor.isActive({ textAlign: "center" }),
        alignRight: currentEditor.isActive({ textAlign: "right" }),
        alignJustify: currentEditor.isActive({ textAlign: "justify" }),
        block: currentEditor.isActive("heading", { level: 2 })
          ? "2"
          : currentEditor.isActive("heading", { level: 3 })
            ? "3"
            : "p",
        canUndo: currentEditor.can().undo(),
        canRedo: currentEditor.can().redo(),
      };
    },
  });

  return (
    <div
      role="toolbar"
      aria-label="Metin biçimlendirme"
      className="flex flex-wrap items-center gap-0.5"
    >
      <select
        value={state.block}
        onChange={(event) => {
          const value = event.target.value;

          if (value === "p") {
            editor.chain().focus().setParagraph().run();
          } else {
            editor
              .chain()
              .focus()
              .setHeading({ level: Number(value) as 2 | 3 })
              .run();
          }
        }}
        aria-label="Metin biçimi"
        className="mr-1 h-9 rounded-[5px] border border-hairline bg-paper px-2 text-xs font-bold text-ink outline-none transition-colors hover:border-soft focus-visible:border-seam"
      >
        <option value="p">Paragraf</option>
        <option value="2">Başlık 2</option>
        <option value="3">Başlık 3</option>
      </select>

      <ToolButton
        label="Kalın (Ctrl+B)"
        active={state.bold}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <EditorIcon name="bold" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="İtalik (Ctrl+I)"
        active={state.italic}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <EditorIcon name="italic" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Altı çizili (Ctrl+U)"
        active={state.underline}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <EditorIcon name="underline" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Üstü çizili"
        active={state.strike}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <EditorIcon name="strike" className="h-4 w-4" />
      </ToolButton>

      <Divider />

      <ToolButton
        label="Madde listesi"
        active={state.bulletList}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <EditorIcon name="bulletList" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Numaralı liste"
        active={state.orderedList}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <EditorIcon name="orderedList" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Alıntı"
        active={state.blockquote}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <EditorIcon name="quote" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Satır içi kod"
        active={state.code}
        onClick={() => editor.chain().focus().toggleCode().run()}
      >
        <EditorIcon name="code" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Ayırıcı çizgi"
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
      >
        <EditorIcon name="divider" className="h-4 w-4" />
      </ToolButton>

      <Divider />

      <ToolButton
        label="Sola hizala"
        active={state.alignLeft}
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
      >
        <EditorIcon name="alignLeft" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Ortala"
        active={state.alignCenter}
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
      >
        <EditorIcon name="alignCenter" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Sağa hizala"
        active={state.alignRight}
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
      >
        <EditorIcon name="alignRight" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="İki yana yasla"
        active={state.alignJustify}
        onClick={() => editor.chain().focus().setTextAlign("justify").run()}
      >
        <EditorIcon name="alignJustify" className="h-4 w-4" />
      </ToolButton>

      <Divider />

      <ToolButton label="Bağlantı ekle veya düzenle" active={state.link} onClick={onOpenLink}>
        <EditorIcon name="link" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Geri al (Ctrl+Z)"
        disabled={!state.canUndo}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <EditorIcon name="undo" className="h-4 w-4" />
      </ToolButton>
      <ToolButton
        label="Yinele (Ctrl+Shift+Z)"
        disabled={!state.canRedo}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <EditorIcon name="redo" className="h-4 w-4" />
      </ToolButton>

      <Divider />

      <div className="ml-auto flex items-center gap-1">
        <button
          type="button"
          title="Görsel ekle"
          aria-label="Görsel ekle"
          onMouseDown={(event) => event.preventDefault()}
          onClick={onOpenImage}
          className="inline-flex h-9 items-center gap-1.5 rounded-[5px] border border-hairline bg-paper px-2.5 text-xs font-semibold text-ink transition-colors hover:border-seam/50 hover:bg-canvas active:scale-[0.98]"
        >
          <EditorIcon name="image" className="h-4 w-4 text-seam" />
          <span className="hidden sm:inline">Görsel</span>
        </button>
        <button
          type="button"
          title="YouTube videosu ekle"
          aria-label="YouTube videosu ekle"
          onMouseDown={(event) => event.preventDefault()}
          onClick={onOpenYoutube}
          className="inline-flex h-9 items-center gap-1.5 rounded-[5px] border border-hairline bg-paper px-2.5 text-xs font-semibold text-ink transition-colors hover:border-seam/50 hover:bg-canvas active:scale-[0.98]"
        >
          <EditorIcon name="youtube" className="h-4 w-4 text-seam" />
          <span className="hidden sm:inline">Video</span>
        </button>
      </div>
    </div>
  );
}
