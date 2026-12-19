'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Check, MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/whatsapp'
import { fireLeadOnce, fireWhatsAppOnce, readAttribution } from '@/components/lp/lpTracking'
import { trackEvent } from '@/lib/gtag'
import { trackLead } from '@/lib/fbq'
import { cn } from '@/lib/utils'
import type { PickerFloors, PickerWeakArea } from '@/lib/content/meshPricing'
import {
  FLOOR_OPTIONS,
  WEAK_AREA_OPTIONS,
  ISP_OPTIONS,
  FORM_DISTRICT_OPTIONS,
  LP_MESH,
} from '@/lib/content/copy/lpMesh'
import { MESH_PREFILL_EVENT, type MeshPrefill } from '@/components/lp/mesh/PackagePicker'

/**
 * Three-step quote form for /lp/mesh-wifi.
 *
 *   1. floors + weak area (prefilled from the package picker)
 *   2. district + locality + ISP
 *   3. name + WhatsApp number
 *
 * Every field and the wrapper carry data-clarity-mask, so nothing typed or
 * picked here appears in session recordings. Conversions go through the same
 * module-level guards as the other landing pages: one lead per page session.
 */

const PHONE_RE = /^[6-9]\d{9}$/
const FORM_NAME = LP_MESH.formName

const choice = (selected: boolean) =>
  cn(
    'min-h-12 rounded-md border px-3 py-3 text-sm font-medium transition-colors',
    selected
      ? 'border-[color:var(--color-electric)] bg-[color:var(--color-electric)] text-white'
      : 'border-slate-300 text-[color:var(--color-ink)] hover:border-slate-400',
  )

const labelOf = <T extends string>(opts: { value: T; label: string }[], v?: T) =>
  v ? (opts.find((o) => o.value === v)?.label ?? v) : 'Not specified'

