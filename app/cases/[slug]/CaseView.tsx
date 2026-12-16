"use client";

import { useEffect } from "react";
import { useLanguage } from "../../../components/context/LanguageContext";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function CaseView({ project, similar }: { project: any; similar: any[] }) {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.includes('#')) {
      e.preventDefault();
      const sectionId = href.split('#')[1];
      router.push('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }
  };

  return (
    <main className="relative z-10 w-full max-w-5xl mx-auto py-32 px-6">

      <a href="/#cases" className="text-vercel-develop dark:text-red-400 hover:underline flex items-center gap-1 mb-8 text-sm">
        <ArrowLeft className="w-4 h-4" /> {isFa ? "بازگشت به همه پروژه‌ها" : "Back to all projects"}
      </a>

      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white mb-6 text-balance">
        {isFa ? project.title_fa : project.title_en}
      </h1>

      <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
        <img src={project.image_url} alt={project.title_en} className="w-full h-full object-cover" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 p-6 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        <div>
          <p className="text-xs text-neutral-500 mb-1">{isFa ? "نام مشتری" : "Client"}</p>
          <p className="text-sm font-medium text-vercel-black dark:text-vercel-white">{project.client_name || '-'}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 mb-1">{isFa ? "سال" : "Year"}</p>
          <p className="text-sm font-medium text-vercel-black dark:text-vercel-white">{project.year || '-'}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 mb-1">{isFa ? "دسته‌بندی" : "Category"}</p>
          <p className="text-sm font-medium text-vercel-black dark:text-vercel-white">{isFa ? project.category_fa : project.category_en}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-500 mb-1">{isFa ? "حوزه کار" : "Industry"}</p>
          <p className="text-sm font-medium text-vercel-black dark:text-vercel-white">{project.industry || '-'}</p>
        </div>
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-4">{isFa ? "گالری تصاویر پروژه" : "Project Gallery"}</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scroll-smooth">
            {project.gallery.map((img: string, i: number) => (
              <img key={i} src={img} alt={`Gallery ${i}`} className="w-80 h-48 object-cover rounded-xl flex-shrink-0 border border-black/5 dark:border-white/5" />
            ))}
          </div>
        </div>
      )}

      <article className="prose dark:prose-invert max-w-none mb-12">
        <div
          className="text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-vercel-black dark:[&_h2]:text-white [&_h2]:mt-8 [&_a]:text-vercel-develop dark:[&_a]:text-red-400 [&_a]:underline [&_ul]:list-disc [&_ul]:pr-6"
          dangerouslySetInnerHTML={{ __html: (isFa ? project.content_fa : project.content_en) || project.description_en }}
        />
      </article>

      <div className="flex flex-wrap gap-2 mb-16">
        {project.tags?.map((tag: string, idx: number) => (
          <a
            key={idx}
            href="/#cases"
            onClick={(e) => handleNavClick(e, "/#cases")}
            className="px-3 py-1.5 text-xs font-medium rounded-full bg-neutral-100 text-neutral-600 dark:bg-zinc-900 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {tag}
          </a>
        ))}
      </div>

      {similar.length > 0 && (
        <div className="mt-16 pt-12 border-t border-black/5 dark:border-white/5">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white mb-8">
            {isFa ? "پروژه‌های مشابه" : "Similar Projects"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similar.map((p) => (
              <Link href={`/cases/${p.slug}`} key={p.id} className="group block rounded-xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:shadow-lg transition-all">
                <div className="relative w-full h-32 overflow-hidden">
                  <img src={p.image_url} alt={p.title_en} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-semibold text-vercel-black dark:text-vercel-white mb-1">{isFa ? p.title_fa : p.title_en}</h3>
                  <p className="text-xs text-neutral-500">{isFa ? p.category_fa : p.category_en}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-20 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold text-vercel-black dark:text-vercel-white mb-4">
          {isFa ? "پروژه مشابه نیاز دارید؟" : "Need a similar project?"}
        </h2>
        <a href="/#contact" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-xl hover:opacity-90 transition-opacity">
          {isFa ? "شروع گفتگو" : "Let's Talk"} <ArrowLeft className="w-4 h-4" />
        </a>
      </div>
    </main>
  );
}

