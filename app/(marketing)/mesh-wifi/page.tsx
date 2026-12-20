import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { PageHero } from '@/components/shared/PageHero'
import { PhoneLink } from '@/components/shared/PhoneLink'
import { FinalCTA } from '@/components/home/FinalCTA'
import { FAQ } from '@/components/home/FAQ'
import { RelatedGuides } from '@/components/shared/RelatedGuides'
import { MeshPackages } from '@/components/mesh/MeshPackages'
import { CompareTable, MeshDistrictChips, BrandDisclaimer } from '@/components/mesh/MeshSections'
import {
  meshHub,
  MESH_CHILD_LINKS,
  MESH_CONTACT,
  MESH_CTA_LABEL,
  MESH_CTA_NOTE,
  MESH_AREA_SERVED,
  MESH_OFFER_ROWS,
} from '@/lib/content/copy/meshWifi'
import { MESH_INSTALL_FROM, EXTENDER_INSTALL, inr } from '@/lib/content/meshPricing'
import { SITE_URL } from '@/lib/content/site'
import { heroImage, ogImagesIfPresent } from '@/lib/localImage'
import { LocalPhoto } from '@/components/shared/LocalPhoto'
import { serviceSchema, faqSchema, breadcrumbSchema, productOffersSchema } from '@/lib/schema'

const HERO = {
  src: '/images/mesh-wifi/mesh-wifi-hero.jpg',
  alt: 'Two-storey Kerala home with tiled roofs and lit verandas at dusk',
  intent:
    'A two-storey Kerala home in cross-section feel: one mesh unit by the router downstairs, one on the stairwell landing',
}

export const metadata: Metadata = {
  title: { absolute: meshHub.metaTitle },
  description: meshHub.metaDescription,
  alternates: { canonical: `${SITE_URL}/mesh-wifi` },
  openGraph: {
    title: meshHub.metaTitle,
    description: meshHub.metaDescription,
    url: `${SITE_URL}/mesh-wifi`,
    images: ogImagesIfPresent(HERO.src, HERO.alt),
  },
}

