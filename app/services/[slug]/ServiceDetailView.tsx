'use client'

// ServiceDetailView.tsx
// Client Component — صفحه‌ی جزئیات خدمت
// رنگ accent: red-600 (#ef4444) منطبق با کامپوننت Services صفحه‌ی اصلی

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, Phone } from 'lucide-react'
import type { Service } from '@/lib/services'
import { useLanguage } from '@/components/context/LanguageContext'

interface Props {
  service: Service
  tags: string[]
  related: Service[]
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function ServiceDetailView({ service, tags, related }: Props) {
  const { lang } = useLanguage()
  const isFa = lang === 'fa'

  const heroRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  const title = isFa ? service.title_fa : service.title_en
  const description = isFa ? service.description_fa : service.description_en

  return (
    <motion.main
      dir={isFa ? 'rtl' : 'ltr'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: easeOut }}
      className="relative z-10 w-full"
    >
      {/* Hero با image parallax */}
      <header ref={heroRef} className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {service.image_url ? (
          <motion.img
            src={service.image_url}
            alt={title}
            style={{ y: prefersReduced ? 0 : imageY, scale: prefersReduced ? 1 : imageScale }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#ef4444] to-vercel-black dark:to-zinc-900" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-6xl mx-auto w-full px-6 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOut, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-4 text-xs tracking-[2px] text-white/80 font-mono"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] shadow-[0_0_12px_rgba(239,68,68,0.8)]" />
              SERVICE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.3 }}
              className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-4 max-w-3xl"
            >
              {title}
            </motion.h1>

            {tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeOut, delay: 0.5 }}
                className="flex flex-wrap gap-2"
              >
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs border border-white/20"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </header>

      {/* بدنه‌ی صفحه */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <p className="text-lg md:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.2 }}
          className="mt-12 p-8 rounded-xl bg-neutral-50 dark:bg-zinc-900 border border-black/[0.06] dark:border-white/[0.06]"
        >
          <h2 className="text-2xl font-semibold text-vercel-black dark:text-vercel-white mb-3">
            {isFa ? 'آماده‌ای شروع کنیم؟' : 'Ready to start?'}
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            {isFa
              ? 'برای مشاوره‌ی رایگان و دریافت پیش‌فاکتور، با ما در تماس باش.'
              : 'Get in touch for a free consultation and quote.'}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/?service=${encodeURIComponent(service.slug)}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-vercel-black text-vercel-white dark:bg-vercel-white dark:text-vercel-black rounded-full text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Phone size={16} />
              {isFa ? 'درخواست مشاوره' : 'Request consultation'}
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-black/10 dark:border-white/10 text-vercel-black dark:text-vercel-white rounded-full text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 hover:border-black/20 dark:hover:border-white/20"
            >
              {isFa ? 'همه‌ی خدمات' : 'All services'}
              <ArrowLeft size={14} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* خدمات مرتبط */}
      {related.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="text-2xl font-semibold text-vercel-black dark:text-vercel-white mb-8"
          >
            {isFa ? 'خدمات مرتبط' : 'Related services'}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((rel, i) => {
              const relTitle = isFa ? rel.title_fa : rel.title_en
              const relDesc = isFa ? rel.description_fa : rel.description_en
              return (
                <motion.div
                  key={rel.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: easeOut, delay: i * 0.1 }}
                >
                  <Link
                    href={`/services/${rel.slug}`}
                    className="group block rounded-xl overflow-hidden bg-white dark:bg-zinc-950 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.12),0px_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.12),0px_8px_30px_rgba(0,0,0,0.4)] transition-shadow duration-500"
                  >
                    <div className="aspect-video overflow-hidden">
                      {rel.image_url ? (
                        <img
                          src={rel.image_url}
                          alt={relTitle}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#ef4444] to-vercel-black dark:to-zinc-900" />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-vercel-black dark:text-vercel-white mb-1 group-hover:text-[#ef4444] transition-colors">
                        {relTitle}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                        {relDesc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </section>
      )}
    </motion.main>
  )
}
