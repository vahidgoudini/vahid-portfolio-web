"use client";

import { Megaphone, Workflow, Bot, Globe, Server, BarChart3, Users, TrendingUp, Sparkles, Code2, BrainCircuit } from "lucide-react"
import { useLanguage } from "../context/LanguageContext"

export function SkillsMarquee() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';

  const baseSkillsRow1 = [
    { icon: TrendingUp, label: isFa ? "پرفورمنس مارکت" : "Performance Marketing" },
    { icon: Workflow, label: isFa ? "اتوماسیون (n8n)" : "Automation (n8n)" },
    { icon: Bot, label: isFa ? "ایجنت هوش مصنوعی" : "AI Agents" },
    { icon: BrainCircuit, label: isFa ? "اولاما / LLM" : "Ollama / LLMs" },
    { icon: Megaphone, label: isFa ? "دیجیتال مارکتینگ" : "Digital Marketing" },
    { icon: BarChart3, label: isFa ? "آنالیتیکس" : "Analytics" },
    { icon: Server, label: isFa ? "سرور / لینوکس" : "Server / Linux" },
  ];

  const baseSkillsRow2 = [
    { icon: Globe, label: isFa ? "وردپرس" : "WordPress" },
    { icon: Users, label: isFa ? "کار تیمی" : "Teamwork" },
    { icon: Sparkles, label: isFa ? "کلود هوش مصنوعی" : "Claude AI" },
    { icon: Code2, label: isFa ? "کودِکس" : "Codex" },
    { icon: Bot, label: isFa ? "ابزارهای LLM" : "LLM Tools" },
    { icon: Workflow, label: isFa ? "اتوماسیون" : "Automation" },
    { icon: BrainCircuit, label: isFa ? "اولاما" : "Ollama" },
  ];

  const skillsRow1 = [...baseSkillsRow1, ...baseSkillsRow1];
  const skillsRow2 = [...baseSkillsRow2, ...baseSkillsRow2];

  const pillClass = "flex items-center gap-2 flex-shrink-0 h-12 px-4 mr-4 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] transition-shadow duration-300 hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12),0px_4px_8px_rgba(0,0,0,0.04)] dark:hover:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.12),0px_4px_8px_rgba(0,0,0,0.3)]";

  // استایل ماسک برای محو کردن واقعی لبه‌ها (بدون استفاده از رنگ)
  const maskStyle = {
    WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
    maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
  };

  return (
    <div className="relative w-full mt-24 flex flex-col gap-4 overflow-hidden">
      
      {/* ردیف اول (حرکت به چپ) */}
      <div className="relative w-full overflow-hidden" style={maskStyle}>
        <div className="flex w-max animate-marquee-rtl hover:[animation-play-state:paused]">
          {skillsRow1.map((skill, i) => (
            <div key={`r1-${i}`} className={pillClass}>
              <skill.icon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
              <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400 whitespace-nowrap">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ردیف دوم (حرکت به راست - جهت خلاف) */}
      <div className="relative w-full overflow-hidden" style={maskStyle}>
        <div className="flex w-max animate-marquee-ltr hover:[animation-play-state:paused]">
          {skillsRow2.map((skill, i) => (
            <div key={`r2-${i}`} className={pillClass}>
              <skill.icon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
              <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400 whitespace-nowrap">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}