// محدودیت ساده در حافظه (پروسس PM2 تک‌نمونه است، پس کافی است)
type Bucket = { count: number; resetAt: number }
const buckets = new Map<string, Bucket>()

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k)
  }
  const b = buckets.get(key)
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  b.count += 1
  return b.count <= limit
}

export function clientIp(req: Request): string {
  const h = req.headers
  // هدر Cloudflare فقط وقتی قابل‌اعتماد است که سایت واقعاً پشت آن باشد (TRUST_CF_HEADER=1)
  if (process.env.TRUST_CF_HEADER === '1') {
    const cf = h.get('cf-connecting-ip')
    if (cf) return cf.trim()
  }
  // آخرین مقدار X-Forwarded-For را وب‌سرور خودمان اضافه می‌کند و قابل جعل نیست
  const xff = h.get('x-forwarded-for')
  if (xff) return xff.split(',').pop()!.trim()
  const real = h.get('x-real-ip')
  if (real) return real.trim()
  return 'unknown'
}