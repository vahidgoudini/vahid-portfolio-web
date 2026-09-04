"use client";

import { motion } from "framer-motion"
import { Briefcase, Rocket, Code2, Bot } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"

export function About() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';

  const timeline = [
    { year: "2017 - 2018", title: isFa ? "آغاز حرفه‌ای و فریلنسری" : "Start of Professional Career", description: isFa ? "شروع فعالیت به عنوان طراح وب در آژانس آفتاب‌نت و پلتفرم‌های فریلنسری." : "Started as a web designer at Aftabnet Agency and freelance platforms.", icon: Rocket },
    { year: "2018 - 2019", title: isFa ? "آژانس دیجیتال آورینت" : "Avrinet Digital Agency", description: isFa ? "طراحی وب، گرافیک، شبکه‌های اجتماعی و پروژه‌های ۳۶۰ درجه." : "Web design, graphics, social media, and 360-degree projects.", icon: Briefcase },
    { year: "2019 - 2020", title: isFa ? "موسسه اسپیک‌آن و هومادیس" : "Speakon Institute & Homadis", description: isFa ? "مهاجرت به وردپرس، توسعه پورتال آزمون و مدیریت دیجیتال مارکتینگ." : "WordPress migration, exam portal development, and digital marketing management.", icon: Code2 },
    { year: "2020 - 2022", title: isFa ? "مدیریت ارشد (CMO) هلدینگ Etot" : "CMO at Etot Holding", description: isFa ? "طراحی استراتژی محتوا، اجرای کمپین‌های PPC و مدیریت تیم." : "Content strategy, PPC campaigns, and team management.", icon: Briefcase },
    { year: "2021 - Present", title: isFa ? "بنیان‌گذاری Vclouds و Parsiads" : "Founded Vclouds & Parsiads", description: isFa ? "تاسیس شرکت زیرساختی و آژانس تبلیغاتی." : "Founded an infrastructure company and an ad agency.", icon: Rocket },
    { year: "2022 - 2023", title: isFa ? "استراتژیست CMO در فین‌تک" : "CMO Strategist at Fintech", description: isFa ? "طراحی پلتفرم سرمایه‌گذاری جمعی و مدیریت رشد B2C." : "Designed crowdfunding platform and managed B2C growth.", icon: Briefcase },
    { year: "2023 - Present", title: isFa ? "متخصص ارشد هوش مصنوعی" : "Senior AI & Automation Specialist", description: isFa ? "پیاده‌سازی AI Agents، Ollama و اتوماسیون با n8n." : "Implementing AI Agents, Ollama, and n8n automation.", icon: Bot }
  ];

  return (
        <section id="about" className="relative z-10 w-full max-w-6xl mx-auto py-24 px-6 scroll-mt-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-vercel-black dark:text-vercel-white">
          {isFa ? "درباره من" : "About Me"}
        </h2>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          {isFa ? "مسیر من از طراحی وب آغاز شد، به مدیریت ارشد رسید و اکنون در دل تکنولوژی‌های هوش مصنوعی است." : "My journey started in web design, moved to senior management, and is now deep in AI technology."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        <motion.div className="lg:col-span-2 flex flex-col items-center lg:items-end gap-8" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="relative w-64 h-64 rounded-3xl overflow-hidden shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08),0px_8px_30px_rgba(0,0,0,0.04)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08),0px_8px_30px_rgba(0,0,0,0.4)]">
            <img src="/profile.jpg" alt="Vahid Goudini" className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-4 w-full max-w-xs">
            <div className="text-center p-4 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
              <div className="text-2xl font-bold text-vercel-black dark:text-vercel-white">+8</div>
              <div className="text-xs text-neutral-500 mt-1">{isFa ? "سال تجربه" : "Years Exp"}</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
              <div className="text-2xl font-bold text-vercel-black dark:text-vercel-white">+30</div>
              <div className="text-xs text-neutral-500 mt-1">{isFa ? "پروژه موفق" : "Projects"}</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
              <div className="text-2xl font-bold text-vercel-black dark:text-vercel-white">2</div>
              <div className="text-xs text-neutral-500 mt-1">{isFa ? "شرکت تاسیس شده" : "Companies"}</div>
            </div>
          </div>
        </motion.div>

        <motion.div className="lg:col-span-3 w-full" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="relative max-h-[400px] overflow-y-auto no-scrollbar border-r-2 border-neutral-200 dark:border-neutral-800 pr-8 space-y-10 pl-4">
            {timeline.map((item, i) => (
              <div key={i} className="relative">
                <div className="absolute -right-[41px] top-0 w-4 h-4 rounded-full bg-white dark:bg-zinc-950 border-2 border-vercel-black dark:border-vercel-white flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-vercel-black dark:bg-vercel-white"></div>
                </div>
                <span className="text-xs font-mono text-vercel-develop dark:text-blue-400 uppercase tracking-wide">{item.year}</span>
                <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white mt-1 mb-2 flex items-center gap-2">
                  <item.icon className="w-4 h-4 text-neutral-400" />
                  {item.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}