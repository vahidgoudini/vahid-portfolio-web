"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

type Lang = 'fa' | 'en';

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fa: {
    nav_services: "خدمات",
    nav_cases: "نمونه‌کارها",
    nav_about: "درباره من",
    nav_contact: "تماس",
    hero_badge: "در دسترس برای پروژه‌های هوش مصنوعی و اتوماسیون",
    hero_name: "وحید گودینی",
    hero_bio: "متخصص ارشد هوش مصنوعی، اتوماسیون کسب‌وکار و زیرساخت. من استراتژی‌های تجاری را با معماری سیستم‌های هوش مصنوعی ترکیب می‌کنم تا رشد و بهره‌وری سازمان شما را تضمین کنم.",
    hero_cta_primary: "رزرو جلسه مشاوره",
    hero_cta_secondary: "مشاهده نمونه‌کارها",
    nav_blog: "وبلاگ", // این خط اضافه شد
  },
  en: {
    nav_services: "Services",
    nav_cases: "Case Studies",
    nav_about: "About",
    nav_contact: "Contact",
    hero_badge: "Available for AI & Automation Projects",
    hero_name: "Vahid Goudini",
    hero_bio: "Senior AI Automation & Infrastructure Specialist. I blend business strategy with AI architecture to guarantee your organization's growth and productivity.",
    hero_cta_primary: "Book a Consultation",
    hero_cta_secondary: "View Case Studies",
    nav_blog: "Blog", // این خط اضافه شد
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('fa');

  useEffect(() => {
    // تنظیم جهت متن و زبان سند هنگام تغییر زبان
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLang = () => setLang(prev => (prev === 'fa' ? 'en' : 'fa'));
  const t = (key: string) => translations[lang][key as keyof typeof translations[lang]] || key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}