import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { ProductPage, productHeroSrc } from '@/components/products/ProductPage'
import { ogImagesIfPresent } from '@/lib/localImage'
import {
  getShutterProduct,
  getAllShutterSlugs,
  shutterHub,
} from '@/lib/content/copy/shutterAutomation'
import { SITE_URL } from '@/lib/content/site'

export function generateStaticParams() {
  return getAllShutterSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = getShutterProduct(slug)
  if (!p) return {}
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    alternates: { canonical: `${SITE_URL}/shutter-automation/${slug}` },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url: `${SITE_URL}/shutter-automation/${slug}`,
      images: ogImagesIfPresent(
        productHeroSrc(p, 'shutter-automation'),
        p.heroAlt ?? p.serviceName,
      ),
    },
  }
}

export default async function ShutterProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const p = getShutterProduct(slug)
  if (!p) notFound()

  // The other two shutter jobs, so no product page is a dead end and each has
  // inbound links from its siblings rather than only from the hub.
  const siblings = shutterHub.products.items.filter((i) => i.href !== `/shutter-automation/${slug}`)

  return (
    <ProductPage
      p={p}
      slug={slug}
      basePath="shutter-automation"
      imageDir="shutter-automation"
      contactService="shutter-automation"
      schemaIdPrefix="shutter"
      guidesCluster="shutter-automation"
      parentName="Rolling Shutter Automation"
      finalCta={{
        headline: 'Stop lifting it by hand.',
        sub: 'Free site survey across Kerala. Fixed written quote before you commit, and a straight answer about what your shutter needs first.',
      }}
      // Only ever rendered once a slot in SHUTTER_PRICES is filled.
      extraSection={
        <Section theme="light" size="md">
          <Container>
            <SectionHeader eyebrow="ALSO IN SHUTTER AUTOMATION" headline="The other two jobs." />
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
              {siblings.map((sib) => (
                <Link
                  key={sib.href}
                  href={sib.href}
                  className="group flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[color:var(--color-electric)]"
                >
                  <h3 className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
                    {sib.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{sib.blurb}</p>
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
            <p className="mt-8 text-base leading-relaxed text-slate-600">
              Or start at{' '}
              <Link
                href="/shutter-automation"
                className="text-[color:var(--color-electric)] hover:underline"
              >
                rolling shutter automation
              </Link>{' '}
              for how the whole thing works.
            </p>
          </Container>
        </Section>
      }
      offerDescription={(rowLabel) =>
        `${rowLabel} installed by ITSolute across Kerala. Starting price includes GST.`
      }
    />
  )
}
