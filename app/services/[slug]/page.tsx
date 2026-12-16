// app/services/[slug]/page.tsx
// Server Component — صفحه‌ی جزئیات یک خدمت
// Hero با image + title + description + tags + CTA + related services

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllServices, getServiceBySlug, getRelatedServices } from '@/lib/services'
import { ServiceDetailView } from './ServiceDetailView'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://vahidgoudini.ir'

export const revalidate = 3600
export const dynamicParams = false

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const services = await getAllServices()
    return services.map((s) => ({ slug: s.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { service, tags } = await getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'خدمت یافت نشد',
      robots: { index: false, follow: false },
    }
  }

  const title = `${service.title_fa} | خدمات وحید گoudینی`
  const description = service.description_fa.slice(0, 160)
  const url = `${SITE_URL}/services/${slug}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'fa-IR': url,
        'en-US': `${SITE_URL}/en/services/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'وحید گoudینی',
      type: 'article',
      locale: 'fa_IR',
      images: service.image_url ? [{ url: service.image_url, alt: service.title_fa }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: service.image_url ? [service.image_url] : [],
    },
    keywords: tags.join(', '),
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  }
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params
  const { service, tags } = await getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const related = await getRelatedServices(slug, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service!.title_fa,
    description: service!.description_fa,
    url: `${SITE_URL}/services/${slug}`,
    provider: {
      '@type': 'Person',
      name: 'وحید گoudینی',
      url: SITE_URL,
    },
    areaServed: 'IR',
    keywords: tags.join(', '),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetailView
        service={service!}
        tags={tags}
        related={related}
      />
    </>
  )
}
