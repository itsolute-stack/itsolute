import type { Metadata } from 'next'
import { MeshLandingPage } from '@/components/lp/mesh/MeshLandingPage'
import { SITE_URL } from '@/lib/content/site'
import { localImageSize } from '@/lib/localImage'
import { getPlaceReviews } from '@/lib/reviews/googlePlaces'
import { withDistrict } from '@/lib/content/copy/landing'
import { LP_MESH, resolveMeshDistrict, resolveMeshIntent } from '@/lib/content/copy/lpMesh'

type SearchParams = Promise<{ d?: string | string[]; intent?: string | string[] }>

/**
 * Google Ads landing page — mesh WiFi. Paid traffic only.
 *
 * noindex/nofollow, absent from the sitemap, linked from nowhere on the site.
 * ?d= picks one of four districts (anything else reads "Kerala"); ?intent=
 * swaps only the H1 and sub. Both are whitelisted, never echoed raw.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<Metadata> {
  const { d } = await searchParams
  const { name } = resolveMeshDistrict(d)
  const title = withDistrict(LP_MESH.title, name)
  const { desktop, alt } = LP_MESH.heroImage
  const ogImages = localImageSize(desktop) ? [{ url: `${SITE_URL}${desktop}`, alt }] : undefined
  return {
    title: { absolute: title },
    description: LP_MESH.description,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    // Self-canonical, with ?d=, ?intent=, gclid and utm_* dropped.
    alternates: { canonical: `${SITE_URL}/lp/mesh-wifi` },
    // Link previews use the desktop hero, once the file is in /public.
    openGraph: { title, description: LP_MESH.description, images: ogImages },
    twitter: { card: 'summary_large_image', images: ogImages?.map((i) => i.url) },
  }
}

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const { d, intent } = await searchParams
  const { name } = resolveMeshDistrict(d)
  // Server-side only — the Places key never reaches the browser.
  const place = await getPlaceReviews()
  return <MeshLandingPage district={name} intent={resolveMeshIntent(intent)} place={place} />
}
