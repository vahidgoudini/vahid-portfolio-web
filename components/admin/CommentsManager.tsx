"use client";

import { useEffect, useState } from "react";
import { Loader2, Check, Trash2, MessageSquare } from "lucide-react";

export function CommentsManager() {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchComments(); }, []);

  const fetchComments = async () => {
    setLoading(true);
    // این API به‌طور پیش‌فرض فقط نظرات تایید نشده را همراه با عنوان مقاله برمی‌گرداند
    const res = await fetch('/api/comments');
    if (res.ok) setComments(await res.json());
    setLoading(false);
  };

  const handleApprove = async (id: number) => {
    const res = await fetch(`/api/comments/${id}`, { method: 'PUT' });
    if (res.ok) {
      setComments(comments.filter(c => c.id !== id));
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("آیا از حذف این نظر مطمئن هستید؟")) {
      const res = await fetch(`/api/comments/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setComments(comments.filter(c => c.id !== id));
      }
    }
  };

  if (loading) {
    return <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-neutral-400" /></div>;
  }

  return (
    <div className="mt-8 flex flex-col gap-4">
      {comments.length === 0 ? (
        <div className="text-center py-20 text-neutral-500">
          <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p>هیچ نظر جدیدی برای تایید وجود ندارد.</p>
        </div>
      ) : (
        comments.map((c) => (
          <div key={c.id} className="p-6 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-vercel-black dark:text-vercel-white">{c.name}</p>
                    <p className="text-xs text-neutral-500">{new Date(c.created_at).toLocaleDateString('fa-IR')}</p>
                  </div>
                </div>
                {(c.post_title_fa || c.post_title_en) && (
                  <p className="text-xs text-vercel-develop dark:text-red-400 mt-2">
                    روی مقاله: {c.post_title_fa || c.post_title_en}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleApprove(c.id)} className="flex items-center gap-1 px-3 py-1.5 text-xs text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors">
                  <Check className="w-3.5 h-3.5" /> تایید
                </button>
                <button onClick={() => handleDelete(c.id)} className="flex items-center gap-1 px-3 py-1.5 text-xs text-red-500 border border-red-500/30 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> حذف
                </button>
              </div>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-zinc-900/50 p-3 rounded-md border border-black/5 dark:border-white/5">
              {c.message}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
