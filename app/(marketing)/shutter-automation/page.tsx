import Script from 'next/script'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { PageHero } from '@/components/shared/PageHero'
import { FinalCTA } from '@/components/home/FinalCTA'
import { FAQ } from '@/components/home/FAQ'
import { RelatedGuides } from '@/components/shared/RelatedGuides'
import { shutterHub, SHUTTER_MOTOR_TYPES } from '@/lib/content/copy/shutterAutomation'
import { allShutterPrices, SHUTTER_NO_PRICE_NOTE } from '@/lib/content/entrancePricing'
import { SITE_URL } from '@/lib/content/site'
import { serviceSchema, faqSchema, breadcrumbSchema, productOffersSchema } from '@/lib/schema'
import { heroImage, ogImagesIfPresent } from '@/lib/localImage'

/** Empty until a slot in SHUTTER_PRICES is filled; then the table appears. */
const ROWS = allShutterPrices('kerala')

const HERO = {
  src: '/images/shutter-automation/hub.jpg',
  alt: 'Modern Kerala home at dusk with roller shutters half down over its windows and garage',
  intent:
    'Aluminium roller shutters part-way down over the windows of a Kerala house, rain starting outside',
}

export const metadata = {
  title: { absolute: 'Automatic Rolling Shutters for Homes in Kerala' },
  description:
    'Motorised window, car porch, garage and balcony rolling shutters for Kerala homes. Close them all on a remote. Free site survey.',
  alternates: { canonical: `${SITE_URL}/shutter-automation` },
  openGraph: {
    title: 'Automatic Rolling Shutters for Homes in Kerala',
    description:
      'Motorised window, car porch, garage and balcony rolling shutters for Kerala homes. Free site survey.',
    url: `${SITE_URL}/shutter-automation`,
    images: ogImagesIfPresent(HERO.src, HERO.alt),
  },
}

