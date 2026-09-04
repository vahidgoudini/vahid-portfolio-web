"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpLeft, Loader2 } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import BorderGlow from "../ui/BorderGlow"
import Link from "next/link"

export function CaseStudies() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const [allCases, setAllCases] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      const res = await fetch('/api/public/cases');
      if (res.ok) setAllCases(await res.json());
      setLoading(false);
    };
    fetchCases();
  }, []);

  if (loading) {
    return (
      <section className="relative z-10 w-full max-w-7xl mx-auto py-24 px-6 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </section>
    );
  }

  const getCategories = (project: any) => {
    if (isFa) return project.categories_fa || (project.category_fa ? [project.category_fa] : []);
    return project.categories_en || (project.category_en ? [project.category_en] : []);
  };

  const categories = ["all", ...new Set(allCases.flatMap(getCategories))];

  const filteredCases = activeCategory === "all"
    ? allCases
    : allCases.filter(c => getCategories(c).includes(activeCategory));

  return (
    <section id="cases" className="relative z-10 w-full max-w-7xl mx-auto py-24 px-6 scroll-mt-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white">
          {isFa ? "نمونه‌کارها و پروژه‌ها" : "Case Studies & Projects"}
        </h2>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
          {isFa ? "نگاهی به پروژه‌هایی که در آن‌ها چالش‌های پیچیده را حل کرده‌ام." : "A look at projects where I solved complex challenges."}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 outline-none ${
              activeCategory === cat
                ? "bg-vercel-black text-white dark:bg-vercel-white dark:text-vercel-black shadow-lg"
                : "bg-white dark:bg-zinc-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-800 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]"
            }`}
          >
            {cat === "all" ? (isFa ? "همه پروژه‌ها" : "All Projects") : cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCases.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <Link href={`/cases/project?slug=${project.slug}`} className="block h-full">
                <BorderGlow edgeSensitivity={40} glowColor="220 90 60" borderRadius={24} glowRadius={30} glowIntensity={1.2} colors={['#3b82f6', '#8b5cf6', '#ec4899']} className="group h-full">
                  <div className="relative w-full h-48 overflow-hidden">
                    <img src={project.image_url} alt={isFa ? project.title_fa : project.title_en} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-zinc-950 via-transparent to-transparent"></div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col">
                    <span className="text-xs font-medium text-vercel-develop dark:text-red-400 mb-2 uppercase tracking-wide">
                      {getCategories(project).join(' / ')}
                    </span>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="text-lg font-semibold text-vercel-black dark:text-vercel-white">{isFa ? project.title_fa : project.title_en}</h3>
                      <ArrowUpLeft className="w-5 h-5 text-neutral-300 dark:text-neutral-700 group-hover:text-vercel-black dark:group-hover:text-vercel-white transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 flex-shrink-0" />
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex-grow mb-4">{isFa ? project.description_fa : project.description_en}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags?.map((tag: string, idx: number) => (
                        <span key={idx} className="px-2.5 py-1 text-[10px] font-medium rounded-full bg-neutral-100 text-neutral-600 dark:bg-zinc-900 dark:text-neutral-400">{tag}</span>
                      ))}
                    </div>
                  </div>
                </BorderGlow>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
