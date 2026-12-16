"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "../context/LanguageContext";
import { Loader2, CheckCircle2, X } from "lucide-react";
import { Button } from "../ui/button";
import { TurnstileWidget } from "../ui/TurnstileWidget";

export function CTA() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/public/services')
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => { if (Array.isArray(rows)) setServices(rows.filter((r: any) => r.slug)); })
      .catch(() => {});
    // لینک /?service=<slug> فرم را با همان خدمت باز می‌کند
    const svc = new URLSearchParams(window.location.search).get('service');
    if (svc) {
      setForm((f) => ({ ...f, service: svc }));
      setIsModalOpen(true);
      window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!turnstileToken) {
      alert(isFa ? "لطفاً تیک 'من ربات نیستم' را بزنید." : "Please complete the CAPTCHA.");
      return;
    }

    setLoading(true);

    const res = await fetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, turnstileToken }),
    });

    if (res.ok) {
      setSuccess(true);
      setTurnstileToken("");
      setCaptchaKey(k => k + 1);
      setForm({ name: "", phone: "", email: "", service: "", message: "" });
      setTimeout(() => {
        setIsModalOpen(false);
        setSuccess(false);
      }, 3000);
    } else {
      const data = await res.json().catch(() => null);
      alert(data?.error || (isFa ? "خطا در ارسال فرم" : "Error submitting form"));
      setTurnstileToken("");
      setCaptchaKey(k => k + 1);
    }
    setLoading(false);
  };

  const fallbackOptions = [
    { value: 'AI', label: isFa ? "هوش مصنوعی و اتوماسیون" : "AI & Automation" },
    { value: 'Infrastructure', label: isFa ? "زیرساخت و سرور" : "Infrastructure" },
    { value: 'Marketing', label: isFa ? "دیجیتال مارکتینگ" : "Digital Marketing" },
    { value: 'Development', label: isFa ? "توسعه وب" : "Web Development" },
  ];
  const options = services.length
    ? services.map((sv: any) => ({
        value: sv.slug as string,
        label: (isFa ? (sv.title_fa || sv.title_en) : (sv.title_en || sv.title_fa)) as string,
      }))
    : fallbackOptions;

  const inputClass = "w-full px-4 py-3 text-sm rounded-xl bg-neutral-100 dark:bg-zinc-800 text-vercel-black dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-vercel-focus shadow-[0px_0px_0px_1px_rgba(0,0,0,0.05)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.05)] transition-all";

  return (
    <>
      {mounted && createPortal(
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-zinc-950 rounded-2xl shadow-2xl w-full max-w-md p-6 relative border border-black/5 dark:border-white/5"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 left-4 text-neutral-400 hover:text-vercel-black dark:hover:text-vercel-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {success ? (
                <div className="flex flex-col items-center justify-center text-center py-10">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
                  <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-2">
                    {isFa ? "درخواست شما ثبت شد!" : "Request Submitted!"}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {isFa ? "به زودی با شما تماس خواهیم گرفت." : "We will reach out to you soon."}
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-4">
                    {isFa ? "فرم رزرو مشاوره" : "Consultation Request"}
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={isFa ? "نام و نام خانوادگی" : "Full Name"} className={inputClass} />
                    <input required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder={isFa ? "شماره تماس" : "Phone Number"} className={inputClass} />
                    <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder={isFa ? "ایمیل (اختیاری)" : "Email (Optional)"} className={inputClass} />
                    <select required value={form.service} onChange={e => setForm({...form, service: e.target.value})} className={inputClass}>
                      <option value="" disabled>{isFa ? "انتخاب خدمت" : "Select Service"}</option>
                      {options.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
                    </select>
                    <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder={isFa ? "توضیحات شما" : "Your Message"} rows={3} className={inputClass}></textarea>

                    <div className="flex justify-center">
                      <TurnstileWidget key={captchaKey} onVerify={setTurnstileToken} />
                    </div>

                    <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-vercel-black hover:bg-vercel-black/90 dark:bg-vercel-white dark:text-vercel-black dark:hover:bg-vercel-white/90 rounded-xl transition-colors disabled:opacity-50">
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : isFa ? "ارسال درخواست" : "Send Request"}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}

      <section id="contact" className="relative z-10 w-full max-w-6xl mx-auto py-24 px-6">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-vercel-black dark:bg-vercel-white px-8 py-16 md:py-24 text-center"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-white dark:text-vercel-black text-balance max-w-2xl">
              {isFa ? "آماده‌اید کسب‌وکار خود را هوشمند کنید؟" : "Ready to make your business smarter?"}
            </h2>
            <p className="text-lg text-white/80 dark:text-black/70 max-w-xl text-pretty">
              {isFa ? "همین حالا فرم رزرو مشاوره را پر کنید تا در کوتاه‌ترین زمان با شما تماس بگیریم." : "Fill out the consultation form and we'll contact you shortly."}
            </p>

            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-vercel-white text-vercel-black hover:bg-white/90 dark:bg-vercel-black dark:text-vercel-white dark:hover:bg-black/90 mt-4"
            >
              {isFa ? "رزرو جلسه مشاوره" : "Book a Consultation"}
            </Button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
