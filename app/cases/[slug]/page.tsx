import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllPublishedCaseSlugs, getPublishedCase, getSimilarCases } from '@/lib/cases'
import { CaseView } from './CaseView'

const SITE_URL = 'https://vahidgoudini.ir'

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

function stripHtml(h?: string | null): string {
  return (h || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

function describe(p: Record<string, any>): string | undefined {
  const d = p.description_fa || p.excerpt_fa || p.description_en || stripHtml(p.content_fa) || stripHtml(p.content_en)
  return d ? String(d).slice(0, 160) : undefined
}

export async function generateStaticParams() {
  try {
    const slugs = await getAllPublishedCaseSlugs()
    return slugs.map((slug) => ({ slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = decodeSlug((await params).slug)
  const project = await getPublishedCase(slug).catch(() => null)

  if (!project) {
    return { title: 'پروژه یافت نشد', robots: { index: false, follow: false } }
  }

  const name: string = project.title_fa || project.title_en
  const title = `${name} | نمونه‌کار وحید گودینی`
  const description = describe(project)
  const url = `${SITE_URL}/cases/${encodeURIComponent(slug)}`
  const image = absUrl(project.image_url)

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

export default async function CasePage({ params }: PageProps) {
  const slug = decodeSlug((await params).slug)
  const project = await getPublishedCase(slug)
  if (!project) notFound()

  const similar = await getSimilarCases(project.id)

  const url = `${SITE_URL}/cases/${encodeURIComponent(slug)}`
  const name: string = project.title_fa || project.title_en
  const image = absUrl(project.image_url)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name,
        description: describe(project),
        image: image ? [image] : undefined,
        url,
        inLanguage: 'fa-IR',
        creator: { '@type': 'Person', name: 'وحید گودینی', alternateName: 'Vahid Goudini', url: SITE_URL },
        ...(project.year ? { dateCreated: String(project.year) } : {}),
        ...(project.industry ? { genre: project.industry } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'نمونه‌کارها', item: `${SITE_URL}/#cases` },
          { '@type': 'ListItem', position: 3, name, item: url },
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
      <CaseView project={project} similar={similar} />
    </>
  )
}
