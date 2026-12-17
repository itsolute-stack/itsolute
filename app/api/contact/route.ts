import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { contactSchema } from '@/lib/validation/contact'

export const runtime = 'nodejs'

const RESEND_FROM = process.env.RESEND_FROM_EMAIL ?? 'ITSolute Systems <hello@itsolute.com>'
const RESEND_TO = process.env.RESEND_TO_EMAIL ?? 'hello@itsolute.com'

export async function POST(req: Request) {
  let json: unknown
  try {
    json = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Validation failed',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    )
  }

  // Honeypot — silently accept and drop.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const { name, business, phone, email, service, message, source, meta, location, subjectPrefix } =
    parsed.data

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY not configured')
    return NextResponse.json(
      { ok: false, error: 'Email delivery is not configured. Reach us via WhatsApp.' },
      { status: 500 },
    )
  }

  const resend = new Resend(apiKey)

  // Landing-page leads carry no business/email and do carry ad attribution.
  const isLanding = Boolean(source)
  const metaEntries = Object.entries(meta ?? {}).filter(([, v]) => v)

  // Location goes in the subject so Bengaluru leads are separable in an inbox
  // without opening them.
  const where = location ? ` · ${location}` : ''
  // A landing page can name its own subject — the shutter page sends
  // "Shutter automation lead — {district}" so those leads sort on their own.
  const subject = subjectPrefix
    ? `${subjectPrefix}: ${name}`
    : isLanding
      ? `New ${source} lead: ${name} · ${service}${where}`
      : `New enquiry: ${name} · ${business} · ${service}${where}`

  const text = [
    isLanding
      ? `New lead from a Google Ads landing page (${source}).`
      : `New enquiry from the ITSolute website.`,
    ``,
    `Name:      ${name}`,
    ...(business ? [`Business:  ${business}`] : []),
    `Phone:     +91 ${phone}`,
    ...(email ? [`Email:     ${email}`] : []),
    `Service:   ${service}`,
    ...(location ? [`Location:  ${location}`] : []),
    ``,
    `Message:`,
    message,
    ...(metaEntries.length
      ? [``, `— Ad attribution —`, ...metaEntries.map(([k, v]) => `${k.padEnd(10)} ${v}`)]
      : []),
  ].join('\n')

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; color: #0b1f3a;">
      <h2 style="color:#1e4ed8;">New enquiry from itsolute.com</h2>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">
        <tr><td style="padding:8px 0;font-weight:600;width:140px;">Name</td><td>${escapeHtml(name)}</td></tr>
        ${business ? `<tr><td style="padding:8px 0;font-weight:600;">Business</td><td>${escapeHtml(business)}</td></tr>` : ''}
        <tr><td style="padding:8px 0;font-weight:600;">Phone</td><td><a href="tel:+91${phone}">+91 ${phone}</a></td></tr>
        ${email ? `<tr><td style="padding:8px 0;font-weight:600;">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>` : ''}
        <tr><td style="padding:8px 0;font-weight:600;">Service</td><td>${escapeHtml(service)}</td></tr>
      </table>
      <h3 style="margin-top:24px;">Message</h3>
      <p style="white-space:pre-wrap;line-height:1.6;color:#475569;">${escapeHtml(message)}</p>
      ${
        metaEntries.length
          ? `<h3 style="margin-top:24px;">Ad attribution</h3>
      <table style="width:100%;border-collapse:collapse;font-size:13px;color:#475569;">
        ${metaEntries
          .map(
            ([k, v]) =>
              `<tr><td style="padding:4px 0;font-weight:600;width:140px;">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`,
          )
          .join('')}
      </table>`
          : ''
      }
    </div>
  `

  try {
    const result = await resend.emails.send({
      from: RESEND_FROM,
      to: RESEND_TO,
      ...(email ? { replyTo: email } : {}),
      subject,
      text,
      html,
    })

    if (result.error) {
      console.error('Resend error:', result.error)
      return NextResponse.json(
        { ok: false, error: 'Could not send email. Please WhatsApp us.' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact route exception:', err)
    return NextResponse.json(
      { ok: false, error: 'Something went wrong. Please WhatsApp us.' },
      { status: 500 },
    )
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
