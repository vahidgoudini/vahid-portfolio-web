"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, FileText, Loader2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function BlogCarousel() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch('/api/public/blog-posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data.slice(0, 9));
      }
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.firstElementChild
      ? (track.firstElementChild as HTMLElement).offsetWidth + 24
      : 320;
    const amount = direction === 'next' ? cardWidth : -cardWidth;
    // در RTL جهت اسکرول برعکس می‌شود
    track.scrollBy({ left: isFa ? -amount : amount, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="relative z-10 w-full max-w-7xl mx-auto py-24 px-6 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section className="relative z-10 w-full max-w-7xl mx-auto py-24 px-6">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white">
            {isFa ? "آخرین مقالات وبلاگ" : "Latest from the Blog"}
          </h2>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl">
            {isFa ? "جدیدترین یادداشت‌ها و آموزش‌ها را اینجا دنبال کنید." : "Follow the latest notes and tutorials here."}
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scrollByCard('prev')}
            className="p-2 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="قبلی"
          >
            <ChevronRight className="w-5 h-5 text-vercel-black dark:text-vercel-white" />
          </button>
          <button
            onClick={() => scrollByCard('next')}
            className="p-2 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="بعدی"
          >
            <ChevronLeft className="w-5 h-5 text-vercel-black dark:text-vercel-white" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <Link
            href={`/blog/${post.slug}`}
            key={post.id}
            className="group flex-shrink-0 snap-start w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12),0px_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.12),0px_8px_30px_rgba(0,0,0,0.4)] transition-all duration-500"
          >
            <div className="relative w-full aspect-video overflow-hidden bg-neutral-100 dark:bg-zinc-900">
              {post.cover_image_url ? (
                <img
                  src={post.cover_image_url}
                  alt={isFa ? post.title_fa : post.title_en}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FileText className="w-10 h-10 text-neutral-300" />
                </div>
              )}
            </div>
            <div className="p-5 flex-grow flex flex-col">
              <h3 className="text-base font-semibold text-vercel-black dark:text-vercel-white line-clamp-2">
                {isFa ? post.title_fa : post.title_en}
              </h3>
              <p className="text-sm text-neutral-500 mt-2 line-clamp-2 flex-grow">
                {isFa ? post.excerpt_fa : post.excerpt_en}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex sm:hidden items-center justify-center gap-2 mt-6">
        <button
          onClick={() => scrollByCard('prev')}
          className="p-2 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]"
          aria-label="قبلی"
        >
          <ChevronRight className="w-5 h-5 text-vercel-black dark:text-vercel-white" />
        </button>
        <button
          onClick={() => scrollByCard('next')}
          className="p-2 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]"
          aria-label="بعدی"
        >
          <ChevronLeft className="w-5 h-5 text-vercel-black dark:text-vercel-white" />
        </button>
      </div>
    </section>
  );
}