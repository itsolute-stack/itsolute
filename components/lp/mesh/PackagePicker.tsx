'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { WhatsAppAction, scrollToForm } from '@/components/lp/LpActions'
import {
  recommendPackage,
  getMeshPackage,
  packagePriceLine,
  isPriced,
  MESH_NO_PRICE,
  EXTENDER_NOTE,
  ONE_ROOM_NAME,
  type PickerFloors,
  type PickerSize,
  type PickerWeakArea,
} from '@/lib/content/meshPricing'
import {
  FLOOR_OPTIONS,
  SIZE_OPTIONS,
  WEAK_AREA_OPTIONS,
  ISP_OPTIONS,
} from '@/lib/content/copy/lpMesh'
import { trackEvent } from '@/lib/gtag'
import { cn } from '@/lib/utils'

/**
 * Four taps to a package. The rule lives in recommendPackage
 * (lib/content/meshPricing.ts) so the picker, the extender checker and the
 * tests all agree.
 *
 * On completion it fires `package_picker_complete` once per distinct set of
 * answers, and hands floors + weak area to the quote form so the visitor
 * does not answer them twice.
 */

export const MESH_PREFILL_EVENT = 'lp:mesh-prefill'
export type MeshPrefill = { floors: PickerFloors; weakArea: PickerWeakArea }

type Isp = (typeof ISP_OPTIONS)[number]

function label<T extends string>(opts: { value: T; label: string }[], v: T) {
  return opts.find((o) => o.value === v)?.label ?? v
}

function Group<T extends string>({
  legend,
  options,
  value,
  onPick,
}: {
  legend: string
  options: { value: T; label: string }[]
  value?: T
  onPick: (v: T) => void
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-[color:var(--color-ink)]">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onPick(o.value)}
            className={cn(
              'min-h-11 rounded-md border px-4 text-sm font-medium transition-colors',
              value === o.value
                ? 'border-[color:var(--color-electric)] bg-[color:var(--color-electric)] text-white'
                : 'border-slate-300 bg-white text-[color:var(--color-ink)] hover:border-slate-400',
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function PackagePicker({ district }: { district: string }) {
  const [floors, setFloors] = useState<PickerFloors>()
  const [size, setSize] = useState<PickerSize>()
  const [weakArea, setWeakArea] = useState<PickerWeakArea>()
  const [isp, setIsp] = useState<Isp>()
  const lastFired = useRef('')

  const done = Boolean(floors && size && weakArea && isp)
  const result = done
    ? recommendPackage({ floors: floors!, size: size!, weakArea: weakArea! })
    : null
  const pkg = result ? getMeshPackage(result.key) : null
  // One weak room: both extender options, dual-band first. Otherwise one package.
  const options = result ? result.options.map(getMeshPackage) : []
  const isExtender = options.length > 1
  const title = isExtender ? ONE_ROOM_NAME : pkg?.name

  useEffect(() => {
    if (!floors || !size || !weakArea || !isp) return
    const rec = recommendPackage({ floors, size, weakArea })
    const sig = [floors, size, weakArea, isp].join('|')
    if (sig === lastFired.current) return
    lastFired.current = sig
    trackEvent('package_picker_complete', {
      floors,
      size,
      weak_area: weakArea,
      isp,
      recommended: rec.key,
    })
    window.dispatchEvent(
      new CustomEvent<MeshPrefill>(MESH_PREFILL_EVENT, {
        detail: { floors, weakArea },
      }),
    )
  }, [floors, size, weakArea, isp])

  const message =
    done && pkg
      ? [
          `Hi ITSolute, I used the package picker for my home in ${district}.`,
          `Floors: ${label(FLOOR_OPTIONS, floors!)}`,
          `Size: ${label(SIZE_OPTIONS, size!)}`,
          `Weak area: ${label(WEAK_AREA_OPTIONS, weakArea!)}`,
          `Internet: ${isp}`,
          isExtender
            ? `Suggested: ${ONE_ROOM_NAME} (${options.map((o) => o.name.toLowerCase()).join(' or ')})`
            : `Suggested: ${pkg.name}`,
          ...(result?.outdoorNote ? ['Plus an outdoor / sit-out unit'] : []),
          `I can send photos of the router and the weak rooms.`,
        ].join('\n')
      : ''

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-5 md:p-6 lg:col-span-7">
        <Group
          legend="How many floors?"
          options={FLOOR_OPTIONS}
          value={floors}
          onPick={setFloors}
        />
        <Group legend="Roughly how big?" options={SIZE_OPTIONS} value={size} onPick={setSize} />
        <Group
          legend="Where is the WiFi weak?"
          options={WEAK_AREA_OPTIONS}
          value={weakArea}
          onPick={setWeakArea}
        />
        <Group
          legend="Who is your internet with?"
          options={ISP_OPTIONS.map((v) => ({ value: v, label: v }))}
          value={isp}
          onPick={setIsp}
        />
      </div>

      <div aria-live="polite" className="lg:col-span-5">
        {pkg && result ? (
          <div className="flex h-full flex-col gap-4 rounded-lg border border-[color:var(--color-electric)] bg-white p-5 ring-1 ring-[color:var(--color-electric)] md:p-6">
            <p className="font-mono text-xs tracking-[0.15em] text-slate-500 uppercase">
              Our suggestion
            </p>
            <p className="text-2xl font-medium tracking-tight text-[color:var(--color-ink)]">
              {title}
            </p>
            {isExtender ? (
              <>
                <ul className="flex flex-col gap-2">
                  {options.map((o) => (
                    <li key={o.key} className="rounded-md border border-slate-200 p-3">
                      <p className="text-base font-medium text-[color:var(--color-ink)]">
                        {o.name}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-600">{o.bestFor}</p>
                      <p className="mt-1 text-sm font-medium text-[color:var(--color-ink)]">
                        {packagePriceLine(o)}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-slate-600">{EXTENDER_NOTE}</p>
              </>
            ) : (
              <>
                <p className="text-sm leading-relaxed text-slate-600">{pkg.bestFor}</p>
                <p className="text-base font-medium text-[color:var(--color-ink)]">
                  {isPriced(pkg) ? packagePriceLine(pkg) : MESH_NO_PRICE}
                </p>
              </>
            )}
            {result.backhaulNote ? (
              <p className="text-sm leading-relaxed text-slate-600">
                For a house this size, a cable between floors for wired backhaul, on selected
                models, makes the system more consistent where a route exists.
              </p>
            ) : null}
            {result.outdoorNote ? (
              <p className="text-sm leading-relaxed text-slate-600">
                Plus an outdoor / sit-out unit add-on, on selected models, quoted from your photos.
              </p>
            ) : null}
            {isp && isp !== 'Other' ? (
              <p className="text-sm leading-relaxed text-slate-600">
                It is set up behind your {isp} router, so you keep your connection.
              </p>
            ) : null}
            <p className="text-xs leading-relaxed text-slate-500">
              A suggestion from four answers. The written quote is based on your photos or floor
              plan.
            </p>
            <div className="mt-auto flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
              <WhatsAppAction
                message={message}
                label="Send this on WhatsApp"
                dataLocation="picker_whatsapp"
              />
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-slate-300 px-5 text-sm font-medium text-[color:var(--color-ink)] hover:border-slate-400"
              >
                Get a written quote
                <ArrowRight aria-hidden className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-48 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center">
            <p className="text-sm text-slate-500">Answer all four to see which package fits.</p>
          </div>
        )}
      </div>
    </div>
  )
}
