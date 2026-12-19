type Lead = { name: string; phone: string; email?: string; service?: string; message?: string }

// نشانی شامل توکن است؛ هرگز لاگ نشود
async function post(url: string, body: unknown): Promise<void> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) console.error('notify failed, status', res.status)
  } catch (e) {
    console.error('notify error', (e as Error).name)
  }
}

export async function notifyLead(lead: Lead): Promise<void> {
  const jobs: Promise<void>[] = []

  const token = process.env.BALE_BOT_TOKEN
  const chat = process.env.BALE_CHAT_ID
  if (token && chat) {
    const text = [
      '🔔 درخواست مشاوره جدید',
      `نام: ${lead.name}`,
      `تلفن: ${lead.phone}`,
      lead.email ? `ایمیل: ${lead.email}` : '',
      lead.service ? `خدمت: ${lead.service}` : '',
      lead.message ? `توضیحات: ${lead.message.slice(0, 600)}` : '',
    ].filter(Boolean).join('\n')
    const chat_id = /^-?\d+$/.test(chat) ? Number(chat) : chat
    jobs.push(post(`https://tapi.bale.ai/bot${token}/sendMessage`, { chat_id, text }))
  }

  const hook = process.env.CONSULTATION_WEBHOOK_URL
  if (hook) {
    jobs.push(post(hook, { type: 'consultation', ...lead, created_at: new Date().toISOString() }))
  }

  await Promise.all(jobs)
}
