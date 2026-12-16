"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../../components/context/LanguageContext";
import { Loader2, ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";

export default function BlogPage() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch('/api/public/blog-posts');
      if (res.ok) setPosts(await res.json());
      setLoading(false);
    };
    fetchPosts();
  }, []);

  return (
    <main className="relative z-10 w-full max-w-5xl mx-auto py-32 px-6">
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white mb-12 text-center">
        {isFa ? "وبلاگ" : "Blog"}
      </h1>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-neutral-400" /></div>
      ) : posts.length === 0 ? (
        <p className="text-center text-neutral-500">{isFa ? "هنوز مقاله‌ای منتشر نشده است." : "No posts yet."}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map(post => (
            <Link href={`/blog/${post.slug}`} key={post.id} className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12),0px_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.12),0px_8px_30px_rgba(0,0,0,0.4)] transition-all duration-500">

              <div className="relative w-full aspect-video overflow-hidden">
                {post.cover_image_url ? (
                  <img src={post.cover_image_url} alt={isFa ? post.title_fa : post.title_en} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-neutral-100 dark:bg-zinc-900">
                    <FileText className="w-10 h-10 text-neutral-300" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-zinc-950 via-transparent to-transparent"></div>
              </div>

              <div className="p-6 flex-grow flex flex-col">
                <h2 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mb-2">
                  {isFa ? post.title_fa : post.title_en}
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 flex-grow mb-4">
                  {isFa ? post.excerpt_fa : post.excerpt_en}
                </p>
                <div className="flex items-center gap-1 text-vercel-develop text-sm font-medium">
                  {isFa ? "ادامه مطلب" : "Read more"} <ArrowLeft className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
