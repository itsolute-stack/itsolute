import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductPage } from '@/components/products/ProductPage'
import { MeshPackages } from '@/components/mesh/MeshPackages'
import { MeshDistrictPage } from '@/components/mesh/MeshDistrictPage'
import {
  MeshRelatedPages,
  DecoSections,
  ExtenderSections,
  IspSections,
  MultiFloorSections,
  DiagnoseSection,
} from '@/components/mesh/MeshSections'
import {
  getMeshChild,
  getAllMeshChildSlugs,
  getMeshDistrict,
  getAllMeshDistrictSlugs,
  MESH_AREA_SERVED,
  MESH_CONTACT,
  MESH_CTA_LABEL,
  MESH_CTA_NOTE,
} from '@/lib/content/copy/meshWifi'
import { MESH_INSTALL_FROM, EXTENDER_INSTALL, inr } from '@/lib/content/meshPricing'
import { SITE_URL } from '@/lib/content/site'
import { ogImagesIfPresent } from '@/lib/ogImage'

/**
 * /mesh-wifi/<slug> — the five topic pages and the four district pages share
 * one segment. A topic resolves first; a district second. The two sets of
 * slugs do not overlap.
 */

/** Page-specific sections, rendered between the AMC block and the guides. */
const EXTRAS: Record<string, () => React.ReactNode> = {
  'tp-link-deco': () => <DecoSections />,
  'wifi-extender': () => <ExtenderSections />,
  'jio-fiber-mesh': () => <IspSections />,
  'multi-floor-home': () => <MultiFloorSections />,
  'dead-zone-fix': () => <DiagnoseSection />,
}

const FINAL_CTA: Record<string, { headline: string; sub: string }> = {
  'tp-link-deco': {
    headline: 'Get your Deco placed properly.',
    sub: 'Supplied and set up with your connection, or installed if you already have the kit.',
  },
  'wifi-extender': {
    headline: 'Get the fix that actually works.',
    sub: 'Tell us the floors and the weak rooms. We will tell you whether it is an extender or mesh.',
  },
  'jio-fiber-mesh': {
    headline: 'Keep your ISP. Fix the WiFi.',
    sub: 'Send us a photo of your router and we will tell you how the mesh will sit behind it.',
  },
  'multi-floor-home': {
    headline: 'WiFi on every floor, and outside.',
    sub: 'Tell us the floors, the stairs and where the cameras are. We plan it from there.',
  },
  'dead-zone-fix': {
    headline: 'Find out what is actually wrong.',
    sub: 'Send us the two speed tests. If it is the plan, we will say so.',
  },
}

export function generateStaticParams() {
  return [...getAllMeshChildSlugs(), ...getAllMeshDistrictSlugs()].map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const child = getMeshChild(slug)
  const district = child ? null : getMeshDistrict(slug)
  const entry = child ?? district
  if (!entry) return {}
  const url = `${SITE_URL}/mesh-wifi/${slug}`
  const hero = child
    ? {
        src: child.heroSrc ?? `/images/mesh-wifi/${slug}.jpg`,
        alt: child.heroAlt ?? child.serviceName,
      }
    : district!.heroImage
  return {
    title: { absolute: entry.metaTitle },
    description: entry.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: entry.metaTitle,
      description: entry.metaDescription,
      url,
      images: ogImagesIfPresent(hero.src, hero.alt),
    },
  }
}

export default async function MeshWifiSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const p = getMeshChild(slug)
  if (!p) {
    const d = getMeshDistrict(slug)
    if (!d) notFound()
    return <MeshDistrictPage d={d} />
  }

  return (
    <ProductPage
      p={p}
      slug={slug}
      basePath="mesh-wifi"
      imageDir="mesh-wifi"
      contactService="mesh-wifi"
      schemaIdPrefix="mesh"
      guidesCluster="home-wifi"
      parentName="Mesh WiFi"
      ctaPrefix={`mesh_${slug.replace(/-/g, '_')}`}
      areaServed={MESH_AREA_SERVED}
      finalCta={{ ...FINAL_CTA[slug], href: MESH_CONTACT }}
      pricingContent={<MeshPackages />}
      ctaLabel={MESH_CTA_LABEL}
      ctaNote={MESH_CTA_NOTE}
      faqHeadline="Common questions before you order."
      extraSection={
        <>
          {EXTRAS[slug]?.()}
          <MeshRelatedPages current={slug} siblings={p.siblings} />
        </>
      }
      offerDescription={(rowLabel) =>
        /Extender/.test(rowLabel)
          ? `${rowLabel} supplied and installed by ITSolute across Kottayam, Ernakulam, Alappuzha and Pathanamthitta; price depends on the model, installation ${inr(EXTENDER_INSTALL)}. Price includes GST.`
          : `${rowLabel} supplied by ITSolute across Kottayam, Ernakulam, Alappuzha and Pathanamthitta; installation and configuration from ${inr(MESH_INSTALL_FROM)}, quoted separately. Price includes GST.`
      }
    />
  )
}
