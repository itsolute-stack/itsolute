import type { ReactNode } from 'react'
import {
  EXTENDER_KEYS,
  EXTENDER_NOTE,
  ONE_ROOM_NAME,
  getMeshPackage,
  packagePriceLine,
} from '@/lib/content/meshPricing'

/**
 * The One-Room Fix: the two extender options as small cards, dual-band first,
 * with the note that they suit one room only. Deliberately smaller and
 * quieter than the mesh package cards: an extender is the exception, not the
 * offer. Prices come from lib/content/meshPricing.ts.
 */
export function ExtenderCards({ footer }: { footer?: ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 md:p-6">
      <p className="font-mono text-xs tracking-[0.15em] text-slate-500 uppercase">
        {ONE_ROOM_NAME}
      </p>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {EXTENDER_KEYS.map((key) => {
          const pkg = getMeshPackage(key)
          return (
            <div key={key} className="rounded-md border border-slate-200 p-4">
              <p className="text-base font-medium text-[color:var(--color-ink)]">{pkg.name}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{pkg.bestFor}</p>
              <p className="mt-2 text-sm font-medium text-[color:var(--color-ink)]">
                {packagePriceLine(pkg)}
              </p>
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{EXTENDER_NOTE}</p>
      {footer ? <div className="mt-3">{footer}</div> : null}
    </div>
  )
}
