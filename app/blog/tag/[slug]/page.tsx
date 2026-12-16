// app/blog/tag/[slug]/page.tsx
// Server Component — صفحه‌ی آرشیو tag (برچسب)
// SEO کامل + JSON-LD + ISR ساعتی

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllTags, getPostsByTagSlug } from '@/lib/tags'
import { TagView } from './TagView'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vahidgoudini.ir'

export const revalidate = 3600
export const dynamicParams = false

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const tags = await getAllTags()
    return tags.map((t) => ({ slug: t.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { tag } = await getPostsByTagSlug(slug)

  if (!tag) {
    return {
      title: 'برچسب یافت نشد',
      robots: { index: false, follow: false },
    }
  }

  const title = `برچسب: ${tag.name} | وبلاگ وحید گoudینی`
  const description = `همه‌ی مقالات با برچسب «${tag.name}» — ${tag.count} مقاله.`
  const url = `${SITE_URL}/blog/tag/${slug}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'fa-IR': url,
        'en-US': `${SITE_URL}/en/blog/tag/${slug}`,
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

export default async function TagPage({ params }: PageProps) {
  const { slug } = await params
  const { posts, tag } = await getPostsByTagSlug(slug)
  const allTags = await getAllTags()

  if (!tag) {
    notFound()
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'وبلاگ', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: `برچسب: ${tag!.name}`, item: `${SITE_URL}/blog/tag/${slug}` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: `برچسب: ${tag!.name}`,
        url: `${SITE_URL}/blog/tag/${slug}`,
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
      <TagView posts={posts} tag={tag!} allTags={allTags} />
    </>
  )
}
