"use client";

import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { ArrowLeft, Sparkles } from "lucide-react"
import { RetroGrid } from "../components/ui/RetroGrid"
import { SkillsMarquee } from "../components/sections/SkillsMarquee"
import { Services } from "../components/sections/Services"
import { CaseStudies } from "../components/sections/CaseStudies"
import { About } from "../components/sections/About"
import { BlogCarousel } from "../components/sections/BlogCarousel"
import { CTA } from "../components/sections/CTA"
import { Footer } from "../components/sections/Footer"
import { useLanguage } from "../components/context/LanguageContext"
import { PortraitCursor } from "../components/ui/PortraitCursor"

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="relative flex min-h-screen flex-col items-center">

      {/* بخش هیرو */}
      <section className="relative z-10 w-full flex flex-col items-center justify-center min-h-screen py-32 px-6 overflow-hidden">
        <RetroGrid />

        <div className="w-full max-w-3xl flex flex-col items-center text-center gap-8">

          {/* نمایش پرتره تعاملی بالای نام */}
          <PortraitCursor />

          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-vercel-black bg-white/80 backdrop-blur-sm shadow-border dark:text-vercel-white dark:bg-zinc-900/80 dark:shadow-dark-border animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('hero_badge')}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white animate-fade-in-up text-balance" style={{ animationDelay: '0.2s' }}>
            {t('hero_name')}
          </h1>

          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 animate-fade-in-up text-pretty" style={{ animationDelay: '0.3s' }}>
            {t('hero_bio')}
          </p>

          {/* دکمه‌های هیرو با لینک اسکرول */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mt-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <a href="#contact" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full sm:w-auto">
                {t('hero_cta_primary')}
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </a>
            <a href="#cases" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto">
                {t('hero_cta_secondary')}
              </Button>
            </a>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mt-16">
          <SkillsMarquee />
        </div>
      </section>

      {/* بخش خدمات */}
      <Services />

      {/* بخش نمونه‌کارها */}
      <CaseStudies />

      {/* بخش درباره من */}
      <About />

      {/* بخش آخرین مقالات وبلاگ (کروسل) */}
      <BlogCarousel />

      {/* بخش فراخوان به اقدام (CTA) */}
      <CTA />


    </main>
  )
}
