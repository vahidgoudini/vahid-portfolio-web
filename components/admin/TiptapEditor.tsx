"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { Bold, Italic, List, ListOrdered, AlignRight, AlignLeft, Quote, Undo, Redo } from "lucide-react";

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export function TiptapEditor({ content, onChange, placeholder }: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false }), // رفع ارور Duplicate extension
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    immediatelyRender: false, // رفع ارور و هشدار React 19
    editorProps: {
      attributes: {
        class: "tiptap-content prose dark:prose-invert max-w-none min-h-[200px] p-4 focus:outline-none",
        dir: "rtl",
        "data-placeholder": placeholder || "شروع به تایپ کنید..."
      }
    },
  });

  if (!editor) {
    return null;
  }

  const btnClass = "p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-zinc-800 text-neutral-600 dark:text-neutral-300 transition-colors";

  return (
    <div className="rounded-lg border border-black/10 dark:border-white/10 overflow-hidden bg-white dark:bg-zinc-900">
      {/* نوار ابزار */}
      <div className="flex flex-wrap gap-1 p-2 border-b border-black/10 dark:border-white/10 bg-neutral-50 dark:bg-zinc-950">
        <button onClick={() => editor.chain().focus().toggleBold().run()} className={`${btnClass} ${editor.isActive("bold") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><Bold className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()} className={`${btnClass} ${editor.isActive("italic") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><Italic className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`${btnClass} ${editor.isActive("heading", { level: 2 }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><span className="text-xs font-bold">H2</span></button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`${btnClass} ${editor.isActive("heading", { level: 3 }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><span className="text-xs font-bold">H3</span></button>
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={`${btnClass} ${editor.isActive("bulletList") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><List className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`${btnClass} ${editor.isActive("orderedList") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><ListOrdered className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`${btnClass} ${editor.isActive("blockquote") ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><Quote className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().setTextAlign("right").run()} className={`${btnClass} ${editor.isActive({ textAlign: "right" }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><AlignRight className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().setTextAlign("left").run()} className={`${btnClass} ${editor.isActive({ textAlign: "left" }) ? "bg-neutral-200 dark:bg-zinc-700" : ""}`}><AlignLeft className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().undo().run()} className={btnClass}><Undo className="w-4 h-4" /></button>
        <button onClick={() => editor.chain().focus().redo().run()} className={btnClass}><Redo className="w-4 h-4" /></button>
        {/* دکمه درج عکس */}
        <button onClick={() => {
          const url = prompt("آدرس عکس را وارد کنید (ابتدا عکس را در بخش کاور آپلود کنید و آدرسش را کپی کنید):");
          if (url) editor.chain().focus().setImage({ src: url }).run();
        }} className={btnClass}><span className="text-xs">📷 عکس</span></button>
      </div>
      
      {/* بدنه ادیتور */}
      <EditorContent editor={editor} />
    </div>
  );
}