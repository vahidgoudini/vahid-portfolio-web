"use client";

import { useEffect, useState } from "react";
import { Trash2, PlusCircle, Loader2, Pencil, XCircle, FileText } from "lucide-react";
import dynamic from 'next/dynamic';

const MDEditor = dynamic(() => import('@uiw/react-md-editor'), { ssr: false });

export function PagesManager() {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    title_fa: "", title_en: "", slug: "", content_fa: "", content_en: "", is_published: true
  });

  useEffect(() => { fetchPages(); }, []);

  const fetchPages = async () => {
    setLoading(true);
    const res = await fetch('/api/pages');
    if (res.ok) setPages(await res.json());
    setLoading(false);
  };

  const handleEditClick = (page: any) => {
    setEditingId(page.id);
    setFormData({
      title_fa: page.title_fa || "", title_en: page.title_en || "", slug: page.slug || "",
      content_fa: page.content_fa || "", content_en: page.content_en || "",
      is_published: page.is_published !== undefined ? !!page.is_published : true
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title_fa: "", title_en: "", slug: "", content_fa: "", content_en: "", is_published: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let finalSlug = formData.slug.trim();
    if (!finalSlug && formData.title_en) {
      finalSlug = formData.title_en;
    }
    finalSlug = finalSlug.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');

    const payload = { ...formData, slug: finalSlug };

    if (editingId) {
      const res = await fetch(`/api/pages/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated = await res.json();
        setPages(pages.map(p => p.id === editingId ? updated : p));
        handleCancelEdit();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در ویرایش: " + (err.error || res.statusText));
      }
    } else {
      const res = await fetch('/api/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const created = await res.json();
        setPages([created, ...pages]);
        handleCancelEdit();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در افزودن: " + (err.error || res.statusText));
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("آیا از حذف این صفحه مطمئن هستید؟")) {
      const res = await fetch(`/api/pages/${id}`, { method: 'DELETE' });
      if (res.ok) setPages(pages.filter(p => p.id !== id));
    }
  };

  const inputClass = "w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white";

  return (
    <div className="mt-8 flex flex-col gap-8">

      <div className="w-full p-8 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-6 flex items-center gap-2">
          {editingId ? <><Pencil className="w-5 h-5" /> ویرایش صفحه</> : <><PlusCircle className="w-5 h-5" /> ساخت صفحه جدید</>}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input required value={formData.title_fa} onChange={e => setFormData({...formData, title_fa: e.target.value})} placeholder="عنوان فارسی" className={inputClass} />
            <input required value={formData.title_en} onChange={e => setFormData({...formData, title_en: e.target.value})} placeholder="عنوان انگلیسی" className={inputClass} />
            <input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} placeholder="آدرس URL (مثلا: about-us)" className={inputClass} />
          </div>

          <div data-color-mode="light">
            <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">محتوای صفحه (فارسی)</label>
            <MDEditor value={formData.content_fa} onChange={(val) => setFormData({...formData, content_fa: val || ""})} height={400} />
          </div>

          <div data-color-mode="light" className="mt-4">
            <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">محتوای صفحه (انگلیسی)</label>
            <MDEditor value={formData.content_en} onChange={(val) => setFormData({...formData, content_en: val || ""})} height={400} />
          </div>

          <div className="flex gap-4 pt-2 items-center">
            <button type="submit" className="px-6 py-2.5 text-sm font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-lg">
              {editingId ? "ثبت تغییرات" : "ذخیره صفحه"}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} className="px-6 py-2.5 text-sm font-medium text-red-500 border border-red-500/30 rounded-lg flex items-center gap-1">
                <XCircle className="w-4 h-4" /> لغو
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="w-full p-8 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-6">صفحات فعلی</h3>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-neutral-400" /></div>
        ) : (
          <div className="space-y-3">
            {pages.map(page => (
              <div key={page.id} className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-zinc-900/50">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-neutral-400" />
                  <div>
                    <p className="font-medium text-vercel-black dark:text-vercel-white text-sm">{page.title_fa}</p>
                    <p className="text-xs text-neutral-500">/{page.slug}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditClick(page)} className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(page.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
