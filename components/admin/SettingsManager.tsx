"use client";
import { useEffect, useState } from "react";
import { Loader2, Save, Settings } from "lucide-react";

export function SettingsManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    const fetchSettings = async () => {
      const res = await fetch('/api/site-settings');
      if (res.ok) setSettings(await res.json());
      setLoading(false);
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch('/api/site-settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (res.ok) { setSuccess(true); setTimeout(() => setSuccess(false), 3000); }
    setSaving(false);
  };

  const inputClass = "w-full px-3 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white";

  if (loading) return <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-neutral-400" /></div>;

  const SectionCard = ({ title, faKey, enKey, isTextarea }: { title: string, faKey: string, enKey: string, isTextarea?: boolean }) => (
    <div className="space-y-4 pb-6 border-b border-black/5 dark:border-white/5">
      <h4 className="text-sm font-bold text-vercel-develop uppercase">{title}</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isTextarea ? (
          <>
            <textarea value={settings[faKey] || ""} onChange={e => setSettings({...settings, [faKey]: e.target.value})} placeholder="فارسی" rows={3} className={inputClass}></textarea>
            <textarea value={settings[enKey] || ""} onChange={e => setSettings({...settings, [enKey]: e.target.value})} placeholder="انگلیسی" rows={3} className={inputClass}></textarea>
          </>
        ) : (
          <>
            <input value={settings[faKey] || ""} onChange={e => setSettings({...settings, [faKey]: e.target.value})} placeholder="فارسی" className={inputClass} />
            <input value={settings[enKey] || ""} onChange={e => setSettings({...settings, [enKey]: e.target.value})} placeholder="انگلیسی" className={inputClass} />
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="mt-8 w-full max-w-4xl mx-auto p-8 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
      <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-6 flex items-center gap-2"><Settings className="w-5 h-5" /> مدیریت محتوای صفحه اصلی</h3>

      <form onSubmit={handleSave} className="space-y-8">
        <SectionCard title="بخش هیرو (معرفی)" faKey="hero_title_fa" enKey="hero_title_en" />
        <SectionCard title="توضیحات بخش هیرو" faKey="hero_bio_fa" enKey="hero_bio_en" isTextarea />

        <SectionCard title="عنوان بخش خدمات" faKey="services_title_fa" enKey="services_title_en" />
        <SectionCard title="عنوان بخش نمونه‌کارها" faKey="cases_title_fa" enKey="cases_title_en" />
        <SectionCard title="عنوان بخش درباره من" faKey="about_title_fa" enKey="about_title_en" />

        <SectionCard title="متن بخش درباره من" faKey="about_text_fa" enKey="about_text_en" isTextarea />

        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving} className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-lg disabled:opacity-50">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} ذخیره تغییرات
          </button>
          {success && <p className="text-sm text-green-500">تغییرات با موفقیت ذخیره شد!</p>}
        </div>
      </form>
    </div>
  );
}
