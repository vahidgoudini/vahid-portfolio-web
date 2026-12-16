import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getAllPublishedSlugs,
  getPublishedPost,
  getApprovedComments,
  getRelatedPosts,
} from '@/lib/blog'
import { PostView } from './PostView'

const SITE_URL = 'https://vahidgoudini.ir'

// ISR: هر ساعت بازتولید؛ مقاله‌های جدید هنگام اولین بازدید ساخته می‌شوند
export const revalidate = 3600

interface PageProps {
  params: Promise<{ slug: string }>
}

function decodeSlug(s: string): string {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

function absUrl(u?: string | null): string | undefined {
  if (!u) return undefined
  if (/^https?:\/\//i.test(u)) return u
  return SITE_URL + (u.startsWith('/') ? '' : '/') + u
}

function toIso(v: unknown): string | undefined {
  if (!v) return undefined
  const d = new Date(v as string)
  return isNaN(d.getTime()) ? undefined : d.toISOString()
}

export async function generateStaticParams() {
  try {
    const slugs = await getAllPublishedSlugs()
    return slugs.map((slug) => ({ slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = decodeSlug((await params).slug)
  const post = await getPublishedPost(slug).catch(() => null)

  if (!post) {
    return { title: 'مقاله یافت نشد', robots: { index: false, follow: false } }
  }

  const title: string = post.meta_title || post.title_fa || post.title_en
  const description: string | undefined =
    post.meta_description || post.excerpt_fa || post.excerpt_en || undefined
  const url = `${SITE_URL}/blog/${encodeURIComponent(slug)}`
  const image = absUrl(post.cover_image_url)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'وحید گودینی',
      type: 'article',
      locale: 'fa_IR',
      publishedTime: toIso(post.created_at),
      images: image ? [image] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const slug = decodeSlug((await params).slug)
  const post = await getPublishedPost(slug)
  if (!post) notFound()

  const [comments, related] = await Promise.all([
    getApprovedComments(post.id),
    getRelatedPosts(post),
  ])

  const url = `${SITE_URL}/blog/${encodeURIComponent(slug)}`
  const image = absUrl(post.cover_image_url)
  const headline: string = post.title_fa || post.title_en

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline,
        description: post.meta_description || post.excerpt_fa || post.excerpt_en || undefined,
        image: image ? [image] : undefined,
        datePublished: toIso(post.created_at),
        dateModified: toIso(post.updated_at || post.created_at),
        inLanguage: 'fa-IR',
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: { '@type': 'Person', name: 'وحید گودینی', alternateName: 'Vahid Goudini', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'وحید گودینی', url: SITE_URL },
        ...(post.rating_count > 0
          ? {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: Number((post.rating_sum / post.rating_count).toFixed(1)),
                ratingCount: post.rating_count,
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'وبلاگ', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: headline, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <PostView
        slug={slug}
        initialPost={post}
        initialComments={comments}
        initialRelated={related}
      />
    </>
  )
}
