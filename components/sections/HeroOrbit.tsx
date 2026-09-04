"use client";

import { motion } from "framer-motion"
import { Megaphone, Workflow, Bot, Globe, Server, BarChart3, TrendingUp, BrainCircuit } from "lucide-react"

const skills = [
  { x: 100, y: 20, icon: TrendingUp, label: "پرفورمنس مارکت" },
  { x: 156.5, y: 43.5, icon: Workflow, label: "اتوماسیون (n8n)" },
  { x: 180, y: 100, icon: Bot, label: "AI Agents" },
  { x: 156.5, y: 156.5, icon: BrainCircuit, label: "Ollama / LLMs" },
  { x: 100, y: 180, icon: Megaphone, label: "دیجیتال مارکتینگ" },
  { x: 43.5, y: 156.5, icon: BarChart3, label: "آنالیتیکس" },
  { x: 20, y: 100, icon: Server, label: "سرور / لینوکس" },
  { x: 43.5, y: 43.5, icon: Globe, label: "وردپرس" },
];

export function HeroOrbit() {
  return (
    <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] mx-auto mt-24">
      {/* خطوط متصل کننده با انیمیشن کشیده شدن */}
      <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 200 200">
        {skills.map((skill, i) => (
          <motion.path
            key={`line-${i}`}
            d={`M 100 100 L ${skill.x} ${skill.y}`}
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            className="text-neutral-300 dark:text-neutral-700"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 1 + i * 0.15, ease: "easeInOut" }}
          />
        ))}
      </svg>

      {/* دایره مرکزی (پروفایل) */}
      <motion.div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex items-center justify-center shadow-card dark:shadow-dark-card bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-zinc-800 dark:to-zinc-900"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {/* بعدا عکس شما اینجا قرار می‌گیرد، فعلا یک حرف اول نامتان را میگذاریم */}
        <span className="text-3xl font-bold text-vercel-black dark:text-vercel-white">V</span>
      </motion.div>

      {/* ایکون‌های مهارت‌ها */}
      {skills.map((skill, i) => {
        const left = `${(skill.x / 200) * 100}%`;
        const top = `${(skill.y / 200) * 100}%`;
        
        return (
          <motion.div 
            key={`skill-${i}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
            style={{ left, top }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.2 + i * 0.15, ease: "backOut" }}
          >
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center shadow-border dark:shadow-dark-border hover:shadow-border-hover dark:hover:shadow-dark-card transition-shadow duration-300">
              <skill.icon className="w-5 h-5 text-vercel-black dark:text-vercel-white" />
            </div>
            <span className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 font-medium whitespace-nowrap">
              {skill.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}