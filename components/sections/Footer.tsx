"use client";

import { useLanguage } from "../context/LanguageContext"
import { Mail, Globe, Code2, Briefcase } from "lucide-react"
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
    { icon: Code2, href: "https://github.com/", label: "GitHub" },
    { icon: Briefcase, href: "https://linkedin.com/", label: "LinkedIn" },
    { icon: Globe, href: "https://vahidgoudini.ir", label: "Website" },
  ];

  return (
    <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12">
      <div className="rounded-3xl p-8 md:p-12 bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)]">
        
        <div className="flex flex-col md:flex-row justify-between gap-10">
          
          {/* بخش راست: لوگو و توضیحات */}
          <div className="max-w-sm">
            <h3 className="text-xl font-semibold text-vercel-black dark:text-vercel-white">
              Vahid Goudini
            </h3>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {isFa ? "متخصص ارشد هوش مصنوعی، اتوماسیون کسب‌وکار و زیرساخت. ترکیب استراتژی و اجرای عمیق فنی." : "Senior AI Automation & Infrastructure Specialist. Blending strategy with deep technical execution."}
            </p>
          </div>

          {/* بخش چپ: لینک‌ها و شبکه‌های اجتماعی */}
          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <h4 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">
                {isFa ? "پیمایش" : "Navigation"}
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm text-neutral-700 dark:text-neutral-300 hover:text-vercel-black dark:hover:text-vercel-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">
                {isFa ? "ارتباط با من" : "Connect"}
              </h4>
              <div className="flex gap-3">
                {socials.map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2.5 rounded-full bg-white dark:bg-zinc-900 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12),0px_4px_8px_rgba(0,0,0,0.04)] dark:hover:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.12),0px_4px_8px_rgba(0,0,0,0.3)] transition-all duration-300"
                  >
                    <social.icon className="w-4 h-4 text-vercel-black dark:text-vercel-white" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* خط جداکننده و کپی‌رایت */}
        <div className="mt-12 pt-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} Vahid Goudini. {isFa ? "تمامی حقوق محفوظ است." : "All rights reserved."}
          </p>
          <p className="text-xs text-neutral-500 font-mono">
            {isFa ? "ساخته شده با Next.js و Tailwind CSS" : "Built with Next.js & Tailwind CSS"}
          </p>
        </div>

      </div>
    </footer>
  );
}