export function MeshQuoteForm({
  districtName,
  whatsappMessage,
}: {
  /** From ?d=, or "Kerala" when absent — preselects step 2 when it matches. */
  districtName: string
  whatsappMessage: string
}) {
  const startedRef = useRef(false)
  const metaLeadFired = useRef(false)
  const fallbackSubmitted = useRef(false)
  function markStarted() {
    if (startedRef.current) return
    startedRef.current = true
    trackEvent('form_start', { form_name: FORM_NAME })
  }

  const [step, setStep] = useState(1)
  const [floors, setFloors] = useState<PickerFloors>()
  const [weakArea, setWeakArea] = useState<PickerWeakArea>()
  const [district, setDistrict] = useState<string>(() =>
    (FORM_DISTRICT_OPTIONS as readonly string[]).includes(districtName) ? districtName : '',
  )
  const [locality, setLocality] = useState('')
  const [isp, setIsp] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [fallbackWa, setFallbackWa] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  // The picker hands over floors + weak area. Not a form_start: the visitor
  // has not touched the form yet.
  useEffect(() => {
    function onPrefill(e: Event) {
      const d = (e as CustomEvent<MeshPrefill>).detail
      if (!d) return
      setFloors(d.floors)
      setWeakArea(d.weakArea)
    }
    window.addEventListener(MESH_PREFILL_EVENT, onPrefill)
    return () => window.removeEventListener(MESH_PREFILL_EVENT, onPrefill)
  }, [])

  useEffect(() => {
    if (step === 3) nameRef.current?.focus()
  }, [step])

  function validate() {
    const next: { name?: string; phone?: string } = {}
    if (name.trim().length < 2) next.name = 'Please enter your name'
    if (!PHONE_RE.test(phone)) next.phone = 'Enter a valid 10-digit mobile number'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function detailLines() {
    return [
      `Floors: ${labelOf(FLOOR_OPTIONS, floors)}`,
      `Weak area: ${labelOf(WEAK_AREA_OPTIONS, weakArea)}`,
      `District: ${district || 'Not specified'}`,
      `Locality: ${locality.trim() || 'Not specified'}`,
      `Internet: ${isp || 'Not specified'}`,
    ]
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')

    const payload = {
      name: name.trim(),
      phone,
      service: LP_MESH.leadService,
      message: ['New quote request from the mesh WiFi landing page.', '', ...detailLines()].join(
        '\n',
      ),
      source: LP_MESH.source,
      meta: {
        ...readAttribution(),
        floors: floors ?? '',
        weakArea: weakArea ?? '',
        district,
        locality: locality.trim().slice(0, 60),
        isp,
      },
      subjectPrefix: `${LP_MESH.subjectPrefix} — ${district || 'Kerala'}`,
    }

    const fallback = whatsappLink(
      [
        `Hi ITSolute, I'd like a mesh WiFi quote.`,
        ``,
        `Name: ${name.trim()}`,
        `Phone: +91 ${phone}`,
        ...detailLines(),
      ].join('\n'),
    )

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('submit failed')
      fireLeadOnce()
      trackEvent('form_submit', { form_name: FORM_NAME, method: 'email' })
      if (!metaLeadFired.current) {
        metaLeadFired.current = true
        trackLead(`form-${LP_MESH.source}`)
      }
      setStatus('done')
    } catch {
      setFallbackWa(fallback)
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div
        id="quote"
        data-quote-form
        data-clarity-mask="true"
        className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-6 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--color-electric)]/10">
          <Check aria-hidden className="h-6 w-6 text-[color:var(--color-electric)]" />
        </div>
        <p className="mt-4 text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
          Thanks, {name.trim()}.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          We&rsquo;ll WhatsApp you within 24 hours. Photos of the router, the stairs and the weak
          rooms help us recommend the right package and send a written quote.
        </p>
        <a
          href={whatsappLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={fireWhatsAppOnce}
          data-location="form_success_whatsapp"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-medium text-[color:var(--color-ink)]"
        >
          <MessageCircle aria-hidden className="h-4 w-4" />
          Send the photos on WhatsApp now
        </a>
      </div>
    )
  }

  return (
    <form
      id="quote"
      data-quote-form
      data-clarity-mask="true"
      onSubmit={onSubmit}
      className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-5 md:p-6"
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs tracking-[0.15em] text-slate-500 uppercase">
          Step {step} of 3
        </p>
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex min-h-11 items-center gap-1 text-sm text-slate-600 hover:text-[color:var(--color-ink)]"
          >
            <ArrowLeft aria-hidden className="h-4 w-4" />
            Back
          </button>
        ) : null}
      </div>
      <div aria-hidden className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[color:var(--color-electric)] transition-all"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {step === 1 ? (
        <div className="mt-5 flex flex-col gap-6">
          <fieldset data-clarity-mask="true">
            <legend className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
              How many floors?
            </legend>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {FLOOR_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  data-clarity-mask="true"
                  aria-pressed={floors === o.value}
                  onClick={() => {
                    markStarted()
                    setFloors(o.value)
                  }}
                  className={choice(floors === o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset data-clarity-mask="true">
            <legend className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
              Where is the WiFi weak?
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {WEAK_AREA_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  data-clarity-mask="true"
                  aria-pressed={weakArea === o.value}
                  onClick={() => {
                    markStarted()
                    setWeakArea(o.value)
                  }}
                  className={choice(weakArea === o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            disabled={!floors || !weakArea}
            onClick={() => {
              markStarted()
              setStep(2)
            }}
            className="min-h-12 w-full rounded-md bg-[color:var(--color-electric)] px-5 text-sm font-medium text-white disabled:opacity-50"
          >
            Continue
          </button>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-5 flex flex-col gap-6">
          <fieldset data-clarity-mask="true">
            <legend className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
              Which district?
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {FORM_DISTRICT_OPTIONS.map((o) => (
                <button
                  key={o}
                  type="button"
                  data-clarity-mask="true"
                  aria-pressed={district === o}
                  onClick={() => {
                    markStarted()
                    setDistrict(o)
                  }}
                  className={choice(district === o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="lp-mesh-locality" className="block text-sm text-slate-600">
              Town or locality <span className="text-slate-400">(optional)</span>
            </label>
            <input
              id="lp-mesh-locality"
              data-clarity-mask="true"
              value={locality}
              maxLength={60}
              onChange={(e) => {
                markStarted()
                setLocality(e.target.value)
              }}
              autoComplete="address-level2"
              className="mt-1 min-h-12 w-full rounded-md border border-slate-300 px-3 text-base text-[color:var(--color-ink)] outline-none focus:border-[color:var(--color-electric)]"
            />
          </div>
          <fieldset data-clarity-mask="true">
            <legend className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
              Who is your internet with?
            </legend>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {ISP_OPTIONS.map((o) => (
                <button
                  key={o}
                  type="button"
                  data-clarity-mask="true"
                  aria-pressed={isp === o}
                  onClick={() => {
                    markStarted()
                    setIsp(o)
                  }}
                  className={choice(isp === o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            disabled={!district || !isp}
            onClick={() => setStep(3)}
            className="min-h-12 w-full rounded-md bg-[color:var(--color-electric)] px-5 text-sm font-medium text-white disabled:opacity-50"
          >
            Continue
          </button>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-5">
          <p className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
            Where should we send the quote?
          </p>

          <label htmlFor="lp-mesh-name" className="mt-4 block text-sm text-slate-600">
            Your name
          </label>
          <input
            id="lp-mesh-name"
            ref={nameRef}
            data-clarity-mask="true"
            value={name}
            onChange={(e) => {
              markStarted()
              setName(e.target.value)
            }}
            autoComplete="name"
            className="mt-1 min-h-12 w-full rounded-md border border-slate-300 px-3 text-base text-[color:var(--color-ink)] outline-none focus:border-[color:var(--color-electric)]"
          />
          {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name}</p> : null}

          <label htmlFor="lp-mesh-phone" className="mt-4 block text-sm text-slate-600">
            WhatsApp number
          </label>
          <div className="mt-1 flex items-stretch overflow-hidden rounded-md border border-slate-300 focus-within:border-[color:var(--color-electric)]">
            <span className="flex items-center bg-slate-50 px-3 text-base text-slate-600">+91</span>
            <input
              id="lp-mesh-phone"
              data-clarity-mask="true"
              value={phone}
              onChange={(e) => {
                markStarted()
                setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
              }}
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              className="min-h-12 w-full px-3 text-base text-[color:var(--color-ink)] outline-none"
            />
          </div>
          {errors.phone ? <p className="mt-1 text-sm text-red-600">{errors.phone}</p> : null}

          <button
            type="submit"
            data-clarity-mask="true"
            disabled={status === 'sending'}
            className="mt-5 min-h-12 w-full rounded-md bg-[color:var(--color-electric)] px-5 text-sm font-medium text-white disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Get my written quote'}
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">
            We reply within 24 hours. No obligation.
          </p>

          {status === 'error' && fallbackWa ? (
            <div className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-3">
              <p className="text-sm text-amber-900">
                That didn&rsquo;t go through. Send it on WhatsApp instead — we&rsquo;ve filled in
                your details.
              </p>
              <a
                href={fallbackWa}
                target="_blank"
                rel="noopener noreferrer"
                data-location="form_fallback_whatsapp"
                onClick={() => {
                  fireLeadOnce()
                  fireWhatsAppOnce()
                  // One form_submit per lead, however many times the fallback is tapped.
                  if (fallbackSubmitted.current) return
                  fallbackSubmitted.current = true
                  trackEvent('form_submit', { form_name: FORM_NAME, method: 'whatsapp_fallback' })
                }}
                className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-medium text-[color:var(--color-ink)]"
              >
                <MessageCircle aria-hidden className="h-4 w-4" />
                Send on WhatsApp
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  )
}
