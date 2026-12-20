import Script from 'next/script'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { PageHero } from '@/components/shared/PageHero'
import { PhoneLink } from '@/components/shared/PhoneLink'
import { FinalCTA } from '@/components/home/FinalCTA'
import { FAQ } from '@/components/home/FAQ'
import { MeshPackages } from '@/components/mesh/MeshPackages'
import { MeshDistrictChips } from '@/components/mesh/MeshSections'
import {
  MESH_CHILD_LINKS,
  MESH_CONTACT,
  MESH_CTA_LABEL,
  MESH_CTA_NOTE,
  type MeshDistrict,
} from '@/lib/content/copy/meshWifi'
import { SITE_URL } from '@/lib/content/site'
import { heroImage } from '@/lib/localImage'
import { serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'

/**
 * /mesh-wifi/<district>. Everything above the packages and everything in the
 * FAQ comes from that district's entry in meshWifi.ts, so the pages differ in
 * what they say rather than in which name is swapped in. Only the package
 * cards and the link chips are shared.
 */
export function MeshDistrictPage({ d }: { d: MeshDistrict }) {
  const url = `${SITE_URL}/mesh-wifi/${d.slug}`
  return (
    <>
      <PageHero
        dataLocation={`mesh_${d.slug}_hero`}
        eyebrow={d.hero.eyebrow}
        headline={d.hero.headline}
        sub={d.hero.sub}
        primaryCta={{ label: MESH_CTA_LABEL, href: MESH_CONTACT }}
        ctaNote={MESH_CTA_NOTE}
        secondaryCta={{ label: 'WhatsApp us', message: d.whatsappMessage }}
        image={heroImage(d.heroImage.src, d.heroImage.alt, d.heroImage.intent)}
      />

      <Section theme="light">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader eyebrow={d.local.eyebrow} headline={d.local.headline} />
            </div>
            <div className="flex flex-col gap-5 lg:col-span-7">
              {d.local.paragraphs.map((para) => (
                <p
                  key={para.slice(0, 32)}
                  className="text-base leading-relaxed text-slate-600 md:text-lg"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="cream" size="md">
        <Container>
          <SectionHeader eyebrow={d.homes.eyebrow} headline={d.homes.headline} />
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {d.homes.items.map((h) => (
              <div
                key={h.title}
                className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-6"
              >
                <h3 className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
                  {h.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{h.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section theme="light">
        <Container>
          <SectionHeader
            eyebrow="PACKAGES"
            headline={`Mesh WiFi packages in ${d.district === 'Ernakulam' ? 'Kochi' : d.district}.`}
          />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
            {d.packagesNote}
          </p>
          <p className="mt-4 text-sm text-slate-600">
            Prefer to talk?{' '}
            <PhoneLink
              dataLocation={`mesh_${d.slug}_packages`}
              className="font-medium text-[color:var(--color-electric)] hover:underline"
            />
          </p>
          <div className="mt-10">
            <MeshPackages />
          </div>
        </Container>
      </Section>

      <Section theme="dark" size="md">
        <Container>
          <SectionHeader eyebrow={d.howHere.eyebrow} headline={d.howHere.headline} />
          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {d.howHere.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-3 border-t border-white/15 pt-5">
                <span className="font-mono text-xs text-white/60">0{i + 1}</span>
                <h3 className="text-lg font-medium text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-white/75">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section theme="light" size="md">
        <Container>
          <SectionHeader eyebrow={d.towns.eyebrow} headline={d.towns.headline} />
          <ul className="mt-8 flex flex-wrap gap-3">
            {d.towns.names.map((t) => (
              <li
                key={t}
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[color:var(--color-ink)]"
              >
                <MapPin aria-hidden className="h-4 w-4 text-[color:var(--color-electric)]" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-500">{d.towns.note}</p>

          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/mesh-wifi"
              className="group inline-flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-[color:var(--color-ink)] hover:border-[color:var(--color-electric)]"
            >
              Mesh WiFi across Kerala
              <ArrowRight
                aria-hidden
                className="h-4 w-4 text-[color:var(--color-electric)] transition-transform group-hover:translate-x-1"
              />
            </Link>
            {MESH_CHILD_LINKS.map((l) => (
              <Link
                key={l.slug}
                href={`/mesh-wifi/${l.slug}`}
                className="group inline-flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-[color:var(--color-ink)] hover:border-[color:var(--color-electric)]"
              >
                {l.label}
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 text-[color:var(--color-electric)] transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
          <MeshDistrictChips className="mt-8" exclude={d.slug} />
        </Container>
      </Section>

      <FAQ
        eyebrow="QUESTIONS"
        headline={`Mesh WiFi in ${d.district === 'Ernakulam' ? 'Kochi' : d.district}, answered.`}
        faqs={d.faqs}
      />

      <FinalCTA
        dataLocation={`mesh_${d.slug}_final_cta`}
        headline={d.finalCta.headline}
        sub={d.finalCta.sub}
        primary={MESH_CTA_LABEL}
        note={MESH_CTA_NOTE}
        primaryHref={MESH_CONTACT}
        secondary="WhatsApp us"
        whatsappMessage={d.whatsappMessage}
      />

      <Script
        id={`mesh-${d.slug}-service-schema`}
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: `Mesh WiFi Installation in ${d.district === 'Ernakulam' ? 'Kochi' : d.district}`,
              description: d.metaDescription,
              slug: `mesh-wifi/${d.slug}`,
              serviceType: 'Mesh WiFi Installation',
              areaServed: [
                { '@type': 'AdministrativeArea', name: d.district },
                ...d.schemaTowns.map((name) => ({ '@type': 'City', name })),
              ],
            }),
          ),
        }}
      />
      <Script
        id={`mesh-${d.slug}-faq-schema`}
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(d.faqs)) }}
      />
      <Script
        id={`mesh-${d.slug}-breadcrumb-schema`}
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Mesh WiFi', url: `${SITE_URL}/mesh-wifi` },
              { name: d.district === 'Ernakulam' ? 'Kochi' : d.district, url },
            ]),
          ),
        }}
      />
    </>
  )
}
