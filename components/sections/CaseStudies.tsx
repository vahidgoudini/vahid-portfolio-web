"use client";

import { useRef } from "react";
import { motion } from "framer-motion"
import { ArrowUpLeft, ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import BorderGlow from "../ui/BorderGlow"

export function CaseStudies() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';
  const sliderRef = useRef<HTMLDivElement>(null);

  const cases = [
    { title: isFa ? "پلتفرم فین‌تک" : "Fintech Platform", category: isFa ? "هوش مصنوعی" : "AI", description: isFa ? "پیاده‌سازی AI Agents برای پشتیبانی فروش و ادغام با CRM." : "Deployed AI Agents for sales support and CRM integration.", image: "/cases/case1.jpg", tags: ["AI", "CRM", "B2C"] },
    { title: isFa ? "زیرساخت ابری Vclouds" : "Vclouds Infra", category: isFa ? "زیرساخت" : "DevOps", description: isFa ? "راه‌اندازی سرورهای لینوکسی، مانیتورینگ و اتوماسیون n8n." : "Linux servers, monitoring, and n8n automation.", image: "/cases/case2.jpg", tags: ["Linux", "Nginx", "n8n"] },
    { title: isFa ? "آژانس Parsiads" : "Parsiads Agency", category: isFa ? "مارکتینگ" : "Marketing", description: isFa ? "مدیریت بودجه PPC، سئو و CRO." : "Managed PPC, SEO, and CRO.", image: "/cases/case3.jpg", tags: ["PPC", "SEO", "CRO"] },
    { title: isFa ? "هلدینگ Etot" : "Etot Holding", category: isFa ? "مدیریت ارشد" : "CMO", description: isFa ? "استراتژی محتوا و مدیریت تیم." : "Content strategy and team management.", image: "/cases/case4.jpg", tags: ["Strategy", "B2C"] },
    { title: isFa ? "موسسه Speakon" : "Speakon Institute", category: isFa ? "توسعه وب" : "Web Dev", description: isFa ? "مهاجرت به وردپرس و پورتال آزمون." : "WP migration and exam portal.", image: "/cases/case5.jpg", tags: ["WordPress", "Portal"] },
    { title: isFa ? "هلدینگ Samen" : "Samen Holding", category: isFa ? "توسعه وب" : "Web Dev", description: isFa ? "قالب اختصاصی و WHMCS." : "Custom theme and WHMCS.", image: "/cases/case6.jpg", tags: ["WHMCS", "UI"] },
    { title: isFa ? "آژانس Avrinet" : "Avrinet Agency", category: isFa ? "وب و گرافیک" : "Web & Graphics", description: isFa ? "طراحی وب و شبکه‌های اجتماعی." : "Web design and social media.", image: "/cases/case7.jpg", tags: ["Design", "Social"] },
    { title: isFa ? "آژانس Homadis" : "Homadis Agency", category: isFa ? "مارکتینگ" : "Marketing", description: isFa ? "مدیریت وب و دیجیتال مارکتینگ." : "Web management and digital marketing.", image: "/cases/case8.jpg", tags: ["Marketing", "Network"] },
    { title: isFa ? "بیمه پاسارگاد" : "Pasargad Insurance", category: isFa ? "طراحی وب" : "Web Design", description: isFa ? "طراحی رابط کاربری وب‌سایت." : "Website UI design.", image: "/cases/case9.jpg", tags: ["UI/UX", "Corporate"] },
    { title: isFa ? "پلتفرم Iranmezon" : "Iranmezon Platform", category: isFa ? "توسعه وب" : "Web Dev", description: isFa ? "توسعه پلتفرم با پرفورمنس بالا." : "High-performance platform dev.", image: "/cases/case10.jpg", tags: ["E-commerce", "UI"] }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.offsetWidth * 0.8;
      sliderRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="cases" className="relative z-10 w-full max-w-7xl mx-auto py-24 px-6">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white">
            {isFa ? "نمونه‌کارها و پروژه‌ها" : "Case Studies & Projects"}
          </h2>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl">
            {isFa ? "نگاهی به پروژه‌هایی که در آن‌ها چالش‌های پیچیده را حل کرده‌ام." : "A look at projects where I solved complex challenges."}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => scroll('right')} className="p-3 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12)] transition-all">
            <ChevronRight className="w-5 h-5 text-vercel-black dark:text-vercel-white" />
          </button>
          <button onClick={() => scroll('left')} className="p-3 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12)] transition-all">
            <ChevronLeft className="w-5 h-5 text-vercel-black dark:text-vercel-white" />
          </button>
        </div>
      </div>

      <div ref={sliderRef} className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing">
        {cases.map((project, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, margin: "-50px" }} 
            transition={{ duration: 0.4, delay: i * 0.05 }}
            // عرض برای اسلایدر
            className="snap-start shrink-0 w-[85%] md:w-[45%] lg:w-[31.5%]"
          >
            {/* استفاده از BorderGlow برای کارت‌های نمونه‌کار */}
            <BorderGlow
              edgeSensitivity={40}
              glowColor="220 90 60"
              borderRadius={24} // گوشه‌های گردتر برای کارت‌های بزرگ‌تر
              glowRadius={30}
              glowIntensity={1.2}
              colors={['#3b82f6', '#8b5cf6', '#ec4899']}
              className="group h-full"
            >
              <div className="relative w-full h-48 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-zinc-950 via-transparent to-transparent"></div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <span className="text-xs font-medium text-vercel-develop dark:text-blue-400 mb-2 uppercase tracking-wide">{project.category}</span>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-vercel-black dark:text-vercel-white">{project.title}</h3>
                  <ArrowUpLeft className="w-5 h-5 text-neutral-300 dark:text-neutral-700 group-hover:text-vercel-black dark:group-hover:text-vercel-white transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 flex-shrink-0" />
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex-grow mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 text-[10px] font-medium rounded-full bg-neutral-100 text-neutral-600 dark:bg-zinc-900 dark:text-neutral-400">{tag}</span>
                  ))}
                </div>
              </div>
            </BorderGlow>
          </motion.div>
        ))}
      </div>
    </section>
  );
}