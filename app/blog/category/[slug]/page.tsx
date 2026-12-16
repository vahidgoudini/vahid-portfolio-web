// app/blog/category/[slug]/page.tsx
// Server Component — صفحه‌ی آرشیو دسته‌بندی وبلاگ
//
// وظایف:
// - generateStaticParams: prefetch دسته‌های شناخته شده در build time
// - generateMetadata: SEO کامل با canonical + alternate + openGraph
// - JSON-LD: BreadcrumbList + CollectionPage برای rich results
// - fetch از MariaDB از طریق lib/categories (که از lib/db.ts شما استفاده می‌کند)
// - pass داده‌ها به CategoryView (Client Component) برای render با useLanguage + انیمیشن

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getAllCategories,
  getPostsByCategorySlug,
} from '@/lib/categories'
import { CategoryView } from './CategoryView'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vahidgoudini.ir'

// ISR — هر ساعت یک‌بار regenerated می‌شود
export const revalidate = 3600
export const dynamicParams = false

interface PageProps {
  params: Promise<{ slug: string }>
}

// برای build استاتیک: همه‌ی دسته‌های موجود را prefetch کن
export async function generateStaticParams() {
  try {
    const cats = await getAllCategories()
    return cats.map((c) => ({ slug: c.slug }))
  } catch {
    return []
  }
}

// SEO metadata کامل
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { category } = await getPostsByCategorySlug(slug)

  if (!category) {
    return {
      title: 'دسته‌بندی یافت نشد',
      robots: { index: false, follow: false },
    }
  }

  const title = `دسته‌بندی: ${category.nameFa} | وبلاگ وحید گoudینی`
  const description = `همه‌ی مقالات ${category.nameFa} — ${category.count} مقاله تخصصی در حوزه‌ی ${category.nameFa}.`
  const url = `${SITE_URL}/blog/category/${slug}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'fa-IR': url,
        'en-US': `${SITE_URL}/en/blog/category/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'وحید گoudینی',
      type: 'website',
      locale: 'fa_IR',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const { posts, category } = await getPostsByCategorySlug(slug)
  const allCategories = await getAllCategories()

  if (!category) {
    notFound()
  }

  // JSON-LD برای SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'خانه',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'وبلاگ',
            item: `${SITE_URL}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.nameFa,
            item: `${SITE_URL}/blog/category/${slug}`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: `دسته‌بندی: ${category.nameFa}`,
        url: `${SITE_URL}/blog/category/${slug}`,
        numberOfItems: posts.length,
        inLanguage: 'fa-IR',
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryView
        posts={posts}
        category={category}
        allCategories={allCategories}
      />
    </>
  )
}
