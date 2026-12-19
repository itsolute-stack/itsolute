import { existsSync } from 'node:fs'
import path from 'node:path'
import { getImageProps } from 'next/image'
import Link from 'next/link'
import { Check, FileText, Router, ShieldCheck, MapPin, Wifi } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { Container } from '@/components/layout/Container'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  WhatsAppAction,
  CallAction,
  FormScrollButton,
  StickyActionBar,
  LpAttribution,
} from '@/components/lp/LpActions'
import { GoogleRatingBadge, ReviewsSection } from '@/components/lp/Reviews'
import { PricingView } from '@/components/lp/PricingView'
import { PackagePicker } from '@/components/lp/mesh/PackagePicker'
import { CoverageToggle } from '@/components/lp/mesh/CoverageToggle'
import { MeshQuoteForm } from '@/components/lp/mesh/MeshQuoteForm'
import { withDistrict } from '@/lib/content/copy/landing'
import {
  LP_MESH,
  LP_MESH_HERO,
  LP_MESH_TRUST,
  LP_MESH_STEPS,
  LP_MESH_FAQS,
  LP_MESH_PACKAGES_NOTE,
  type LpMeshIntent,
} from '@/lib/content/copy/lpMesh'
import { BRAND_DISCLAIMER, ISP_GUIDE, meshHub } from '@/lib/content/copy/meshWifi'
import {
  MESH_PACKAGES,
  MESH_NO_PRICE,
  packagePriceLine,
  type MeshPackage,
} from '@/lib/content/meshPricing'
import type { PlaceReviews } from '@/lib/reviews/googlePlaces'
import { SITE, GMAPS_URL } from '@/lib/content/site'
import { cn } from '@/lib/utils'

/**
 * /lp/mesh-wifi — Google Ads landing page for mesh WiFi.
 *
 * Server component. The client pieces are the picker, the coverage toggle,
 * the quote form and the tracked buttons; everything else is plain HTML.
 * No site navigation: the only exits are WhatsApp, the phone, Google Maps and
 * the Privacy/Terms links Google Ads requires.
 */

const TRUST_ICONS = [FileText, Router, ShieldCheck, MapPin, Check]

const h2 = 'text-2xl font-medium tracking-tight text-[color:var(--color-ink)] md:text-3xl'

/** Art-directed hero: 16:9 on desktop, 4:5 on phones, one download each. */
function HeroImage() {
  const { desktop, mobile, alt } = LP_MESH.heroImage
  const onDisk = (src: string) => existsSync(path.join(process.cwd(), 'public', src))
  if (!onDisk(desktop) || !onDisk(mobile)) {
    // Photos not supplied yet: a styled block of the same shape, so nothing
    // shifts when they land.
    return (
      <div
        role="img"
        aria-label={alt}
        className="aspect-[4/5] w-full rounded-lg border border-white/10 bg-gradient-to-br from-slate-700 to-slate-900 md:aspect-[16/9]"
      />
    )
  }
  const common = { alt, sizes: '(min-width: 1024px) 40vw, 100vw' }
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, src: desktop, width: 1600, height: 900 })
  const {
    props: { srcSet: mobileSet, ...rest },
  } = getImageProps({ ...common, src: mobile, width: 960, height: 1200 })
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSet} />
      <source srcSet={mobileSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img
        {...rest}
        fetchPriority="high"
        loading="eager"
        className="aspect-[4/5] w-full rounded-lg border border-white/10 object-cover md:aspect-[16/9]"
      />
    </picture>
  )
}

