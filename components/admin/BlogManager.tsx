"use client";

import { useEffect, useMemo, useState } from "react";
import { Trash2, PlusCircle, Loader2, UploadCloud, Pencil, XCircle, FileText, CheckCircle2, XCircle as XCircleIcon } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { TiptapEditor } from "./TiptapEditor";

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function computeSeoChecks(formData: any) {
  const focus = (formData.focus_keyword || '').trim();
  const contentText = stripHtml(formData.content_fa || '');
  const wordCount = contentText ? contentText.split(' ').filter(Boolean).length : 0;
  const first100 = contentText.split(' ').slice(0, 100).join(' ');

  const checks = [
    {
      label: "کلمه کلیدی اصلی تعیین شده",
      passed: !!focus,
    },
    {
      label: "کلمه کلیدی در عنوان فارسی وجود دارد",
      passed: !!focus && formData.title_fa.includes(focus),
    },
    {
      label: "کلمه کلیدی در متا تایتل وجود دارد",
      passed: !!focus && (formData.meta_title || '').includes(focus),
    },
    {
      label: "کلمه کلیدی در آدرس URL (اسلاگ) وجود دارد",
      passed: !!focus && (formData.slug || '').toLowerCase().includes(focus.toLowerCase()),
    },
    {
      label: "کلمه کلیدی در ۱۰۰ کلمه اول متن آمده",
      passed: !!focus && first100.includes(focus),
    },
    {
      label: "طول متا تایتل مناسب است (بین ۳۰ تا ۶۰ کاراکتر)",
      passed: (formData.meta_title || '').length >= 30 && (formData.meta_title || '').length <= 60,
    },
    {
      label: "طول متا دیسکریپشن مناسب است (بین ۱۲۰ تا ۱۶۰ کاراکتر)",
      passed: (formData.meta_description || '').length >= 120 && (formData.meta_description || '').length <= 160,
    },
    {
      label: "طول محتوا کافی است (حداقل ۳۰۰ کلمه)",
      passed: wordCount >= 300,
    },
    {
      label: "متن جایگزین (Alt) برای عکس کاور تعیین شده",
      passed: !!(formData.cover_image_alt || '').trim(),
    },
    {
      label: "کلمات مرتبط (LSI) تعیین شده‌اند",
      passed: !!(formData.related_keywords || '').trim(),
    },
    {
      label: "آدرس Canonical تعیین شده",
      passed: !!(formData.canonical_url || '').trim(),
    },
  ];

  const passedCount = checks.filter(c => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return { checks, score };
}

export function BlogManager() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    title_fa: "", title_en: "", slug: "", excerpt_fa: "", excerpt_en: "",
    content_fa: "", content_en: "", cover_image_url: "", tags: "",
    meta_title: "", meta_description: "",
    is_published: true,
    focus_keyword: "", related_keywords: "", content_type: "cluster", cover_image_alt: "",
    categories_fa: "", categories_en: "",
    faq_fa: "", faq_en: "", canonical_url: "",
    meta_title_en: "", meta_description_en: ""
  });

  const { checks: seoChecks, score: seoScore } = useMemo(() => computeSeoChecks(formData), [formData]);

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    setLoading(true);
    const res = await fetch('/api/blog-posts');
    if (res.ok) {
      const data = await res.json();
      setPosts(data);
    }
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
      setFormData({ ...formData, cover_image_url: publicUrl });
    } else {
      const err = await res.json().catch(() => ({}));
      alert("خطا در آپلود عکس: " + (err.error || res.statusText));
    }
    setUploading(false);
  };

  const handleEditClick = (post: any) => {
    setEditingId(post.id);
    setFormData({
      title_fa: post.title_fa || "", title_en: post.title_en || "", slug: post.slug || "",
      excerpt_fa: post.excerpt_fa || "", excerpt_en: post.excerpt_en || "",
      content_fa: post.content_fa || "", content_en: post.content_en || "",
      cover_image_url: post.cover_image_url || "", tags: post.tags ? post.tags.join(', ') : "",
      meta_title: post.meta_title || "", meta_description: post.meta_description || "",
      is_published: post.is_published !== undefined ? !!post.is_published : true,
      focus_keyword: post.focus_keyword || "",
      related_keywords: post.related_keywords ? post.related_keywords.join(', ') : "",
      content_type: post.content_type || "cluster",
      cover_image_alt: post.cover_image_alt || "",
      categories_fa: post.categories_fa ? post.categories_fa.join(', ') : "",
      categories_en: post.categories_en ? post.categories_en.join(', ') : "",
      faq_fa: post.faq_fa || "", faq_en: post.faq_en || "",
      canonical_url: post.canonical_url || "",
      meta_title_en: post.meta_title_en || "", meta_description_en: post.meta_description_en || ""
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      title_fa: "", title_en: "", slug: "", excerpt_fa: "", excerpt_en: "",
      content_fa: "", content_en: "", cover_image_url: "", tags: "",
      meta_title: "", meta_description: "", is_published: true,
      focus_keyword: "", related_keywords: "", content_type: "cluster", cover_image_alt: "",
      categories_fa: "", categories_en: "", faq_fa: "", faq_en: "", canonical_url: "",
      meta_title_en: "", meta_description_en: ""
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(Boolean);
    const relatedKeywordsArray = formData.related_keywords.split(',').map(k => k.trim()).filter(Boolean);
    const catsFaArray = formData.categories_fa.split(',').map(c => c.trim()).filter(Boolean);
    const catsEnArray = formData.categories_en.split(',').map(c => c.trim()).filter(Boolean);

    let finalSlug = formData.slug.trim();
    if (!finalSlug && formData.title_en) {
      finalSlug = formData.title_en;
    }
    finalSlug = finalSlug.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');

    const payload = {
      title_fa: formData.title_fa, title_en: formData.title_en, slug: finalSlug,
      excerpt_fa: formData.excerpt_fa, excerpt_en: formData.excerpt_en,
      content_fa: formData.content_fa, content_en: formData.content_en,
      cover_image_url: formData.cover_image_url, tags: tagsArray,
      meta_title: formData.meta_title, meta_description: formData.meta_description,
      is_published: formData.is_published,
      focus_keyword: formData.focus_keyword,
      related_keywords: relatedKeywordsArray,
      content_type: formData.content_type,
      cover_image_alt: formData.cover_image_alt,
      categories_fa: catsFaArray,
      categories_en: catsEnArray,
      faq_fa: formData.faq_fa,
      faq_en: formData.faq_en,
      canonical_url: formData.canonical_url,
      meta_title_en: formData.meta_title_en,
      meta_description_en: formData.meta_description_en,
    };

    if (editingId) {
      const res = await fetch(`/api/blog-posts/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated = await res.json();
        setPosts(posts.map(p => p.id === editingId ? updated : p));
        handleCancelEdit();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در ویرایش: " + (err.error || res.statusText));
      }
    } else {
      const res = await fetch('/api/blog-posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const created = await res.json();
        setPosts([created, ...posts]);
        handleCancelEdit();
      } else {
        const err = await res.json().catch(() => ({}));
        alert("خطا در افزودن: " + (err.error || res.statusText));
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("آیا از حذف این مقاله مطمئن هستید؟")) {
      const res = await fetch(`/api/blog-posts/${id}`, { method: 'DELETE' });
      if (res.ok) setPosts(posts.filter(p => p.id !== id));
    }
  };

  const inputClass = "w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white";

  const scoreColor = seoScore >= 80 ? "text-green-500" : seoScore >= 50 ? "text-yellow-500" : "text-red-500";
  const scoreRingColor = seoScore >= 80 ? "stroke-green-500" : seoScore >= 50 ? "stroke-yellow-500" : "stroke-red-500";

  return (
    <div className="mt-8 flex flex-col gap-8">

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* ستون اصلی: عنوان و محتوا */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="p-8 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
            <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-6 flex items-center gap-2">
              {editingId ? <><Pencil className="w-5 h-5" /> ویرایش مقاله</> : <><PlusCircle className="w-5 h-5" /> نوشتن مقاله جدید</>}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input required value={formData.title_fa} onChange={e => setFormData({...formData, title_fa: e.target.value})} placeholder="عنوان فارسی" className={inputClass} />
              <input required value={formData.title_en} onChange={e => setFormData({...formData, title_en: e.target.value})} placeholder="عنوان انگلیسی" className={inputClass} />
            </div>
            <input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} placeholder="آدرس URL (اختیاری)" className={`${inputClass} mb-4`} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <textarea required value={formData.excerpt_fa} onChange={e => setFormData({...formData, excerpt_fa: e.target.value})} placeholder="خلاصه کوتاه فارسی" rows={2} className={inputClass}></textarea>
              <textarea required value={formData.excerpt_en} onChange={e => setFormData({...formData, excerpt_en: e.target.value})} placeholder="خلاصه کوتاه انگلیسی" rows={2} className={inputClass}></textarea>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">محتوای مقاله (فارسی)</label>
              <TiptapEditor content={formData.content_fa} onChange={(html) => setFormData({...formData, content_fa: html})} />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">محتوای مقاله (انگلیسی)</label>
              <TiptapEditor content={formData.content_en} onChange={(html) => setFormData({...formData, content_en: html})} />
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
            <h4 className="text-xs font-bold text-vercel-develop uppercase mb-2">سوالات متداول (FAQ)</h4>
            <p className="text-xs text-neutral-500 mb-2">هر سوال در یک خط. فرمت: سوال | جواب</p>
            <textarea value={formData.faq_fa} onChange={e => setFormData({...formData, faq_fa: e.target.value})} placeholder="این پست چیست؟|توضیحات مربوطه" rows={3} className={`${inputClass} mb-2`} />
            <textarea value={formData.faq_en} onChange={e => setFormData({...formData, faq_en: e.target.value})} placeholder="What is this?|Relevant answer" rows={3} className={inputClass} />
          </div>
        </div>

        {/* سایدبار: عکس، دسته‌بندی، سئو، انتشار */}
        <div className="lg:col-span-1 flex flex-col gap-6 lg:sticky lg:top-4">

          {/* باکس انتشار */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
            <button
              type="button"
              onClick={() => setFormData({...formData, is_published: !formData.is_published})}
              className={`w-full px-4 py-2.5 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 mb-3 ${
                formData.is_published
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : "bg-neutral-100 text-neutral-500 dark:bg-zinc-900 dark:text-neutral-400"
              }`}
            >
              <div className={`w-10 h-5 rounded-full relative transition-colors ${formData.is_published ? "bg-green-500" : "bg-neutral-300 dark:bg-zinc-700"}`}>
                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${formData.is_published ? "left-0.5" : "left-5"}`}></div>
              </div>
              {formData.is_published ? (isFa ? "منتشر شده" : "Published") : (isFa ? "پیش‌نویس" : "Draft")}
            </button>
            <button type="submit" className="w-full px-4 py-2.5 text-sm font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-lg">
              {editingId ? (isFa ? "ثبت تغییرات" : "Update Post") : (isFa ? "ذخیره مقاله" : "Save Post")}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} className="w-full mt-2 px-4 py-2 text-sm font-medium text-red-500 border border-red-500/30 rounded-lg flex items-center justify-center gap-1">
                <XCircle className="w-4 h-4" /> {isFa ? "لغو ویرایش" : "Cancel"}
              </button>
            )}
          </div>

          {/* عکس کاور */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
            <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-2">عکس کاور مقاله</label>
            {formData.cover_image_url ? (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-2">
                <img src={formData.cover_image_url} alt="preview" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setFormData({...formData, cover_image_url: ""})} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full text-xs">X</button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full aspect-video border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-zinc-900">
                <div className="flex flex-col items-center justify-center">
                  {uploading ? <Loader2 className="w-6 h-6 animate-spin text-neutral-400" /> : <UploadCloud className="w-6 h-6 text-neutral-400" />}
                  <p className="text-xs text-neutral-500 mt-2">آپلود کاور</p>
                </div>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
            <input value={formData.cover_image_alt} onChange={e => setFormData({...formData, cover_image_alt: e.target.value})} placeholder="متن جایگزین عکس (Alt Text)" className={`${inputClass} mt-3`} />
          </div>

          {/* دسته‌بندی و تگ */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] space-y-3">
            <h4 className="text-xs font-bold text-vercel-develop uppercase">دسته‌بندی و تگ</h4>
            <input required value={formData.categories_fa} onChange={e => setFormData({...formData, categories_fa: e.target.value})} placeholder="دسته‌بندی فارسی (با کاما)" className={inputClass} />
            <input required value={formData.categories_en} onChange={e => setFormData({...formData, categories_en: e.target.value})} placeholder="دسته‌بندی انگلیسی (با کاما)" className={inputClass} />
            <input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} placeholder="تگ‌ها (با کاما)" className={inputClass} />
          </div>

          {/* تنظیمات سئو */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] space-y-3">
            <h4 className="text-xs font-bold text-vercel-develop uppercase">تنظیمات سئو</h4>
            <input value={formData.focus_keyword} onChange={e => setFormData({...formData, focus_keyword: e.target.value})} placeholder="کلمه کلیدی اصلی (Focus Keyword)" className={inputClass} />
            <input value={formData.meta_title} onChange={e => setFormData({...formData, meta_title: e.target.value})} placeholder="متا تایتل فارسی (SEO Title)" className={inputClass} />
            <textarea value={formData.meta_description} onChange={e => setFormData({...formData, meta_description: e.target.value})} placeholder="متا دیسکریپشن فارسی" rows={3} className={inputClass}></textarea>
            <input value={formData.meta_title_en} onChange={e => setFormData({...formData, meta_title_en: e.target.value})} placeholder="Meta Title (English)" className={inputClass} dir="ltr" />
            <textarea value={formData.meta_description_en} onChange={e => setFormData({...formData, meta_description_en: e.target.value})} placeholder="Meta Description (English)" rows={3} className={inputClass} dir="ltr"></textarea>
            <input value={formData.canonical_url} onChange={e => setFormData({...formData, canonical_url: e.target.value})} placeholder="آدرس Canonical (اختیاری)" className={inputClass} dir="ltr" />
            <input value={formData.related_keywords} onChange={e => setFormData({...formData, related_keywords: e.target.value})} placeholder="کلمات مرتبط LSI (با کاما)" className={inputClass} />
            <select value={formData.content_type} onChange={e => setFormData({...formData, content_type: e.target.value})} className={inputClass}>
              <option value="cluster">محتوای خوشه‌ای (Cluster)</option>
              <option value="pillar">محتوای ستونی (Pillar)</option>
            </select>
          </div>

          {/* پنل امتیاز سئو */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-bold text-vercel-develop uppercase">امتیاز سئو</h4>
              <div className="relative w-12 h-12">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" className="text-neutral-200 dark:text-zinc-800" />
                  <circle
                    cx="20" cy="20" r="16" fill="none" strokeWidth="4"
                    strokeDasharray={`${(seoScore / 100) * 100.5} 100.5`}
                    strokeLinecap="round"
                    className={scoreRingColor}
                  />
                </svg>
                <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${scoreColor}`}>{seoScore}</span>
              </div>
            </div>
            <ul className="space-y-2">
              {seoChecks.map((check, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs">
                  {check.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircleIcon className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  )}
                  <span className={check.passed ? "text-neutral-600 dark:text-neutral-400" : "text-neutral-500 dark:text-neutral-500"}>{check.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </form>

      {/* لیست مقالات */}
      <div className="w-full p-8 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-6">مقالات فعلی</h3>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-neutral-400" /></div>
        ) : (
          <div className="space-y-3">
            {posts.map(post => (
              <div key={post.id} className={`flex items-center justify-between p-3 rounded-lg ${editingId === post.id ? 'bg-blue-50 dark:bg-blue-950/30' : 'bg-neutral-50 dark:bg-zinc-900/50'}`}>
                <div className="flex items-center gap-3">
                  {post.cover_image_url ? (
                    <img src={post.cover_image_url} alt={post.title_fa} className="w-12 h-12 rounded-lg object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-neutral-200 dark:bg-zinc-800 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-neutral-400" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-vercel-black dark:text-vercel-white text-sm">{post.title_fa}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-neutral-500">/blog/{post.slug}</p>
                      <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full ${post.is_published ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-neutral-200 text-neutral-500 dark:bg-zinc-800 dark:text-neutral-400'}`}>
                        {post.is_published ? (isFa ? 'منتشر شده' : 'Published') : (isFa ? 'پیش‌نویس' : 'Draft')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditClick(post)} className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(post.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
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
