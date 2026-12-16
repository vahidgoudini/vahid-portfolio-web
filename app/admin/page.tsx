"use client";

import { useEffect, useState } from "react";
import { LogoutButton } from "../../components/admin/LogoutButton";
import { ServicesManager } from "../../components/admin/ServicesManager";
import { CasesManager } from "../../components/admin/CasesManager";
import { ConsultationsManager } from "../../components/admin/ConsultationsManager";
import { BlogManager } from "../../components/admin/BlogManager";
import { CommentsManager } from "../../components/admin/CommentsManager";
import { SettingsManager } from "../../components/admin/SettingsManager";
import { useLanguage } from "../../components/context/LanguageContext";
import { Loader2, Settings, LayoutDashboard, Briefcase, FileText, Mail, PenTool, MessageSquare, SlidersHorizontal, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { PagesManager } from "../../components/admin/PagesManager";

export default function AdminDashboard() {
  const { lang } = useLanguage();
  const isRTL = lang === 'fa';

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ services: 0, cases: 0, posts: 0, consultations: 0 });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        setStats(await res.json());
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0a0a0a]">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', label: isRTL ? 'داشبورد' : 'Dashboard', icon: LayoutDashboard },
    { id: 'consultations', label: isRTL ? 'درخواست‌های مشاوره' : 'Consultations', icon: Mail },
    { id: 'comments', label: isRTL ? 'نظرات وبلاگ' : 'Comments', icon: MessageSquare },
    { id: 'services', label: isRTL ? 'مدیریت خدمات' : 'Services', icon: Briefcase },
    { id: 'cases', label: isRTL ? 'مدیریت نمونه‌کارها' : 'Case Studies', icon: FileText },
    { id: 'blog', label: isRTL ? 'مدیریت وبلاگ' : 'Blog', icon: PenTool },
    { id: 'settings', label: isRTL ? 'مدیریت صفحات' : 'Site Settings', icon: SlidersHorizontal },
    { id: 'pages', label: isRTL ? 'صفحات سایت' : 'Pages', icon: FileText },
  ];

  const StatCard = ({ title, count, icon: Icon }: { title: string, count: number, icon: any }) => (
    <div className="p-6 rounded-2xl bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] transition-shadow hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12),0px_4px_8px_rgba(0,0,0,0.04)]">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-neutral-500">{title}</p>
          <p className="text-3xl font-bold text-vercel-black dark:text-vercel-white mt-2">{count}</p>
        </div>
        <div className="p-2 rounded-lg bg-neutral-100 dark:bg-zinc-900 text-vercel-develop dark:text-red-400">
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#0a0a0a] flex">

      {/* سایدبار */}
      <aside
        className={`bg-white dark:bg-zinc-950 ${isRTL ? 'border-l' : 'border-r'} border-black/5 dark:border-white/5 flex flex-col h-screen sticky top-0 z-50 transition-all duration-300 overflow-hidden ${
          sidebarOpen ? 'w-64 p-4' : 'w-0 p-0'
        }`}
      >
        <div className={`flex items-center gap-2 font-semibold text-vercel-black dark:text-vercel-white mb-8 p-2 whitespace-nowrap ${!sidebarOpen ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
          <Settings className="w-5 h-5 flex-shrink-0" />
          <span>Vahid Admin</span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto whitespace-nowrap">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? "bg-vercel-black text-white dark:bg-vercel-white dark:text-vercel-black"
                  : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-900"
              }`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t border-black/5 dark:border-white/5 whitespace-nowrap">
          <LogoutButton />
        </div>
      </aside>

      {/* محتوای اصلی */}
      <main className="flex-1 p-8 overflow-y-auto">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="mb-6 p-2 rounded-lg bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:bg-neutral-100 dark:hover:bg-zinc-900 transition-colors text-vercel-black dark:text-vercel-white"
          title={sidebarOpen ? (isRTL ? "بستن منو" : "Hide sidebar") : (isRTL ? "باز کردن منو" : "Show sidebar")}
        >
          {sidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
        </button>

        {activeTab === 'dashboard' && (
          <div>
            <h1 className="text-3xl font-semibold text-vercel-black dark:text-vercel-white mb-2">
              {isRTL ? 'داشبورد مدیریت' : 'Admin Dashboard'}
            </h1>
            <p className="text-neutral-500 mb-8">
              {isRTL ? 'خلاصه وضعیت سایت و محتواهای شما' : 'Overview of your site and content'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title={isRTL ? 'درخواست‌های مشاوره' : 'Consultations'} count={stats.consultations} icon={Mail} />
              <StatCard title={isRTL ? 'خدمات فعال' : 'Services'} count={stats.services} icon={Briefcase} />
              <StatCard title={isRTL ? 'نمونه‌کارها' : 'Case Studies'} count={stats.cases} icon={FileText} />
              <StatCard title={isRTL ? 'مقالات وبلاگ' : 'Blog Posts'} count={stats.posts} icon={PenTool} />
            </div>
          </div>
        )}

        {activeTab === 'consultations' && <ConsultationsManager />}
        {activeTab === 'comments' && <CommentsManager />}
        {activeTab === 'services' && <ServicesManager />}
        {activeTab === 'cases' && <CasesManager />}
        {activeTab === 'blog' && <BlogManager />}
        {activeTab === 'settings' && <SettingsManager />}
        {activeTab === 'pages' && <PagesManager />}
      </main>
    </div>
  );
}