export default function ShutterAutomationPage() {
  const contactHref = '/contact?service=shutter-automation'

  return (
    <>
      <PageHero
        eyebrow={shutterHub.hero.eyebrow}
        headline={shutterHub.hero.headline}
        sub={shutterHub.hero.sub}
        primaryCta={{ label: 'Request a site survey', href: contactHref }}
        secondaryCta={{ label: 'WhatsApp us', message: shutterHub.hero.whatsappMessage }}
        image={heroImage(HERO.src, HERO.alt, HERO.intent)}
      />

      {/* What it is */}
      <Section theme="light">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow={shutterHub.intro.eyebrow}
                headline={shutterHub.intro.headline}
              />
            </div>
            <div className="flex flex-col gap-5 lg:col-span-7">
              {shutterHub.intro.paragraphs.map((para) => (
                <p
                  key={para.slice(0, 40)}
                  className="text-base leading-relaxed text-slate-600 md:text-lg"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Side vs centre motor */}
      <Section theme="dark">
        <Container>
          <SectionHeader
            eyebrow={shutterHub.motors.eyebrow}
            headline={shutterHub.motors.headline}
            theme="dark"
          />
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {SHUTTER_MOTOR_TYPES.map((m) => (
              <div
                key={m.title}
                className="flex flex-col gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-8"
              >
                <h3 className="text-2xl font-medium tracking-tight text-white">{m.title}</h3>
                <p className="text-base leading-relaxed text-slate-300">{m.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-slate-300">
            {shutterHub.motors.body}
          </p>
        </Container>
      </Section>

      {/* Why homes fit them */}
      <Section theme="light">
        <Container>
          <SectionHeader
            eyebrow={shutterHub.reasons.eyebrow}
            headline={shutterHub.reasons.headline}
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {shutterHub.reasons.items.map((r) => (
              <div
                key={r.title}
                className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-6"
              >
                <h3 className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
                  {r.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{r.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* The four residential product pages */}
      <Section theme="cream">
        <Container>
          <SectionHeader
            eyebrow={shutterHub.products.eyebrow}
            headline={shutterHub.products.headline}
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {shutterHub.products.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[color:var(--color-electric)]"
              >
                <h3 className="text-xl font-medium tracking-tight text-[color:var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.blurb}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-[color:var(--color-electric)]">
                  See details
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Shops, last and clearly secondary */}
      <Section theme="light" size="md">
        <Container>
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow={shutterHub.shops.eyebrow}
              headline={shutterHub.shops.headline}
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600 md:text-lg">
              {shutterHub.shops.body}
            </p>
            <Link
              href={shutterHub.shops.href}
              className="group mt-6 inline-flex items-center gap-2 text-base font-medium text-[color:var(--color-electric)] hover:underline"
            >
              {shutterHub.shops.label}
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Container>
      </Section>

      {/* Pricing — note until a slot is filled, table after */}
      <Section theme="light">
        <Container>
          <SectionHeader eyebrow="PRICING" headline="Quoted after the survey." />
          <div className="mt-12 max-w-2xl">
            {ROWS.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left">
                  <tbody>
                    {ROWS.map((row, i) => (
                      <tr key={row.label} className={i > 0 ? 'border-t border-slate-200' : ''}>
                        <th
                          scope="row"
                          className="px-6 py-5 text-base font-normal text-[color:var(--color-ink)]"
                        >
                          {row.label}
                        </th>
                        <td className="px-6 py-5 text-right font-mono text-lg font-medium tracking-tight whitespace-nowrap text-[color:var(--color-ink)]">
                          from {row.from}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="rounded-lg border border-slate-200 bg-white px-6 py-5 text-base leading-relaxed text-[color:var(--color-ink)] md:text-lg">
                {SHUTTER_NO_PRICE_NOTE}
              </p>
            )}
          </div>
        </Container>
      </Section>

      {/* Power cuts */}
      <Section theme="cream">
        <Container>
          <div className="max-w-3xl">
            <SectionHeader
              eyebrow={shutterHub.power.eyebrow}
              headline={shutterHub.power.headline}
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600 md:text-lg">
              {shutterHub.power.body}
            </p>
          </div>
        </Container>
      </Section>

      {/* Works with your entrance */}
      <Section theme="light">
        <Container>
          <SectionHeader
            eyebrow={shutterHub.together.eyebrow}
            headline={shutterHub.together.headline}
            sub={shutterHub.together.body}
          />
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {shutterHub.together.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[color:var(--color-electric)]"
              >
                <h3 className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
                  {l.label}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{l.why}</p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <RelatedGuides
        cluster="shutter-automation"
        limit={3}
        theme="cream"
        eyebrow="GUIDES"
        headline="Read before you buy."
      />

      <FAQ
        eyebrow="QUESTIONS"
        headline="Common questions before your site survey."
        faqs={shutterHub.faqs}
      />

      <FinalCTA
        headline="Stop lifting it by hand."
        sub="Free site survey across Kerala. Fixed written quote before you commit."
        primary="Request a site survey"
        secondary="WhatsApp us"
        whatsappMessage={shutterHub.hero.whatsappMessage}
      />

      <Script
        id="shutter-hub-service-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Rolling Shutter Automation',
              description:
                'Motorising new and existing rolling shutters for shops, homes and garages across Kerala.',
              slug: 'shutter-automation',
              serviceType: 'Rolling Shutter Automation',
            }),
          ),
        }}
      />
      {/* No published price means no Offer schema. */}
      {ROWS.length > 0 ? (
        <Script
          id="shutter-hub-offers-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              productOffersSchema({
                pageSlug: 'shutter-automation',
                listName: 'Rolling shutter automation',
                items: ROWS.map((row) => ({
                  name: row.label,
                  description: `${row.label} installed by ITSolute across Kerala. Starting price includes GST.`,
                  minPrice: row.minPrice,
                })),
              }),
            ),
          }}
        />
      ) : null}
      <Script
        id="shutter-hub-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(shutterHub.faqs)) }}
      />
      <Script
        id="shutter-hub-breadcrumb-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Rolling Shutter Automation', url: `${SITE_URL}/shutter-automation` },
            ]),
          ),
        }}
      />
    </>
  )
}
