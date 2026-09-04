"use client";

import { usePathname } from 'next/navigation';
import { Header } from './Header';

export function AppHeader() {
  const pathname = usePathname();
  // اگر کاربر در پنل ادمین بود، منوی سایت نمایش داده نشود
  if (pathname.startsWith('/admin')) return null;
  return <Header />;
}