export default function MeshWifiHubPage() {
  return (
    <>
      <PageHero
        dataLocation="mesh_hero"
        eyebrow={meshHub.hero.eyebrow}
        headline={meshHub.hero.headline}
        sub={meshHub.hero.sub}
        primaryCta={{ label: MESH_CTA_LABEL, href: MESH_CONTACT }}
        ctaNote={MESH_CTA_NOTE}
        secondaryCta={{ label: 'WhatsApp us', message: meshHub.hero.whatsappMessage }}
        image={heroImage(HERO.src, HERO.alt, HERO.intent)}
      />

      {/* Packages, from lib/content/meshPricing.ts */}
      <Section theme="light">
        <Container>
          <SectionHeader eyebrow="PACKAGES" headline="Pick by floors, not by square feet." />
          <p className="mt-4 text-sm text-slate-600">
            Not sure which?{' '}
            <PhoneLink
              dataLocation="mesh_hub_packages"
              className="font-medium text-[color:var(--color-electric)] hover:underline"
            />{' '}
            or WhatsApp us the floors and the weak rooms.
          </p>
          <div className="mt-10">
            <MeshPackages />
          </div>
        </Container>
      </Section>

      {/* Why concrete homes get dead zones */}
      <Section theme="cream">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow={meshHub.deadZones.eyebrow}
                headline={meshHub.deadZones.headline}
              />
              <Link
                href="/mesh-wifi/dead-zone-fix"
                className="group mt-6 inline-flex items-center gap-2 text-base font-medium text-[color:var(--color-electric)] hover:underline"
              >
                Is it the plan or the WiFi?
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
            <div className="flex flex-col gap-5 lg:col-span-7">
              {meshHub.deadZones.paragraphs.map((para) => (
                <p
                  key={para.slice(0, 32)}
                  className="text-base leading-relaxed text-slate-700 md:text-lg"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Extender vs mesh */}
      <Section theme="light">
        <Container>
          <SectionHeader
            eyebrow={meshHub.extenderVsMesh.eyebrow}
            headline={meshHub.extenderVsMesh.headline}
          />
          <div className="mt-10 max-w-3xl">
            <LocalPhoto
              src="/images/mesh-wifi/extender-vs-mesh.jpg"
              alt="Split view: a plug-in WiFi extender in a hallway socket, and a mesh WiFi unit on a bedroom desk"
              sizes="(max-width: 768px) 100vw, 768px"
              fallbackAspect="aspect-[16/9]"
              className="rounded-lg"
            />
          </div>
          <CompareTable />
          <Link
            href="/mesh-wifi/wifi-extender"
            className="group mt-6 inline-flex items-center gap-2 text-base font-medium text-[color:var(--color-electric)] hover:underline"
          >
            Extender or mesh? Check in three questions
            <ArrowRight
              aria-hidden
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Container>
      </Section>

      {/* ISPs + brands */}
      <Section theme="dark">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
            <div>
              <SectionHeader eyebrow={meshHub.isps.eyebrow} headline={meshHub.isps.headline} />
              <p className="mt-6 text-base leading-relaxed text-white/75">{meshHub.isps.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {meshHub.isps.providers.map((isp) => (
                  <li
                    key={isp}
                    className="rounded-md border border-white/20 px-3 py-1.5 text-sm text-white"
                  >
                    {isp}
                  </li>
                ))}
              </ul>
              <Link
                href="/mesh-wifi/jio-fiber-mesh"
                className="group mt-6 inline-flex items-center gap-2 text-base font-medium text-white hover:underline"
              >
                How mesh works with your ISP router
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
            <div>
              <SectionHeader eyebrow={meshHub.brands.eyebrow} headline={meshHub.brands.headline} />
              <p className="mt-6 text-base leading-relaxed text-white/75">{meshHub.brands.body}</p>
              <Link
                href="/mesh-wifi/tp-link-deco"
                className="group mt-6 inline-flex items-center gap-2 text-base font-medium text-white hover:underline"
              >
                TP-Link Deco models compared
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
              <BrandDisclaimer className="mt-6 text-xs leading-relaxed text-white/50" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Who it's for */}
      <Section theme="light">
        <Container>
          <SectionHeader eyebrow={meshHub.who.eyebrow} headline={meshHub.who.headline} />
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {meshHub.who.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-5"
              >
                <Check
                  aria-hidden
                  className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--color-electric)]"
                  strokeWidth={2.5}
                />
                <span className="text-base leading-relaxed text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Process */}
      <Section theme="cream">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeader eyebrow="HOW IT GOES" headline="From a message to WiFi upstairs." />
            </div>
            <div className="lg:col-span-5">
              <LocalPhoto
                src="/images/mesh-wifi/technician-install.jpg"
                alt="Technician setting up a mesh WiFi unit on a stairwell shelf while the homeowner watches"
                sizes="(max-width: 1024px) 100vw, 40vw"
                fallbackAspect="aspect-[4/3]"
                className="rounded-lg"
              />
            </div>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {meshHub.process.map((s) => (
              <li
                key={s.index}
                className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xs text-slate-500">{s.index}</span>
                <h3 className="text-lg font-medium text-[color:var(--color-ink)]">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Topic pages + districts + the office pointer */}
      <Section theme="light">
        <Container>
          <SectionHeader eyebrow="BY PROBLEM" headline="Start with what is wrong." />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MESH_CHILD_LINKS.map((l) => (
              <Link
                key={l.slug}
                href={`/mesh-wifi/${l.slug}`}
                className="group flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-[color:var(--color-electric)]"
              >
                <span className="text-lg font-medium text-[color:var(--color-ink)]">{l.label}</span>
                <span className="text-sm leading-relaxed text-slate-600">{l.blurb}</span>
                <ArrowRight
                  aria-hidden
                  className="mt-auto h-4 w-4 text-[color:var(--color-electric)] transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
          <MeshDistrictChips className="mt-10" />
          <p className="mt-10 text-base text-slate-600">
            For offices and shops, see{' '}
            <Link
              href="/networking"
              className="font-medium text-[color:var(--color-electric)] hover:underline"
            >
              Networking &amp; Office WiFi
            </Link>
            .
          </p>
        </Container>
      </Section>

      <RelatedGuides
        cluster="home-wifi"
        limit={3}
        theme="cream"
        eyebrow="GUIDES"
        headline="Read before you buy."
      />

      <FAQ eyebrow="QUESTIONS" headline="Mesh WiFi, answered." faqs={meshHub.faqs} />

      <FinalCTA
        dataLocation="mesh_final_cta"
        headline="WiFi upstairs, finally."
        sub="Tell us the floors and the weak rooms. You get a written quote before anything is ordered."
        primary={MESH_CTA_LABEL}
        note={MESH_CTA_NOTE}
        primaryHref={MESH_CONTACT}
        secondary="WhatsApp us"
        whatsappMessage={meshHub.hero.whatsappMessage}
      />

      <Script
        id="mesh-hub-service-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Mesh WiFi Installation',
              description: meshHub.metaDescription,
              slug: 'mesh-wifi',
              serviceType: 'Mesh WiFi Installation',
              areaServed: MESH_AREA_SERVED,
            }),
          ),
        }}
      />
      {MESH_OFFER_ROWS.length > 0 ? (
        <Script
          id="mesh-hub-offers-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              productOffersSchema({
                pageSlug: 'mesh-wifi',
                listName: 'Mesh WiFi packages',
                items: MESH_OFFER_ROWS.map((row) => ({
                  name: row.label,
                  description: row.maxPrice
                    ? `${row.label} supplied and installed by ITSolute; price depends on the model, installation ${inr(EXTENDER_INSTALL)}. Price includes GST.`
                    : `${row.label} supplied by ITSolute; installation and configuration from ${inr(MESH_INSTALL_FROM)}, quoted separately. Price includes GST.`,
                  minPrice: row.minPrice,
                  maxPrice: row.maxPrice,
                })),
              }),
            ),
          }}
        />
      ) : null}
      <Script
        id="mesh-hub-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(meshHub.faqs)) }}
      />
      <Script
        id="mesh-hub-breadcrumb-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Mesh WiFi', url: `${SITE_URL}/mesh-wifi` },
            ]),
          ),
        }}
      />
    </>
  )
}
