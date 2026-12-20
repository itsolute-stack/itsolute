'use client'

import { useState } from 'react'
import Link from 'next/link'
import { whatsappLink } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'
import { EXTENDER_KEYS, getMeshPackage, packagePriceLine } from '@/lib/content/meshPricing'

/**
 * Extender or mesh, in three yes/no questions.
 *
 * Same rule as recommendPackage in lib/content/meshPricing.ts: an extender
 * (the One-Room Fix) only when exactly one room is weak, it is on the
 * router's floor, and the house is one floor of up to about 1,500 sq ft.
 * Any "no" means mesh.
 */
const QUESTIONS = [
  { key: 'oneRoom', text: 'Is only one room weak?' },
  { key: 'sameFloor', text: 'Is that room on the same floor as the router?' },
  { key: 'small', text: 'Is the house a single floor, up to about 1,500 sq ft?' },
] as const

type Key = (typeof QUESTIONS)[number]['key']

export function ExtenderChecker() {
  const [answers, setAnswers] = useState<Partial<Record<Key, boolean>>>({})
  const done = QUESTIONS.every((q) => answers[q.key] !== undefined)
  const extender = done && QUESTIONS.every((q) => answers[q.key] === true)

  const summary = QUESTIONS.map((q) => `${q.text} ${answers[q.key] ? 'Yes' : 'No'}`).join('\n')
  const message = `Hi ITSolute, I used the extender-or-mesh check.\n${summary}\nSuggested: ${
    extender ? 'One-Room Fix (extender)' : 'Mesh WiFi'
  }`

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 md:p-8">
      <ol className="flex flex-col gap-6">
        {QUESTIONS.map((q, i) => (
          <li key={q.key}>
            <fieldset>
              <legend className="text-base font-medium text-[color:var(--color-ink)]">
                {i + 1}. {q.text}
              </legend>
              <div className="mt-3 flex gap-3">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    aria-pressed={answers[q.key] === v}
                    onClick={() => setAnswers((a) => ({ ...a, [q.key]: v }))}
                    className={cn(
                      'min-w-20 rounded-md border px-5 py-2.5 text-sm font-medium transition-colors',
                      answers[q.key] === v
                        ? 'border-[color:var(--color-electric)] bg-[color:var(--color-electric)] text-white'
                        : 'border-slate-300 bg-white text-[color:var(--color-ink)] hover:border-[color:var(--color-electric)]',
                    )}
                  >
                    {v ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="mt-8">
        {done ? (
          <div className="rounded-md bg-[color:var(--color-surface-cream)] p-5">
            <p className="text-lg font-medium text-[color:var(--color-ink)]">
              {extender ? 'An extender should be enough.' : 'You need mesh.'}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {extender
                ? 'One weak room on the router\u2019s floor, in a small single-floor house, is what the One-Room Fix is for \u2014 placed halfway between the router and the room.'
                : 'With more than one weak room, another floor, or a bigger house, an extender usually moves the problem rather than fixing it. Mesh covers the house under one network name.'}
            </p>
            {extender ? (
              <ul className="mt-3 flex flex-col gap-1 text-sm text-slate-700">
                {EXTENDER_KEYS.map((key) => {
                  const pkg = getMeshPackage(key)
                  return (
                    <li key={key}>
                      <span className="font-medium text-[color:var(--color-ink)]">{pkg.name}:</span>{' '}
                      {packagePriceLine(pkg)}
                    </li>
                  )
                })}
              </ul>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-4">
              <Link
                href="#packages"
                className="text-sm font-medium text-[color:var(--color-electric)] hover:underline"
              >
                See the packages →
              </Link>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                data-location="extender_checker"
                className="text-sm font-medium text-[color:var(--color-electric)] hover:underline"
              >
                Send this to us on WhatsApp →
              </a>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500">Answer all three to see which you need.</p>
        )}
      </div>
    </div>
  )
}
