// app/services/page.tsx
// Server Component — صفحه‌ی خدمات
// از کامپوننت Services صفحه‌ی اصلی reuse می‌کند
// فقط SEO metadata + JSON-LD اضافه می‌کند

import type { Metadata } from 'next'
import { Services } from '@/components/sections/Services'
import { getAllServices } from '@/lib/services'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vahidgoudini.ir'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'خدمات تخصصی | وحید گoudینی — مشاور هوش مصنوعی و اتوماسیون',
  description:
    'ترکیبی از رهبری استراتژیک و اجرای عمیق فنی برای رشد و بهینه‌سازی کسب‌وکار شما. خدمات هوش مصنوعی، اتوماسیون n8n، توسعه‌ی نرم‌افزار و زیرساخت.',
  alternates: {
    canonical: `${SITE_URL}/services`,
    languages: {
      'fa-IR': `${SITE_URL}/services`,
      'en-US': `${SITE_URL}/en/services`,
    },
  },
  openGraph: {
    title: 'خدمات تخصصی | وحید گoudینی',
    description:
      'ترکیبی از رهبری استراتژیک و اجرای عمیق فنی برای رشد و بهینه‌سازی کسب‌وکار شما.',
    url: `${SITE_URL}/services`,
    siteName: 'وحید گoudینی',
    type: 'website',
    locale: 'fa_IR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'خدمات تخصصی | وحید گoudینی',
    description: 'خدمات هوش مصنوعی، اتوماسیون n8n، توسعه‌ی نرم‌افزار و زیرساخت.',
  },
}

export default async function ServicesPage() {
  // fetch services برای JSON-LD (SEO)
  // خود کامپوننت Services هم fetch می‌کند ولی ما برای structured data نیاز داریم
  let services: { slug: string; title_fa: string; title_en: string }[] = []
  try {
    services = await getAllServices()
  } catch {
    // اگر خطا داد، JSON-LD خالی می‌ماند — ولی صفحه کار می‌کند
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'خدمات تخصصی وحید گoudینی',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.title_fa,
      url: `${SITE_URL}/services/${s.slug}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* کامپوننت Services همان بخش خدمات صفحه‌ی اصلی است */}
      <Services />
    </>
  )
}
