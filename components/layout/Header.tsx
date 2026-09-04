"use client";

import Link from "next/link"
import { ThemeToggle } from "../ui/ThemeToggle"
import { LanguageToggle } from "../ui/LanguageToggle"
import { useLanguage } from "../context/LanguageContext"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { t } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/#services", label: t('nav_services') },
    { href: "/#cases", label: t('nav_cases') },
    { href: "/#about", label: t('nav_about') },
    { href: "/blog", label: t('nav_blog') },
    { href: "/#contact", label: t('nav_contact') },
  ]

  // تابع هوشمند برای انتقال به صفحه اصلی و اسکرول پس از لود شدن داده‌ها
  const handleNavClick = (e: React.MouseEvent, href: string) => {
    // اگر لینک هشتگ دار بود (مثل /#services)
    if (href.includes('#')) {
      e.preventDefault();
      const sectionId = href.split('#')[1];
      
      // ابتدا به صفحه اصلی برو
      router.push('/');
      
      // بعد از لود شدن صفحه و داده‌ها (۵۰۰ میلی‌ثانیه تاخیر)، به سمت سکشن اسکرول کن
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4">
      <nav 
        className={`mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isScrolled 
            ? "max-w-5xl px-6 py-3 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08),_0px_4px_12px_rgba(0,0,0,0.04)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08),_0px_4px_12px_rgba(0,0,0,0.3)]"
            : "max-w-6xl px-6 py-5 bg-transparent shadow-none"
        }`}
      >
        <Link href="/" className="text-lg font-semibold tracking-tight text-vercel-black dark:text-vercel-white whitespace-nowrap">
          Vahid Goudini
        </Link>
        
        <div className="flex items-center gap-4 md:gap-8">
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-400">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-vercel-black dark:hover:text-vercel-white transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
          
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  )
}