"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Youtube from "@tiptap/extension-youtube";
import { TableKit } from "@tiptap/extension-table";
import { Placeholder } from "@tiptap/extension-placeholder";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Eraser,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Table2,
  Underline,
  Undo2,
  Youtube as YoutubeIcon,
} from "lucide-react";
import { shrinkPhoto } from "@/lib/shrink-photo";
import type { ArticleStrings } from "@/lib/article-strings";

/** Uploads a picture for an article; the address to use in the text, or null. */
export async function uploadArticleImage(file: File): Promise<string | null> {
  const body = new FormData();
  const blob = file.type === "image/gif" ? file : await shrinkPhoto(file).catch(() => file);
  body.set("file", blob, file.type === "image/gif" ? file.name : "photo.jpg");
  const res = await fetch("/api/business/articles/images", { method: "POST", body }).catch(() => null);
  const data = res?.ok ? await res.json().catch(() => null) : null;
  return data?.url ?? null;
}

function Btn({ on, active, label, children, disabled }: { on: () => void; active?: boolean; label: string; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={on}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition disabled:opacity-30 ${active ? "bg-primary-100 text-primary-800" : "text-ink-700 hover:bg-mist-100"}`}
    >
      {children}
    </button>
  );
}

function Toolbar({ editor, S, onImage, uploading }: { editor: Editor; S: ArticleStrings; onImage: () => void; uploading: boolean }) {
  const st = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive("heading", { level: 2 }) ? "h2" : e.isActive("heading", { level: 3 }) ? "h3" : e.isActive("heading", { level: 4 }) ? "h4" : "p",
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      quote: e.isActive("blockquote"),
      ul: e.isActive("bulletList"),
      ol: e.isActive("orderedList"),
      link: e.isActive("link"),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      table: e.isActive("table"),
      undo: e.can().undo(),
      redo: e.can().redo(),
    }),
  });
  const c = () => editor.chain().focus();
  const sep = <span className="mx-0.5 h-6 w-px shrink-0 bg-ink-100" />;
  return (
    <div className="sticky top-0 z-20 border-b border-ink-100 bg-white/95 backdrop-blur">
      <div className="flex flex-wrap items-center gap-0.5 p-1.5">
        <select
          value={st.block}
          onChange={(e) => {
            const v = e.target.value;
            if (v === "p") c().setParagraph().run();
            else c().setHeading({ level: Number(v.slice(1)) as 2 | 3 | 4 }).run();
          }}
          className="h-9 rounded-lg border border-ink-100 bg-white px-2 text-sm font-semibold text-ink-800"
          aria-label={S.paragraph}
        >
          <option value="p">{S.paragraph}</option>
          <option value="h2">{S.h2}</option>
          <option value="h3">{S.h3}</option>
          <option value="h4">{S.h4}</option>
        </select>
        {sep}
        <Btn on={() => c().toggleBold().run()} active={st.bold} label={S.bold}>
          <Bold className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().toggleItalic().run()} active={st.italic} label={S.italic}>
          <Italic className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().toggleUnderline().run()} active={st.underline} label={S.underline}>
          <Underline className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().toggleStrike().run()} active={st.strike} label={S.strike}>
          <Strikethrough className="h-4 w-4" />
        </Btn>
        <Btn
          on={() => {
            const prev = editor.getAttributes("link").href as string | undefined;
            const url = window.prompt(S.linkPrompt, prev ?? "https://");
            if (url === null) return;
            if (!url.trim() || url.trim() === "https://") c().extendMarkRange("link").unsetLink().run();
            else c().extendMarkRange("link").setLink({ href: url.trim() }).run();
          }}
          active={st.link}
          label={S.link}
        >
          <Link2 className="h-4 w-4" />
        </Btn>
        {sep}
        <Btn on={() => c().toggleBulletList().run()} active={st.ul} label={S.bullets}>
          <List className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().toggleOrderedList().run()} active={st.ol} label={S.numbers}>
          <ListOrdered className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().toggleBlockquote().run()} active={st.quote} label={S.quote}>
          <Quote className="h-4 w-4" />
        </Btn>
        {sep}
        <Btn on={() => c().setTextAlign("left").run()} active={!st.center && !st.right} label={S.alignLeft}>
          <AlignLeft className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().setTextAlign("center").run()} active={st.center} label={S.alignCenter}>
          <AlignCenter className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().setTextAlign("right").run()} active={st.right} label={S.alignRight}>
          <AlignRight className="h-4 w-4" />
        </Btn>
        {sep}
        <Btn on={onImage} label={S.image} disabled={uploading}>
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4 text-emerald-600" />}
        </Btn>
        <Btn
          on={() => {
            const url = window.prompt(S.videoPrompt, "");
            if (url?.trim()) c().setYoutubeVideo({ src: url.trim() }).run();
          }}
          label={S.video}
        >
          <YoutubeIcon className="h-4 w-4 text-red-500" />
        </Btn>
        <Btn on={() => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} active={st.table} label={S.table}>
          <Table2 className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().setHorizontalRule().run()} label={S.hr}>
          <Minus className="h-4 w-4" />
        </Btn>
        {sep}
        <Btn on={() => c().unsetAllMarks().clearNodes().run()} label={S.clear}>
          <Eraser className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().undo().run()} label={S.undo} disabled={!st.undo}>
          <Undo2 className="h-4 w-4" />
        </Btn>
        <Btn on={() => c().redo().run()} label={S.redo} disabled={!st.redo}>
          <Redo2 className="h-4 w-4" />
        </Btn>
      </div>
      {st.table && (
        <div className="flex flex-wrap gap-1 border-t border-ink-100 px-2 py-1.5 text-xs font-semibold">
          <button type="button" onClick={() => c().addRowAfter().run()} className="rounded-md px-2 py-1 text-ink-700 hover:bg-mist-100">
            + {S.addRow}
          </button>
          <button type="button" onClick={() => c().addColumnAfter().run()} className="rounded-md px-2 py-1 text-ink-700 hover:bg-mist-100">
            + {S.addCol}
          </button>
          <button type="button" onClick={() => c().deleteTable().run()} className="rounded-md px-2 py-1 text-red-600 hover:bg-red-50">
            {S.delTable}
          </button>
        </div>
      )}
    </div>
  );
}

/** The article body editor: a WordPress-like toolbar over the text.
 * `initial` and `onChange` use the document as a JSON string. */
export function RichEditor({ initial, onChange, S, onError }: { initial: string; onChange: (json: string) => void; S: ArticleStrings; onError: (msg: string) => void }) {
  const file = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false, autolink: true, defaultProtocol: "https" } }),
      Image.configure({ HTMLAttributes: { class: "article-img" } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Youtube.configure({ nocookie: true, modestBranding: true }),
      TableKit.configure({ table: { resizable: false } }),
      Placeholder.configure({ placeholder: S.bodyPh }),
    ],
    content: (() => {
      try {
        return JSON.parse(initial);
      } catch {
        return "";
      }
    })(),
    editorProps: { attributes: { class: "article-body article-editor min-h-[50vh] px-4 py-5 outline-none sm:px-8 sm:py-8" } },
    onUpdate: ({ editor: e }) => onChange(JSON.stringify(e.getJSON())),
  });

  async function addImages(files: FileList | null) {
    if (!editor || !files?.length) return;
    setUploading(true);
    for (const f of Array.from(files).slice(0, 10)) {
      const url = await uploadArticleImage(f);
      if (!url) {
        onError(S.errImage);
        continue;
      }
      const alt = window.prompt(S.imageAltPrompt, "") ?? "";
      editor.chain().focus().setImage({ src: url, alt: alt.trim() }).run();
    }
    setUploading(false);
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100">
      <input ref={file} type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden onChange={(e) => (addImages(e.target.files), (e.target.value = ""))} />
      {editor && <Toolbar editor={editor} S={S} onImage={() => file.current?.click()} uploading={uploading} />}
      <EditorContent editor={editor} />
    </div>
  );
}
