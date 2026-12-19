import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  MESH_PACKAGES,
  MESH_NO_PRICE,
  GST_SUFFIX,
  MESH_INSTALL_FROM,
  inr,
  packagePriceLine,
  type MeshPackage,
} from '@/lib/content/meshPricing'
import { MESH_CONTACT, BRAND_DISCLAIMER } from '@/lib/content/copy/meshWifi'
import { cn } from '@/lib/utils'

/**
 * The mesh packages, read straight from lib/content/meshPricing.ts.
 *
 * Order is fixed: the highlighted 3-unit package first, then 2-unit, then
 * villa, with the One-Room Fix as a smaller card after them — an extender is
 * the exception, not the offer. Prices that are null render as "Price after
 * survey"; nothing here types a figure.
 */
const ORDER = ['mesh_3', 'mesh_2', 'mesh_villa'] as const

function byKey(key: string): MeshPackage {
  return MESH_PACKAGES.find((p) => p.key === key)!
}

function PackageCard({ pkg }: { pkg: MeshPackage }) {
  const priced = pkg.kitFrom !== null
  return (
    <div
      className={cn(
        'relative flex flex-col gap-5 rounded-lg border bg-white p-6 md:p-7',
        pkg.highlight
          ? 'border-[color:var(--color-electric)] ring-1 ring-[color:var(--color-electric)]'
          : 'border-slate-200',
      )}
    >
      {pkg.highlight ? (
        <span className="absolute -top-3 left-6 rounded-full bg-[color:var(--color-electric)] px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-white uppercase">
          Most homes
        </span>
      ) : null}
      <div>
        <h3 className="text-xl font-medium tracking-tight text-[color:var(--color-ink)]">
          {pkg.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{pkg.bestFor}</p>
      </div>
      <p
        className={cn(
          'text-base leading-snug text-[color:var(--color-ink)]',
          priced ? 'font-medium' : 'text-slate-700',
        )}
      >
        {priced ? packagePriceLine(pkg) : MESH_NO_PRICE}
      </p>
      {pkg.wifiNote ? (
        <p className="font-mono text-xs tracking-wider text-slate-500 uppercase">{pkg.wifiNote}</p>
      ) : null}
      <ul className="flex flex-col gap-2.5">
        {pkg.includes.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
          >
            <Check
              aria-hidden
              className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--color-electric)]"
              strokeWidth={2.5}
            />
            {item}
          </li>
        ))}
      </ul>
      <Button asChild variant={pkg.highlight ? 'primary' : 'secondary'} className="mt-auto">
        <Link href={MESH_CONTACT}>Ask about this package</Link>
      </Button>
    </div>
  )
}

export function MeshPackages() {
  const oneRoom = byKey('extender_single')
  return (
    <div id="packages" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-6 pt-3 md:grid-cols-3">
        {ORDER.map((k) => (
          <PackageCard key={k} pkg={byKey(k)} />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div>
          <p className="text-base font-medium text-[color:var(--color-ink)]">
            {oneRoom.name}{' '}
            <span className="font-normal text-slate-600">— {oneRoom.bestFor.toLowerCase()}</span>
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {oneRoom.kitFrom === null ? MESH_NO_PRICE : packagePriceLine(oneRoom)}
          </p>
        </div>
        <Link
          href="/mesh-wifi/wifi-extender"
          className="text-sm font-medium text-[color:var(--color-electric)] hover:underline"
        >
          Extender or mesh? Check in three questions →
        </Link>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-500">
        Installation &amp; configuration from {inr(MESH_INSTALL_FROM)} {GST_SUFFIX}. Extra units,
        cable runs for wired backhaul and outdoor units are priced once we know the house. WiFi 6
        and WiFi 7, guest networks, parental controls and app remote management are on selected
        models.
      </p>
      <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-400">{BRAND_DISCLAIMER}</p>
    </div>
  )
}
