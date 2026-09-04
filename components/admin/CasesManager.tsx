"use client";

import { useEffect, useState } from "react";
import { Trash2, PlusCircle, Loader2, UploadCloud, Pencil, XCircle } from "lucide-react";

export function CasesManager() {
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    title_fa: "", title_en: "", slug: "",
    categories_fa: "", categories_en: "",
    description_fa: "", description_en: "", image_url: "", tags: "",
    client_name: "", year: "", industry: "", content_fa: "", content_en: "",
    gallery: ""
  });

  useEffect(() => { fetchCases(); }, []);

  const fetchCases = async () => {
    setLoading(true);
    const res = await fetch('/api/cases');
    if (res.ok) setCases(await res.json());
    setLoading(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    if (res.ok) {
      const { publicUrl } = await res.json();
      setFormData({ ...formData, image_url: publicUrl });
    } else {
      const err = await res.json().catch(() => ({}));
      alert("خطا در آپلود عکس: " + (err.error || res.statusText));
    }
    setUploading(false);
  };

  const handleEditClick = (project: any) => {
    setEditingId(project.id);
    setFormData({
      title_fa: project.title_fa || "", title_en: project.title_en || "", slug: project.slug || "",
      categories_fa: project.categories_fa ? project.categories_fa.join(', ') : (project.category_fa || ""),
      categories_en: project.categories_en ? project.categories_en.join(', ') : (project.category_en || ""),
      description_fa: project.description_fa || "", description_en: project.description_en || "",
      image_url: project.image_url || "", tags: project.tags ? project.tags.join(', ') : "",
      client_name: project.client_name || "", year: project.year || "", industry: project.industry || "",
      content_fa: project.content_fa || "", content_en: project.content_en || "",
      gallery: project.gallery ? project.gallery.join(', ') : ""
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title_fa: "", title_en: "", slug: "", categories_fa: "", categories_en: "", description_fa: "", description_en: "", image_url: "", tags: "", client_name: "", year: "", industry: "", content_fa: "", content_en: "", gallery: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(Boolean);
    const galleryArray = formData.gallery.split(',').map(url => url.trim()).filter(Boolean);
    const catsFaArray = formData.categories_fa.split(',').map(c => c.trim()).filter(Boolean);
    const catsEnArray = formData.categories_en.split(',').map(c => c.trim()).filter(Boolean);

    let finalSlug = formData.slug;
    if (!finalSlug && formData.title_en) {
      finalSlug = formData.title_en.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
    }

    const payload = {
      title_fa: formData.title_fa, title_en: formData.title_en, slug: finalSlug,
      categories_fa: catsFaArray, categories_en: catsEnArray,
      description_fa: formData.description_fa, description_en: formData.description_en,
      image_url: formData.image_url, tags: tagsArray, gallery: galleryArray,
      client_name: formData.client_name, year: formData.year, industry: formData.industry,
      content_fa: formData.content_fa, content_en: formData.content_en
    };

    if (editingId) {
      const res = await fetch(`/api/cases/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated = await res.json();
        setCases(cases.map(c => c.id === editingId ? updated : c));
        handleCancelEdit();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در ویرایش: " + (err.error || res.statusText));
      }
    } else {
      const res = await fetch('/api/cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, is_published: true }),
      });
      if (res.ok) {
        const created = await res.json();
        setCases([created, ...cases]);
        setFormData({ title_fa: "", title_en: "", slug: "", categories_fa: "", categories_en: "", description_fa: "", description_en: "", image_url: "", tags: "", client_name: "", year: "", industry: "", content_fa: "", content_en: "", gallery: "" });
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در افزودن: " + (err.error || res.statusText));
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("آیا از حذف این نمونه‌کار مطمئن هستید؟")) {
      const res = await fetch(`/api/cases/${id}`, { method: 'DELETE' });
      if (res.ok) setCases(cases.filter(c => c.id !== id));
    }
  };

  const inputClass = "w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white";

  return (
    <div className="mt-8 flex flex-col gap-8">

      <div className="w-full p-8 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-6 flex items-center gap-2">
          {editingId ? <><Pencil className="w-5 h-5" /> ویرایش نمونه‌کار</> : <><PlusCircle className="w-5 h-5" /> افزودن نمونه‌کار جدید</>}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">عکس پروژه</label>
              {formData.image_url ? (
                <div className="relative w-full h-32 rounded-lg overflow-hidden">
                  <img src={formData.image_url} alt="preview" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setFormData({...formData, image_url: ""})} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full text-xs">X</button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-zinc-900">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    {uploading ? <Loader2 className="w-6 h-6 animate-spin text-neutral-400" /> : <UploadCloud className="w-6 h-6 text-neutral-400" />}
                    <p className="text-xs text-neutral-500 mt-2">آپلود کاور</p>
                  </div>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              )}
            </div>

            <div className="md:col-span-2 space-y-3">
              <input required value={formData.title_fa} onChange={e => setFormData({...formData, title_fa: e.target.value})} placeholder="عنوان فارسی" className={inputClass} />
              <input required value={formData.title_en} onChange={e => setFormData({...formData, title_en: e.target.value})} placeholder="عنوان انگلیسی" className={inputClass} />
              <input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} placeholder="آدرس URL (اختیوری)" className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-black/5 dark:border-white/5">
            <input value={formData.client_name} onChange={e => setFormData({...formData, client_name: e.target.value})} placeholder="نام مشتری" className={inputClass} />
            <input value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} placeholder="سال" className={inputClass} />
            <input value={formData.industry} onChange={e => setFormData({...formData, industry: e.target.value})} placeholder="حوزه کار" className={inputClass} />
            <input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} placeholder="تگ‌ها (AI, React)" className={inputClass} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-vercel-develop uppercase mb-2">دسته‌بندی‌های فارسی (با کاما جدا کنید)</label>
              <input required value={formData.categories_fa} onChange={e => setFormData({...formData, categories_fa: e.target.value})} placeholder="مثال: هوش مصنوعی, زیرساخت" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-bold text-vercel-develop uppercase mb-2">دسته‌بندی‌های انگلیسی (با کاما جدا کنید)</label>
              <input required value={formData.categories_en} onChange={e => setFormData({...formData, categories_en: e.target.value})} placeholder="Example: AI, Infrastructure" className={inputClass} />
            </div>
          </div>

          <textarea required value={formData.description_fa} onChange={e => setFormData({...formData, description_fa: e.target.value})} placeholder="خلاصه کوتاه (Excerpt) فارسی" rows={2} className={inputClass}></textarea>
          <textarea required value={formData.description_en} onChange={e => setFormData({...formData, description_en: e.target.value})} placeholder="خلاصه کوتاه انگلیسی" rows={2} className={inputClass}></textarea>

          <textarea value={formData.content_fa} onChange={e => setFormData({...formData, content_fa: e.target.value})} placeholder="متن کامل توضیحات پروژه (HTML) فارسی" rows={5} className={`${inputClass} font-mono`}></textarea>
          <textarea value={formData.content_en} onChange={e => setFormData({...formData, content_en: e.target.value})} placeholder="متن کامل توضیحات پروژه (HTML) انگلیسی" rows={5} className={`${inputClass} font-mono`}></textarea>

          <div className="pt-4 border-t border-black/5 dark:border-white/5">
            <label className="block text-xs font-bold text-vercel-develop uppercase mb-2">گالری تصاویر (آدرس عکس‌ها با کاما)</label>
            <textarea value={formData.gallery} onChange={e => setFormData({...formData, gallery: e.target.value})} placeholder="https://...jpg, https://...jpg" rows={3} className={`${inputClass} font-mono`}></textarea>
          </div>

          <div className="flex gap-2 pt-2">
            <button type="submit" className="px-6 py-2.5 text-sm font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-lg">
              {editingId ? "ثبت تغییرات" : "ذخیره و انتشار"}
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
        <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-6">نمونه‌کارهای فعلی</h3>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-neutral-400" /></div>
        ) : (
          <div className="space-y-3">
            {cases.map(project => (
              <div key={project.id} className={`flex items-center justify-between p-3 rounded-lg ${editingId === project.id ? 'bg-blue-50 dark:bg-blue-950/30' : 'bg-neutral-50 dark:bg-zinc-900/50'}`}>
                <div className="flex items-center gap-3">
                  <img src={project.image_url} alt={project.title_fa} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <p className="font-medium text-vercel-black dark:text-vercel-white text-sm">{project.title_fa}</p>
                    <p className="text-xs text-neutral-500">{project.categories_fa ? project.categories_fa.join(' / ') : project.category_fa}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditClick(project)} className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(project.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
