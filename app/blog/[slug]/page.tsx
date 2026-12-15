"use client";
import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { useLanguage } from "../../../components/context/LanguageContext";
import { Loader2, Clock, Eye, ThumbsUp, ThumbsDown, Link as LinkIcon, Check, List, Star } from "lucide-react";
import { BaleIcon } from "../../../components/ui/BaleIcon";
import { XIcon } from "../../../components/ui/XIcon";
import { LinkedInIcon } from "../../../components/ui/LinkedInIcon";
import { GitHubIcon } from "../../../components/ui/GitHubIcon";
import { CodePenIcon } from "../../../components/ui/CodePenIcon";
import { InstagramIcon } from "../../../components/ui/InstagramIcon";
import { TelegramIcon } from "../../../components/ui/TelegramIcon";
import { TurnstileWidget } from "../../../components/ui/TurnstileWidget";
import { Accordion } from "../../../components/ui/Accordion";
import Link from "next/link";
import { ReadingProgress } from "../../../components/ui/ReadingProgress";

export default function SinglePostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { lang } = useLanguage();
  const isFa = lang === 'fa';

  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [related, setRelated] = useState<any[]>([]);
  const [commentForm, setCommentForm] = useState({ name: "", message: "" });
  const [commentStatus, setCommentStatus] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  // امتیازدهی ستاره‌ای
  const [ratingAvg, setRatingAvg] = useState(0);
  const [ratingCount, setRatingCount] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  // دکمه‌های پسندیدم/نپسندیدم
  const [helpfulYes, setHelpfulYes] = useState(0);
  const [helpfulNo, setHelpfulNo] = useState(0);
  const [helpfulVote, setHelpfulVote] = useState<"yes" | "no" | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (slug) {
      const ratedKey = `rated_${slug}`;
      const savedRating = localStorage.getItem(ratedKey);
      if (savedRating) {
        setHasRated(true);
        setUserRating(parseInt(savedRating, 10));
      }
      const helpfulKey = `helpful_${slug}`;
      const savedVote = localStorage.getItem(helpfulKey) as "yes" | "no" | null;
      if (savedVote) setHelpfulVote(savedVote);

      const fetchPost = async () => {
        const res = await fetch(`/api/public/blog-posts/${slug}`);
        if (res.ok) {
          const { post: data, comments: commentsData, related: relatedData } = await res.json();
          setPost(data);
          setRatingCount(data.rating_count || 0);
          setRatingAvg(data.rating_count > 0 ? data.rating_sum / data.rating_count : 0);
          setHelpfulYes(data.helpful_yes || 0);
          setHelpfulNo(data.helpful_no || 0);
          document.title = data.meta_title || data.title_en;

          const script = document.createElement('script');
          script.type = 'application/ld+json';
          script.text = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": data.title_en,
            "image": [data.cover_image_url],
            "datePublished": data.created_at,
            "author": { "@type": "Person", "name": "Vahid Goudini" },
            "publisher": { "@type": "Organization", "name": "Vahid Goudini" },
            ...(data.rating_count > 0 ? {
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": (data.rating_sum / data.rating_count).toFixed(1),
                "ratingCount": data.rating_count
              }
            } : {})
          });
          document.head.appendChild(script);

          if (commentsData) setComments(commentsData);
          if (relatedData) setRelated(relatedData);
        }
        setLoading(false);
      };
      fetchPost();
    } else {
      setLoading(false);
    }
  }, [slug]);

  const { modifiedHtml, toc } = useMemo(() => {
    if (!post) return { modifiedHtml: "", toc: [] };
    let html = isFa ? post.content_fa : post.content_en || "";
    const items: { id: string, text: string, level: number }[] = [];
    let counter = 0;
    const modified = html.replace(/<(h[23])([^>]*)>(.*?)<\/\1>/gi, (match, tag, attrs, content) => {
      const text = content.replace(/<[^>]+>/g, '').trim();
      if (!text) return match;
      const id = `section-${counter}`;
      items.push({ id, text, level: tag === 'h2' ? 2 : 3 });
      counter++;
      return `<${tag}${attrs} id="${id}">${content}</${tag}>`;
    });
    return { modifiedHtml: modified, toc: items };
  }, [post, isFa]);

  const handleRate = async (value: number) => {
    if (hasRated || !post) return;
    setUserRating(value);
    setHasRated(true);
    localStorage.setItem(`rated_${slug}`, String(value));
    const res = await fetch(`/api/public/blog-posts/${slug}/rate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: value }),
    });
    if (res.ok) {
      const { average, count } = await res.json();
      setRatingAvg(average);
      setRatingCount(count);
    }
  };

  const handleHelpful = async (vote: "yes" | "no") => {
    if (helpfulVote || !post) return;
    setHelpfulVote(vote);
    localStorage.setItem(`helpful_${slug}`, vote);
    const res = await fetch(`/api/public/blog-posts/${slug}/helpful`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vote }),
    });
    if (res.ok) {
      const data = await res.json();
      setHelpfulYes(data.helpful_yes);
      setHelpfulNo(data.helpful_no);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) { alert(isFa ? "لطفاً کپچا را تیک بزنید." : "Please complete the CAPTCHA."); return; }
    setCommentStatus("loading");
    const res = await fetch('/api/public/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ post_id: post.id, name: commentForm.name, message: commentForm.message }),
    });
    if (res.ok) {
      setCommentStatus("success");
      setCommentForm({ name: "", message: "" });
      setTimeout(() => setCommentStatus(""), 3000);
    }
  };

  if (loading) return <main className="relative z-10 w-full min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-neutral-400" /></main>;
  if (!post) return <main className="relative z-10 w-full max-w-3xl mx-auto py-32 px-6 text-center"><h1 className="text-2xl font-semibold text-vercel-black dark:text-vercel-white">404</h1><p className="text-neutral-500 mt-2">{isFa ? "مقاله یافت نشد." : "Post not found."}</p><Link href="/blog" className="mt-6 inline-block text-vercel-develop hover:underline">{isFa ? "بازگشت به وبلاگ" : "Back to Blog"}</Link></main>;

  const wordCount = modifiedHtml?.replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));
  const publishDate = new Date(post.created_at).toLocaleDateString(isFa ? 'fa-IR' : 'en-US');
  const displayRating = hoverRating || userRating || Math.round(ratingAvg);

  const faqRaw = isFa ? post.faq_fa : post.faq_en;
  const faqItems = faqRaw ? faqRaw.split('\n').map((line: string) => {
    const [question, answer] = line.split('|');
    return { question: question?.trim(), answer: answer?.trim() };
  }).filter((item: any) => item.question && item.answer) : [];

  return (
    <>
      <ReadingProgress />
      <main className="relative z-10 w-full max-w-3xl mx-auto py-32 px-6">
        <article className="max-w-none">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white mb-4 text-balance">{isFa ? post.title_fa : post.title_en}</h1>

          <div className="flex flex-wrap items-center gap-3 mb-8 pb-8 border-b border-black/5 dark:border-white/5">
            <span className="text-sm text-neutral-500">{isFa ? "اشتراک‌گذاری در:" : "Share on:"}</span>
            <a href={`https://twitter.com/intent/tweet?url=${typeof window !== 'undefined' ? window.location.href : ''}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><XIcon className="w-4 h-4" /></a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${typeof window !== 'undefined' ? window.location.href : ''}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><LinkedInIcon className="w-4 h-4" /></a>
            <a href={`https://t.me/share/url?url=${typeof window !== 'undefined' ? window.location.href : ''}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><TelegramIcon className="w-4 h-4" /></a>
            <a href={`https://ble.ir/share?url=${typeof window !== 'undefined' ? window.location.href : ''}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><BaleIcon className="w-4 h-4" /></a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 mb-8">
            <span>{publishDate}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {isFa ? `${readTime} دقیقه مطالعه` : `${readTime} min read`}</span>
            <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {isFa ? `${post.views || 0} بازدید` : `${post.views || 0} views`}</span>
          </div>

          <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">{isFa ? post.excerpt_fa : post.excerpt_en}</p>

          <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-12">
            {post.cover_image_url ? <img src={post.cover_image_url} alt={post.cover_image_alt || (isFa ? post.title_fa : post.title_en)} className="w-full h-full object-contain" /> : <div className="w-full h-full flex items-center justify-center bg-neutral-100 dark:bg-zinc-900"><Loader2 className="w-8 h-8 text-neutral-300" /></div>}
          </div>

          {toc.length > 0 && (
            <div className="mb-12 p-6 rounded-2xl bg-neutral-50 dark:bg-zinc-900/50 border border-black/5 dark:border-white/5">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-vercel-black dark:text-vercel-white mb-4"><List className="w-5 h-5" /> {isFa ? "فهرست مطالب" : "Table of Contents"}</h3>
              <ul className="space-y-2">
                {toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? "pr-6" : ""}>
                    <a href={`#${item.id}`} className="text-sm text-vercel-develop hover:underline">{item.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div
            id="article-content"
            className="prose dark:prose-invert max-w-none text-neutral-700 dark:text-neutral-300 leading-relaxed
                       [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mt-8 [&_h1]:mb-4
                       [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-vercel-black dark:[&_h2]:text-white [&_h2]:mt-8 [&_h2]:mb-4
                       [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3
                       [&_p]:mb-4 [&_p]:leading-7
                       [&_a]:text-vercel-develop dark:[&_a]:text-red-400 [&_a]:underline
                       [&_ul]:list-disc [&_ul]:pr-6 [&_ul]:mb-4
                       [&_ol]:list-decimal [&_ol]:pr-6 [&_ol]:mb-4
                       [&_img]:rounded-xl [&_img]:my-6
                       [&_blockquote]:border-r-4 [&_blockquote]:border-neutral-300 dark:[&_blockquote]:border-neutral-700 [&_blockquote]:pr-4 [&_blockquote]:italic"
            dangerouslySetInnerHTML={{ __html: modifiedHtml }}
          />
        </article>

        {faqItems.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-vercel-black dark:text-vercel-white mb-6">{isFa ? "سوالات متداول" : "FAQ"}</h2>
            <Accordion items={faqItems} />
          </div>
        )}

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-8 mb-12">
            {post.tags.map((tag: string, idx: number) => (
              <Link key={idx} href="/blog" className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-100 dark:bg-zinc-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 transition-colors">{tag}</Link>
            ))}
          </div>
        )}

        {/* بخش امتیازدهی و بازخورد */}
        <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex flex-col gap-6">

          {/* ستاره‌های امتیازدهی */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  disabled={hasRated}
                  onClick={() => handleRate(star)}
                  onMouseEnter={() => !hasRated && setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className={hasRated ? "cursor-default" : "cursor-pointer"}
                >
                  <Star className={`w-6 h-6 transition-colors ${star <= displayRating ? 'text-yellow-400 fill-yellow-400' : 'text-neutral-300 dark:text-neutral-700'}`} />
                </button>
              ))}
              <span className="text-sm text-neutral-500 mr-2">
                {ratingCount > 0 ? `${ratingAvg.toFixed(1)} (${ratingCount} ${isFa ? 'رأی' : 'votes'})` : (isFa ? 'اولین امتیاز را ثبت کنید' : 'Be the first to rate')}
              </span>
            </div>

            <button onClick={handleCopyLink} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-vercel-black dark:text-vercel-white bg-neutral-100 dark:bg-zinc-900 rounded-lg hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors">
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <LinkIcon className="w-4 h-4" />}
              {copied ? (isFa ? "کپی شد!" : "Copied!") : (isFa ? "کپی لینک" : "Copy Link")}
            </button>
          </div>

          {/* دکمه‌های پسندیدم / نپسندیدم */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-neutral-500">{isFa ? "آیا این مقاله مفید بود؟" : "Was this article helpful?"}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleHelpful("yes")}
                disabled={!!helpfulVote}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  helpfulVote === "yes"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800"
                } ${helpfulVote && helpfulVote !== "yes" ? "opacity-50" : ""}`}
              >
                <ThumbsUp className="w-3.5 h-3.5" /> {helpfulYes}
              </button>
              <button
                onClick={() => handleHelpful("no")}
                disabled={!!helpfulVote}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  helpfulVote === "no"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    : "bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800"
                } ${helpfulVote && helpfulVote !== "no" ? "opacity-50" : ""}`}
              >
                <ThumbsDown className="w-3.5 h-3.5" /> {helpfulNo}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 p-6 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] flex flex-col sm:flex-row items-center gap-4">
          <img src="/profile.jpg" alt="Vahid Goudini" className="w-16 h-16 rounded-full object-cover" />
          <div className="flex-1 text-center sm:text-right">
            <h3 className="font-semibold text-vercel-black dark:text-vercel-white">Vahid Goudini</h3>
            <p className="text-xs text-neutral-500 mt-1">AI Automation & Infrastructure Specialist</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://www.linkedin.com/in/vahid-goudini-bb959aa3/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><LinkedInIcon className="w-5 h-5" /></a>
            <a href="https://www.instagram.com/vahidgoudini.ir/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><InstagramIcon className="w-5 h-5" /></a>
            <a href="https://t.me/vahidgoudini" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><TelegramIcon className="w-5 h-5" /></a>
            <a href="https://codepen.io/vahidgoudini" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><CodePenIcon className="w-5 h-5" /></a>
            <a href="https://ble.ir/vahidgoudini" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><BaleIcon className="w-5 h-5" /></a>
            <a href="https://github.com/vahidgoudini" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors"><GitHubIcon className="w-5 h-5" /></a>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-vercel-black dark:text-vercel-white mb-6">{isFa ? "مطالب مرتبط" : "Related Articles"}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((p) => (
                <Link href={`/blog/${p.slug}`} key={p.id} className="group block rounded-xl overflow-hidden bg-white dark:bg-zinc-950 hover:shadow-lg transition-all">
                  <div className="relative w-full aspect-video overflow-hidden">
                    {p.cover_image_url ? <img src={p.cover_image_url} alt={p.title_en} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="w-full h-full flex items-center justify-center bg-neutral-100 dark:bg-zinc-900"><Loader2 className="w-6 h-6 text-neutral-300" /></div>}
                  </div>
                  <div className="p-4"><h3 className="text-sm font-semibold text-vercel-black dark:text-vercel-white mb-1 line-clamp-2">{isFa ? p.title_fa : p.title_en}</h3></div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-vercel-black dark:text-vercel-white mb-6">{isFa ? "نظرات" : "Comments"} ({comments.length})</h2>
          <form onSubmit={handleCommentSubmit} className="mb-8 space-y-3">
            <input type="text" required value={commentForm.name} onChange={(e) => setCommentForm({...commentForm, name: e.target.value})} placeholder={isFa ? "نام شما" : "Your Name"} className="w-full px-4 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white" />
            <textarea required value={commentForm.message} onChange={(e) => setCommentForm({...commentForm, message: e.target.value})} placeholder={isFa ? "نظر خود را بنویسید..." : "Write your comment..."} rows={3} className="w-full px-4 py-2 text-sm rounded-lg bg-transparent shadow-border dark:shadow-dark-border outline-none focus:shadow-border-hover text-vercel-black dark:text-vercel-white"></textarea>
            <div className="flex justify-start"><TurnstileWidget onVerify={setTurnstileToken} /></div>
            <button type="submit" disabled={commentStatus === "loading"} className="px-6 py-2 text-sm font-medium text-white bg-vercel-black dark:bg-vercel-white dark:text-vercel-black rounded-lg disabled:opacity-50">{commentStatus === "loading" ? "..." : isFa ? "ارسال نظر" : "Post Comment"}</button>
            {commentStatus === "success" && <p className="text-xs text-green-500 mt-2">{isFa ? "نظر شما ثبت شد و پس از تایید نمایش داده می‌شود." : "Your comment has been submitted and is awaiting approval."}</p>}
          </form>
          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="p-4 rounded-xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold">{c.name.charAt(0)}</div>
                  <div><p className="text-sm font-semibold">{c.name}</p><p className="text-xs text-neutral-500">{new Date(c.created_at).toLocaleDateString(isFa ? 'fa-IR' : 'en-US')}</p></div>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{c.message}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
