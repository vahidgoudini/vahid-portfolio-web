"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion"
import { Code2, Server, BrainCircuit, Megaphone, Cloud, Loader2 } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"

const MarketingVisual = ({ tags }: { tags: string[] }) => (
  <div className="absolute inset-0 overflow-hidden flex flex-col gap-3 justify-center p-4">
    <motion.div
      animate={{ y: ["10%", "-50%"] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="flex flex-col gap-3"
    >
      {[...tags, ...tags].map((tag, i) => (
        <div key={i} className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-white/50 dark:border-white/10 rounded-lg px-3 py-2 w-fit shadow-sm">
          <span className="text-sm font-semibold text-vercel-black dark:text-vercel-white">{tag}</span>
          <p className="text-[10px] text-neutral-600 dark:text-neutral-400 mt-0.5">Strategy & Growth</p>
        </div>
      ))}
    </motion.div>
  </div>
);

const BentoCard = ({ service, index, isFa }: { service: any, index: number, isFa: boolean }) => {
  const Icon = service.title_en.includes("Frontend") ? Code2 :
               service.title_en.includes("Backend") ? Server :
               service.title_en.includes("AI") ? BrainCircuit :
               service.title_en.includes("Cloud") ? Cloud : Megaphone;

  const layoutPatterns = ['lg:col-span-2', 'lg:col-span-1', 'lg:col-span-1', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-1'];
  const layoutClass = layoutPatterns[index] || 'lg:col-span-1';
  const isWide = layoutClass.includes('2');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const renderVisual = () => {
    if (service.title_en.includes("Marketing")) return <MarketingVisual tags={service.tags || []} />;

    return (
      <div className="absolute inset-0">
        <img src={service.image_url} alt={service.title_en} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 ${isWide ? 'bg-gradient-to-l from-white dark:from-zinc-950 via-white/50 dark:via-zinc-950/50 to-transparent' : 'bg-gradient-to-b from-white dark:from-zinc-950 via-white/50 dark:via-zinc-950/50 to-transparent'}`}></div>
      </div>
    );
  };

  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-xl flex flex-col bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12),0px_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.12),0px_8px_30px_rgba(0,0,0,0.4)] transition-shadow duration-500 ${layoutClass} min-h-[300px]`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0" style={{ background: `radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), rgba(239, 68, 68, 0.1), transparent 40%)` }} />

      <div className={`relative z-10 flex ${isWide ? 'flex-row' : 'flex-col'} flex-grow overflow-hidden`}>

        <div className={`${isWide ? 'w-1/2 p-6' : 'w-full p-6'} flex flex-col`}>
          <div className="flex items-center gap-2 mb-3 text-xs font-mono text-vercel-develop dark:text-red-400 uppercase tracking-wider">
            <Icon className="w-4 h-4" />
            {service.file}
          </div>
          <h3 className="text-2xl font-semibold text-vercel-black dark:text-vercel-white mb-2">
            {isFa ? service.title_fa : service.title_en}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {isFa ? service.description_fa : service.description_en}
          </p>
        </div>

        <div className={`${isWide ? 'w-1/2' : 'w-full flex-grow'} relative overflow-hidden`}>
          {renderVisual()}
        </div>
      </div>

      <div className="relative z-20 overflow-hidden py-4 border-t border-black/5 dark:border-white/5 bg-neutral-50 dark:bg-zinc-900/30" style={{ WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
        <div className={`flex gap-3 w-max ${index % 2 === 0 ? 'animate-scroll-left' : 'animate-scroll-right'} hover:[animation-play-state:paused]`}>
          {[...service.tags, ...service.tags].map((tag: string, idx: number) => (
            <span key={idx} className="px-3 py-1 text-xs font-medium rounded-md bg-white dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.05)] whitespace-nowrap">{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export function Services() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      const res = await fetch('/api/public/services');
      if (res.ok) setServices(await res.json());
      setLoading(false);
    };
    fetchServices();
  }, []);

  if (loading) {
    return (
      <section className="relative z-10 w-full max-w-6xl mx-auto py-24 px-6 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </section>
    );
  }

  return (
        <section id="services" className="relative z-10 w-full max-w-6xl mx-auto py-24 px-6 scroll-mt-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white">
          {isFa ? "خدمات تخصصی" : "Expert Services"}
        </h2>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          {isFa ? "ترکیبی از رهبری استراتژیک و اجرای عمیق فنی برای رشد و بهینه‌سازی کسب‌وکار شما." : "A blend of strategic leadership and deep technical execution to grow and optimize your business."}
        </p>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[300px]"
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      >
        {services.map((service, i) => (
          <BentoCard key={service.id} service={service} index={i} isFa={isFa} />
        ))}
      </motion.div>
    </section>
  );
}
