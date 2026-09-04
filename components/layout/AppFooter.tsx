"use client";

import { usePathname } from 'next/navigation';
import { Footer } from '../sections/Footer';

export function AppFooter() {
  const pathname = usePathname();
  // اگر کاربر در پنل ادمین بود، فوتر نمایش داده نشود
  if (pathname.startsWith('/admin')) return null;
  return <Footer />;
}