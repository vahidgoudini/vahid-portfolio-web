"use client";

import { useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { createLowlight, common } from "lowlight";
import { Bold, Italic, List, ListOrdered, AlignRight, AlignLeft, Quote, Undo, Redo, ImagePlus, Loader2, Code2, FileCode, X } from "lucide-react";

const lowlight = createLowlight(common);

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export function TiptapEditor({ content, onChange, placeholder }: TiptapEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [showHtmlPanel, setShowHtmlPanel] = useState(false);
  const [htmlInput, setHtmlInput] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ codeBlock: false }),
      Image,
      Link.configure({ openOnClick: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      CodeBlockLowlight.configure({ lowlight }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "tiptap-content prose dark:prose-invert max-w-none min-h-[200px] max-h-[500px] overflow-y-auto p-4 focus:outline-none",
        dir: "rtl",
        "data-placeholder": placeholder || "شروع به تایپ کنید..."
      }
    },
  });

  const handleImageButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      if (res.ok) {
        const { publicUrl } = await res.json();
        editor.chain().focus().setImage({ src: publicUrl }).run();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در آپلود عکس: " + (err.error || res.statusText));
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleInsertHtml = () => {
    if (!editor || !htmlInput.trim()) return;
    editor.chain().focus().insertContent(htmlInput, {
      parseOptions: { preserveWhitespace: false },
    }).run();
    setHtmlInput("");
    setShowHtmlPanel(false);
  };

  if (!editor) {
    return null;
  }

  const btnClass = "p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-zinc-800 text-neutral-600 dark:text-neutral-300 transition-colors";

  return (
    <div className="rounded-lg border border-black/10 dark:border-white/10 overflow-hidden bg-white dark:bg-zinc-900">
      <div className="flex flex-wrap gap-1 p-2 border-b border-black/10 dark:border-white/10 bg-neutral-50 dark:bg-zinc-950">
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`${btnClass} ${editor.isActive("bold") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><Bold className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={`${btnClass} ${editor.isActive("italic") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><Italic className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`${btnClass} ${editor.isActive("heading", { level: 2 }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><span className="text-xs font-bold">H2</span></button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`${btnClass} ${editor.isActive("heading", { level: 3 }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><span className="text-xs font-bold">H3</span></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`${btnClass} ${editor.isActive("bulletList") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><List className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`${btnClass} ${editor.isActive("orderedList") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><ListOrdered className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`${btnClass} ${editor.isActive("blockquote") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><Quote className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={`${btnClass} ${editor.isActive("codeBlock") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><Code2 className="w-4 h-4" /></button>
        <button type="button" onClick={() => setShowHtmlPanel(!showHtmlPanel)} className={`${btnClass} ${showHtmlPanel ? "bg-neutral-200 dark:bg-zinc-700" : ""}`} title="درج HTML خام"><FileCode className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("right").run()} className={`${btnClass} ${editor.isActive({ textAlign: "right" }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><AlignRight className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign("left").run()} className={`${btnClass} ${editor.isActive({ textAlign: "left" }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><AlignLeft className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().undo().run()} className={btnClass}><Undo className="w-4 h-4" /></button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} className={btnClass}><Redo className="w-4 h-4" /></button>
        <button type="button" onClick={handleImageButtonClick} disabled={uploading} className={btnClass}>
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
      </div>

      {showHtmlPanel && (
        <div className="p-3 border-b border-black/10 dark:border-white/10 bg-neutral-50 dark:bg-zinc-950 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">کد HTML را اینجا پیست کنید</label>
            <button type="button" onClick={() => setShowHtmlPanel(false)} className="p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">
              <X className="w-4 h-4" />
            </button>
          </div>
          <textarea
            value={htmlInput}
            onChange={(e) => setHtmlInput(e.target.value)}
            rows={6}
            dir="ltr"
            placeholder="<div>...</div>"
            className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 outline-none focus:ring-2 focus:ring-vercel-develop text-vercel-black dark:text-vercel-white"
          />
          <button
            type="button"
            onClick={handleInsertHtml}
            className="px-4 py-1.5 text-xs font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-lg"
          >
            درج در متن
          </button>
        </div>
      )}

      <EditorContent editor={editor} />
    </div>
  );
}
