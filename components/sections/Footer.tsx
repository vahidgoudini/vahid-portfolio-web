"use client";

import { useLanguage } from "../context/LanguageContext"
import { Mail } from "lucide-react"
import { LinkedInIcon } from "../ui/LinkedInIcon"
import { InstagramIcon } from "../ui/InstagramIcon"
import { CodePenIcon } from "../ui/CodePenIcon"
import { BaleIcon } from "../ui/BaleIcon"
import { GitHubIcon } from "../ui/GitHubIcon"
import { TelegramIcon } from "../ui/TelegramIcon"

export function Footer() {
  const { lang } = useLanguage();
  const isFa = lang === 'fa';

  const navLinks = [
    { href: "#services", label: isFa ? "خدمات" : "Services" },
    { href: "#cases", label: isFa ? "نمونه‌کارها" : "Case Studies" },
    { href: "#about", label: isFa ? "درباره من" : "About" },
    { href: "#contact", label: isFa ? "تماس" : "Contact" },
  ];

  const socials = [
    { icon: Mail, href: "mailto:vahidgoudini@gmail.com", label: "Email" },
    { icon: LinkedInIcon, href: "https://www.linkedin.com/in/vahid-goudini-bb959aa3/", label: "LinkedIn" },
    { icon: InstagramIcon, href: "https://www.instagram.com/vahidgoudini.ir/", label: "Instagram" },
    { icon: TelegramIcon, href: "https://t.me/vahidgoudini", label: "Telegram" },
    { icon: GitHubIcon, href: "https://github.com/vahidgoudini", label: "GitHub" },
    { icon: CodePenIcon, href: "https://codepen.io/vahidgoudini", label: "CodePen" },
    { icon: BaleIcon, href: "https://ble.ir/vahidgoudini", label: "Bale" },
  ];

  return (
    <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12">
      <div className="rounded-3xl p-8 md:p-12 bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div className="max-w-sm">
            <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white">Vahid Goudini</h3>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {isFa ? "متخصص ارشد هوش مصنوعی، اتوماسیون کسب‌وکار و زیرساخت. ترکیب استراتژی و اجرای عمیق فنی." : "Senior AI Automation & Infrastructure Specialist. Blending strategy with deep technical execution."}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <h4 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">{isFa ? "پیمایش" : "Navigation"}</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}><a href={link.href} className="text-sm text-neutral-700 dark:text-neutral-300 hover:text-vercel-black dark:hover:text-vercel-white transition-colors">{link.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">{isFa ? "ارتباط با من" : "Connect"}</h4>
              <div className="flex gap-3">
                {socials.map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="p-2.5 rounded-full bg-neutral-100 dark:bg-zinc-900 text-vercel-black dark:text-vercel-300 hover:text-vercel-develop dark:hover:text-red-400 transition-colors duration-300">
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} Vahid Goudini. {isFa ? "تمامی حقوق محفوظ است." : "All rights reserved."}</p>
          <p className="text-xs text-neutral-500 font-mono">{isFa ? "ساخته شده با Next.js و Tailwind CSS" : "Built with Next.js & Tailwind CSS"}</p>
        </div>
      </div>
    </footer>
  );
}