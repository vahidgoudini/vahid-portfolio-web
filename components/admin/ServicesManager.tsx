"use client";

import { useEffect, useState } from "react";
import { Trash2, PlusCircle, Loader2, UploadCloud, Pencil, XCircle } from "lucide-react";

export function ServicesManager() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    title_fa: "",
    title_en: "",
    description_fa: "",
    description_en: "",
    image_url: "",
    tags: ""
  });

  useEffect(() => { fetchServices(); }, []);

  const fetchServices = async () => {
    setLoading(true);
    const res = await fetch('/api/services');
    if (res.ok) setServices(await res.json());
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

  const handleEditClick = (service: any) => {
    setEditingId(service.id);
    setFormData({
      title_fa: service.title_fa,
      title_en: service.title_en,
      description_fa: service.description_fa,
      description_en: service.description_en,
      image_url: service.image_url,
      tags: service.tags ? service.tags.join(', ') : ""
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title_fa: "", title_en: "", description_fa: "", description_en: "", image_url: "", tags: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image_url) return alert("لطفاً عکس را آپلود کنید.");
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(Boolean);

    if (editingId) {
      const res = await fetch(`/api/services/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, tags: tagsArray }),
      });
      if (res.ok) {
        const updated = await res.json();
        setServices(services.map(s => s.id === editingId ? updated : s));
        handleCancelEdit();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در ویرایش: " + (err.error || res.statusText));
      }
    } else {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, tags: tagsArray, is_published: true }),
      });
      if (res.ok) {
        const created = await res.json();
        setServices([created, ...services]);
        setFormData({ title_fa: "", title_en: "", description_fa: "", description_en: "", image_url: "", tags: "" });
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در افزودن: " + (err.error || res.statusText));
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("آیا از حذف این خدمت مطمئن هستید؟")) {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      if (res.ok) setServices(services.filter(s => s.id !== id));
    }
  };

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* فرم افزودن/ویرایش */}
      <div className="lg:col-span-1 p-6 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] h-fit">
        <h3 className="text-lg font-semibold text-vercel-black dark:text-vercel-white mb-4 flex items-center gap-2">
          {editingId ? <><Pencil className="w-5 h-5" /> ویرایش خدمت</> : <><PlusCircle className="w-5 h-5" /> افزودن خدمت جدید</>}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">عکس خدمت</label>
            {formData.image_url ? (
              <div className="relative w-full h-32 rounded-lg overflow-hidden mb-2">
                <img src={formData.image_url} alt="preview" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setFormData({...formData, image_url: ""})} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full text-xs">X</button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-zinc-900">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {uploading ? <Loader2 className="w-6 h-6 animate-spin text-neutral-400" /> : <UploadCloud className="w-6 h-6 text-neutral-400" />}
                  <p className="text-xs text-neutral-500 mt-2">برای آپلود کلیک کنید</p>
                </div>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          <input required value={formData.title_fa} onChange={e => setFormData({...formData, title_fa: e.target.value})} placeholder="عنوان فارسی" className="w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white" />
          <input required value={formData.title_en} onChange={e => setFormData({...formData, title_en: e.target.value})} placeholder="عنوان انگلیسی" className="w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white" />
          <textarea required value={formData.description_fa} onChange={e => setFormData({...formData, description_fa: e.target.value})} placeholder="توضیحات فارسی" rows={3} className="w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white" />
          <textarea required value={formData.description_en} onChange={e => setFormData({...formData, description_en: e.target.value})} placeholder="توضیحات انگلیسی" rows={3} className="w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white" />
          <input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} placeholder="تگ‌ها (با کاما جدا کنید): React, Next" className="w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white" />

          <div className="flex gap-2">
            <button type="submit" className="w-full px-4 py-2 text-sm font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-lg">
              {editingId ? "ثبت تغییرات" : "ذخیره و انتشار"}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} className="px-4 py-2 text-sm font-medium text-red-500 border border-red-500/30 rounded-lg flex items-center gap-1">
                <XCircle className="w-4 h-4" /> لغو
              </button>
            )}
          </div>
        </form>
      </div>

      {/* لیست خدمات فعلی */}
      <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        <h3 className="text-lg font-semibold text-vercel-black dark:text-vercel-white mb-4">خدمات فعلی</h3>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-neutral-400" /></div>
        ) : (
          <div className="space-y-3">
            {services.map(service => (
              <div key={service.id} className={`flex items-center justify-between p-3 rounded-lg ${editingId === service.id ? 'bg-blue-50 dark:bg-blue-950/30' : 'bg-neutral-50 dark:bg-zinc-900/50'}`}>
                <div className="flex items-center gap-3">
                  <img src={service.image_url} alt={service.title_fa} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <p className="font-medium text-vercel-black dark:text-vercel-white text-sm">{service.title_fa}</p>
                    <p className="text-xs text-neutral-500">{service.title_en}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditClick(service)} className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(service.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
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
