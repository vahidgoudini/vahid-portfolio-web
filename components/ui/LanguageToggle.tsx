"use client";

import { useLanguage } from "../context/LanguageContext";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-vercel-black shadow-border hover:shadow-border-hover dark:text-vercel-white dark:shadow-dark-border dark:hover:shadow-dark-card transition-[box-shadow] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-vercel-focus text-xs font-bold"
      aria-label="Toggle Language"
    >
      {lang === 'fa' ? 'EN' : 'FA'}
    </button>
  );
}