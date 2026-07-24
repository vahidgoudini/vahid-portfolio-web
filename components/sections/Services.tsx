"use client";

import { motion } from "framer-motion"
import { Code2, Server, BrainCircuit, Megaphone, Cloud } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"
import BorderGlow from "../ui/BorderGlow"

export function Services() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';

  const services = [
    {
      icon: Code2,
      title: isFa ? "مهندسی فرانت‌اند و UI" : "Frontend & UI Engineering",
      file: "frontend-ui.tsx",
      description: isFa ? "طراحی و توسعه رابط‌های کاربری مدرن، سریع و واکنش‌گرا با جدیدترین فریم‌ورک‌ها." : "Designing and developing modern, fast, and responsive UIs with the latest frameworks.",
      image: "/services/frontend.jpg",
      tags: ["React.js", "Next.js", "Vue.js", "TailwindCSS", "TypeScript"]
    },
    {
      icon: Server,
      title: isFa ? "بک‌اند و API" : "Backend & API",
      file: "backend-api.ts",
      description: isFa ? "پیاده‌سازی معماری‌های مقیاس‌پذیر، طراحی دیتابیس و توسعه رابط‌های برنامه‌نویسی امن." : "Implementing scalable architectures, database design, and secure API development.",
      image: "/services/backend.jpg",
      tags: ["Node.js", "Python", "REST API", "PostgreSQL", "Redis"]
    },
    {
      icon: BrainCircuit,
      title: isFa ? "هوش مصنوعی و اتوماسیون" : "AI & Automation",
      file: "ai-automation.py",
      description: isFa ? "ساخت AI Agents، اتوماسیون گردش کار با n8n و ادغام مدل‌های زبانی محلی (LLM)." : "Building AI Agents, workflow automation with n8n, and local LLM integration.",
      image: "/services/ai.jpg",
      tags: ["n8n", "Ollama", "Claude API", "AI Agents", "LLM"]
    },
    {
      icon: Cloud,
      title: isFa ? "زیرساخت ابری و DevOps" : "Cloud Infra & DevOps",
      file: "infra-devops.ts",
      description: isFa ? "مدیریت سرورهای لینوکسی، کانتینری‌سازی، مانیتورینگ و دیپلوی پیوسته (CI/CD)." : "Linux server management, containerization, monitoring, and CI/CD pipelines.",
      image: "/services/infra.jpg",
      tags: ["Linux", "Nginx", "Docker", "Cloudflare", "Vercel"]
    },
    {
      icon: Megaphone,
      title: isFa ? "رشد و دیجیتال مارکتینگ" : "Growth & Digital Marketing",
      file: "growth-cmo.ts",
      description: isFa ? "طراحی استراتژی‌های بازاریابی، مدیریت کمپین‌ها، سئو تکنیکال و مشاوره ارشد (CMO)." : "Marketing strategy, campaign management, technical SEO, and CMO consulting.",
      image: "/services/marketing.jpg",
      tags: ["SEO", "PPC", "CRO", "Analytics", "CMO"]
    }
  ];

  return (
    <section id="services" className="relative z-10 w-full max-w-6xl mx-auto py-24 px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white">
          {isFa ? "خدمات تخصصی" : "Expert Services"}
        </h2>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          {isFa ? "ترکیبی از رهبری استراتژیک و اجرای عمیق فنی برای رشد و بهینه‌سازی کسب‌وکار شما." : "A blend of strategic leadership and deep technical execution to grow and optimize your business."}
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      >
        {services.map((service, i) => (
          <motion.div 
            key={i}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          >
            {/* استفاده از کامپوننت BorderGlow به جای کارت ساده */}
            <BorderGlow
              edgeSensitivity={40}
              glowColor="220 90 60"
              borderRadius={12}
              glowRadius={30}
              glowIntensity={1.2}
              colors={['#3b82f6', '#8b5cf6', '#ec4899']}
              className="h-full group"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-black/5 dark:border-white/5 bg-neutral-50 dark:bg-zinc-900/50">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                    <span className="w-3 h-3 rounded-full bg-green-400"></span>
                  </div>
                  <div className="flex items-center gap-2 ml-2 text-xs text-neutral-400 font-mono">
                    <service.icon className="w-3.5 h-3.5" />
                    <span>{service.file}</span>
                  </div>
                </div>

                <div className="relative w-full h-40 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-zinc-950 to-transparent"></div>
                </div>

                <div className="p-6 flex-grow">
                  <h3 className="text-lg font-semibold text-vercel-black dark:text-vercel-white mb-3">{service.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm">{service.description}</p>
                </div>

                <div className="relative overflow-hidden py-4 border-t border-black/5 dark:border-white/5 bg-neutral-50 dark:bg-zinc-900/30" style={{ WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
                  <div className={`flex gap-3 w-max ${i % 2 === 0 ? 'animate-marquee-rtl' : 'animate-marquee-ltr'} hover:[animation-play-state:paused]`}>
                    {[...service.tags, ...service.tags].map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 text-xs font-medium rounded-md bg-white dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.05)] whitespace-nowrap">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </BorderGlow>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}