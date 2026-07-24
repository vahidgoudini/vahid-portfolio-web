"use client";

import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { ArrowLeft } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"

export function CTA() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';

  return (
    <section id="contact" className="relative z-10 w-full max-w-6xl mx-auto py-24 px-6">
      <motion.div 
        className="relative overflow-hidden rounded-3xl bg-vercel-black dark:bg-vercel-white px-8 py-16 md:py-24 text-center"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-white dark:text-vercel-black text-balance">
            {isFa ? "آماده‌اید کسب‌وکار خود را هوشمند کنید؟" : "Ready to make your business smarter?"}
          </h2>
          <p className="text-lg text-white/80 dark:text-black/70 max-w-2xl text-pretty">
            {isFa ? "اگر به دنبال ترکیب استراتژی‌های مدیریتی با قدرت هوش مصنوعی هستید، بیایید صحبت کنیم." : "If you're looking to blend management strategy with AI power, let's talk."}
          </p>
          
          <div className="mt-4">
            <a href="mailto:vahidgoudini@gmail.com">
              <Button className="bg-vercel-white text-vercel-black hover:bg-white/90 dark:bg-vercel-black dark:text-vercel-white dark:hover:bg-black/90">
                {isFa ? "رزرو جلسه مشاوره" : "Book a Consultation"}
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}