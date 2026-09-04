ARCHITECTURE & SYSTEM INSTRUCTIONS
Project Vahid Goudini Personal Brand WebsiteStack Next.js 16 (App Router, Static Export), Tailwind CSS v4, Supabase, Framer Motion.

1. CORE ARCHITECTURE
Deployment Static Export (output 'export' in next.config.ts). Hosted on Cloudflare Pages.
Data Fetching 100% Client-Side. Use useEffect and createClient from libsupabaseclient.ts. DO NOT use Server Actions, nextheaders, or Server Components for data fetching.
Auth Client-Side Auth using @supabasessr. Admin panel is protected by checking supabase.auth.getSession() in useEffect.
2. DESIGN SYSTEM (Vercel Style)
UI Philosophy Minimal, premium, AppleVercel aesthetic.
Shadow-as-Border Never use standard CSS borders (border-black). Use layered box-shadows instead shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08)] (Light) and darkshadow-[0px_0px_0px_1px_rgba(255,255,255,0.08)] (Dark).
Colors
Background bg-white darkbg-[#0a0a0a]
Text text-vercel-black darktext-vercel-white
Accent RED (vercel-develop #ef4444). Use text-vercel-develop darktext-red-400 for highlights and icons.
Fonts Vazirmatn (Loaded via nextfontgoogle in layout.tsx).
i18n Bilingual (FAEN). Use LanguageContext (useLanguage) for translations. Text direction (dir=rtl) is managed dynamically.
3. DIRECTORY STRUCTURE
app Next.js App Router pages.
appadmin Admin dashboard (protected).
appblog Public blog pages.
appcasesproject Dynamic case study pages (uses useSearchParams wrapped in Suspense).
components
ui Reusable UI components (Button, RetroGrid, SideRays, BorderGlow, PortraitCursor).
sections Page sections (Services, CaseStudies, About, CTA, Footer).
admin Admin managers (ServicesManager, CasesManager, BlogManager, ConsultationsManager).
context LanguageContext, ThemeContext.
magicui Marquee component.
libsupabase Supabase client utilities (client.ts for browser, server.ts for static generation).
4. DATABASE SCHEMA (Supabase)
services title_fa, title_en, description_fa, description_en, image_url, tags[], is_published
cases title_fa, title_en, slug, category_fa, category_en, description_fa, description_en, image_url, tags[], client_name, year, industry, content_fa, content_en, is_published
blog_posts title_fa, title_en, slug, excerpt_fa, excerpt_en, content_fa, content_en, cover_image_url, tags[], meta_title, meta_description, is_published
consultations name, phone, email, service, message, status
Storage media bucket (Public). Uploads generate unique English filenames (${Date.now()}.${ext}).
5. AI INSTRUCTIONS & RULES
Always use use client at the top of interactive components.
Always use cn from libutils for conditional Tailwind classes.
When creating forms, use Supabase client for InsertUpdateDelete.
When adding a new database table, update this ARCHITECTURE.md file.
When adding new features or changing core logic, update the relevant section in this file.