function LpPackageCard({ pkg, waMessage }: { pkg: MeshPackage; waMessage: string }) {
  return (
    <div
      className={cn(
        'relative flex flex-col gap-4 rounded-lg border bg-white p-5 md:p-6',
        pkg.highlight
          ? 'border-[color:var(--color-electric)] ring-1 ring-[color:var(--color-electric)]'
          : 'border-slate-200',
      )}
    >
      {pkg.highlight ? (
        <span className="absolute -top-3 left-5 rounded-full bg-[color:var(--color-electric)] px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-white uppercase">
          Most homes
        </span>
      ) : null}
      <div>
        <h3 className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
          {pkg.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{pkg.bestFor}</p>
      </div>
      <p className="text-base leading-snug font-medium text-[color:var(--color-ink)]">
        {pkg.kitFrom === null ? MESH_NO_PRICE : packagePriceLine(pkg)}
      </p>
      {pkg.wifiNote ? (
        <p className="font-mono text-xs tracking-wider text-slate-500 uppercase">{pkg.wifiNote}</p>
      ) : null}
      <ul className="flex flex-col gap-2">
        {pkg.includes.map((i) => (
          <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
            <Check
              aria-hidden
              className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--color-electric)]"
              strokeWidth={2.5}
            />
            {i}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-2">
        <FormScrollButton
          label="Get a written quote"
          className={
            pkg.highlight
              ? 'bg-[color:var(--color-electric)] text-white'
              : 'border border-slate-300 text-[color:var(--color-ink)] hover:border-slate-400'
          }
        />
        <WhatsAppAction
          message={`${waMessage}\nI am interested in the ${pkg.name} package.`}
          label="Ask on WhatsApp"
          dataLocation="pricing_whatsapp"
        />
      </div>
    </div>
  )
}

export function MeshLandingPage({
  district,
  intent,
  place,
}: {
  district: string
  intent: LpMeshIntent
  /** Live Google data, or null — then the badge and reviews render nothing. */
  place: PlaceReviews | null
}) {
  const d = (s: string) => withDistrict(s, district)
  const hero = LP_MESH_HERO[intent]
  const waMessage = d(LP_MESH.whatsappMessage)
  const byKey = (k: string) => MESH_PACKAGES.find((p) => p.key === k)!
  const oneRoom = byKey('extender_single')

  return (
    <>
      <LpAttribution />

      {/* Top bar: the logo is not a link */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <Container className="flex h-14 items-center justify-between gap-3">
          <Logo theme="light" size="sm" linked={false} />
          <div className="flex items-center gap-2">
            <CallAction
              label="Call"
              dataLocation="topbar_call"
              className="border border-slate-300 text-[color:var(--color-ink)]"
            />
            <WhatsAppAction message={waMessage} label="WhatsApp" dataLocation="topbar_whatsapp" />
          </div>
        </Container>
      </header>

      <main id="main">
        {/* 1. Hero */}
        <section className="bg-[color:var(--color-ink)] py-8 md:py-14">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs tracking-[0.15em] text-[color:var(--color-accent)] uppercase">
                  {d(LP_MESH.eyebrow)}
                </p>
                <h1 className="mt-3 text-3xl leading-tight font-medium tracking-tight text-white md:text-5xl">
                  {d(hero.h1)}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-300 md:text-lg">
                  {hero.sub}
                </p>

                <div className="mt-6 inline-flex flex-col rounded-lg border border-white/15 bg-white/[0.04] px-5 py-4">
                  <span className="text-lg leading-snug font-semibold tracking-tight text-white md:text-xl">
                    {LP_MESH.priceChip}
                  </span>
                  <span className="mt-1 text-xs text-slate-400">{LP_MESH.priceChipNote}</span>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <FormScrollButton
                    label="Get a written quote"
                    dataLocation="hero_quote"
                    className="bg-[color:var(--color-electric)] text-white"
                  />
                  <WhatsAppAction
                    message={waMessage}
                    label="Send photos on WhatsApp"
                    dataLocation="hero_whatsapp"
                  />
                  <CallAction
                    label={`Call ${SITE.contact.phoneDisplay}`}
                    dataLocation="hero_call"
                    className="border border-white/20 text-white"
                  />
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                  {LP_MESH.ctaNote}
                </p>

                {/* 2. Trust strip */}
                <ul className="mt-7 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {LP_MESH_TRUST.map((t, i) => {
                    const Icon = TRUST_ICONS[i] ?? Check
                    return (
                      <li key={t} className="flex items-center gap-2 text-sm text-slate-300">
                        <Icon
                          aria-hidden
                          className="h-4 w-4 shrink-0 text-[color:var(--color-accent)]"
                        />
                        {t}
                      </li>
                    )
                  })}
                </ul>

                <GoogleRatingBadge place={place} />
              </div>

              <div className="lg:col-span-5">
                <HeroImage />
              </div>
            </div>
          </Container>
        </section>

        {/* 3. Package picker */}
        <section className="bg-slate-50 py-12 md:py-16">
          <Container>
            <h2 className={h2}>Which package fits your home?</h2>
            <p className="mt-2 text-base text-slate-600">Four taps. No details needed.</p>
            <div className="mt-8">
              <PackagePicker district={district} />
            </div>
          </Container>
        </section>

        {/* 4. Coverage */}
        <section className="py-12 md:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className={h2}>Why upstairs loses the WiFi.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Reinforced concrete slabs and walls weaken WiFi strongly, more so at 5 GHz. One
                  router by the front door reaches the rooms near it. Mesh puts a unit where the
                  signal runs out, so every floor gets its own.
                </p>
              </div>
              <div className="lg:col-span-7">
                <CoverageToggle />
              </div>
            </div>
          </Container>
        </section>

        {/* 5. Packages */}
        <PricingView page="mesh">
          <section id="packages" className="scroll-mt-16 bg-slate-50 py-12 md:py-16">
            <Container>
              <h2 className={h2}>Packages</h2>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {['mesh_3', 'mesh_2', 'mesh_villa'].map((k) => (
                  <LpPackageCard key={k} pkg={byKey(k)} waMessage={waMessage} />
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-5">
                <p className="text-base font-medium text-[color:var(--color-ink)]">
                  {oneRoom.name}
                  <span className="font-normal text-slate-600">
                    {' '}
                    — {oneRoom.bestFor.toLowerCase()}
                  </span>
                </p>
                <p className="text-sm text-slate-600">
                  {oneRoom.kitFrom === null ? MESH_NO_PRICE : packagePriceLine(oneRoom)}. Only for
                  one weak room in a single-floor home up to about 1,500 sq ft.
                </p>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-500">
                {LP_MESH_PACKAGES_NOTE}
              </p>
              <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-400">
                {BRAND_DISCLAIMER}
              </p>
            </Container>
          </section>
        </PricingView>

        {/* 6. Extender vs mesh */}
        <section id="compare" className="scroll-mt-16 py-12 md:py-16">
          <Container>
            <h2 className={h2}>Extender or mesh?</h2>
            <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-slate-50 font-mono text-xs tracking-wider text-slate-500 uppercase">
                  <tr>
                    <th scope="col" className="px-4 py-3">
                      <span className="sr-only">Compared on</span>
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Extender
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Mesh
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {meshHub.extenderVsMesh.rows.map((r) => (
                    <tr key={r.label} className="border-t border-slate-200">
                      <th
                        scope="row"
                        className="px-4 py-3 font-medium text-[color:var(--color-ink)]"
                      >
                        {r.label}
                      </th>
                      <td className="px-4 py-3 leading-relaxed text-slate-700">{r.extender}</td>
                      <td className="px-4 py-3 leading-relaxed text-slate-700">{r.mesh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6">
              <WhatsAppAction
                message={`${waMessage}\nI am not sure whether I need an extender or mesh.`}
                label="Not sure? Ask on WhatsApp"
                dataLocation="comparison_whatsapp"
              />
            </div>
          </Container>
        </section>

        {/* 7. ISPs */}
        <section id="isp" className="scroll-mt-16 bg-slate-50 py-12 md:py-16">
          <Container>
            <h2 className={h2}>Keep your internet. Fix the WiFi.</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              The mesh is set up with the connection you already have. In most homes it runs in
              Access Point mode behind the ISP router, which avoids double NAT.
            </p>
            <Accordion type="single" collapsible className="mt-8 max-w-3xl">
              {ISP_GUIDE.map((g) => (
                <AccordionItem key={g.isp} value={g.isp}>
                  <AccordionTrigger className="text-left">
                    <span className="flex items-center gap-2">
                      <Wifi aria-hidden className="h-4 w-4 text-[color:var(--color-electric)]" />
                      {g.isp}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-slate-700">
                    {g.body}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-6">
              <WhatsAppAction
                message={`${waMessage}\nCan you tell me how it works with my internet provider's router?`}
                label="Send us a photo of your router"
                dataLocation="isp_whatsapp"
              />
            </div>
          </Container>
        </section>

        {/* 8. How it works */}
        <section className="py-12 md:py-16">
          <Container>
            <h2 className={h2}>How it works</h2>
            <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {LP_MESH_STEPS.map((s, i) => (
                <li key={s.title} className="rounded-lg border border-slate-200 p-5">
                  <span className="font-mono text-xs text-[color:var(--color-accent)]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-base font-medium tracking-tight text-[color:var(--color-ink)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* 9. Live Google reviews — hidden entirely when the Places call fails */}
        <ReviewsSection place={place} featured={[]} />

        {/* 10. FAQ */}
        <section className="bg-slate-50 py-12 md:py-16">
          <Container>
            <h2 className={h2}>Questions people ask us</h2>
            <Accordion type="single" collapsible className="mt-8 max-w-3xl">
              {LP_MESH_FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-slate-700">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-6">
              <WhatsAppAction
                message={`${waMessage}\nI have a question before I order.`}
                label="Ask us on WhatsApp"
                dataLocation="faq_whatsapp"
              />
            </div>
          </Container>
        </section>

        {/* 11. Quote form */}
        <section className="bg-[color:var(--color-ink)] py-12 md:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <h2 className="text-2xl font-medium tracking-tight text-white md:text-4xl">
                  Get a written quote for your {district === 'Kerala' ? '' : `${district} `}home.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">{LP_MESH.ctaNote}</p>
                <p className="mt-4 text-sm text-slate-400">
                  {SITE.contact.phoneDisplay} · {SITE.contact.email}
                </p>
              </div>
              <div className="lg:col-span-6">
                <MeshQuoteForm districtName={district} whatsappMessage={waMessage} />
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* Minimal legal footer — Google Ads requires a reachable privacy policy */}
      <footer className="border-t border-slate-200 bg-white py-6 pb-24 md:pb-6">
        <Container className="flex flex-col items-center gap-2 text-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {SITE.name}. Parthas Lane, Kottayam, Kerala – 686001 ·{' '}
            <a
              href={GMAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              Google Maps
            </a>
          </p>
          <p className="max-w-2xl text-xs text-slate-400">{BRAND_DISCLAIMER}</p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/privacy" className="text-slate-500 underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-500 underline underline-offset-4">
              Terms
            </Link>
          </div>
        </Container>
      </footer>

      {/* 12. Sticky mobile bar */}
      <StickyActionBar
        whatsappMessage={waMessage}
        locations={{ call: 'sticky_call', whatsapp: 'sticky_whatsapp', quote: 'sticky_quote' }}
      />
    </>
  )
}
