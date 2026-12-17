import type { Metadata } from 'next'
import { LandingPage } from '@/components/lp/LandingPage'
import { SITE_URL } from '@/lib/content/site'
import { getPlaceReviews } from '@/lib/reviews/googlePlaces'
import { featuredReviews } from '@/lib/content/featuredReviews'
import {
  lpShutterAutomation,
  resolveDistrict,
  resolveShutterType,
  withDistrict,
} from '@/lib/content/copy/landing'

type SearchParams = Promise<{ d?: string | string[]; t?: string | string[] }>

/**
 * Google Ads landing page — paid traffic only.
 *
 * noindex/nofollow, absent from the sitemap, and linked from nowhere on the
 * site. The SEO pages for this service live under /shutter-automation and are
 * the ones that should rank.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<Metadata> {
  const { d } = await searchParams
  const { name } = resolveDistrict(d)
  const title = withDistrict(lpShutterAutomation.title, name)
  const description = lpShutterAutomation.sub
  const image = `${SITE_URL}${lpShutterAutomation.heroImage.src}`

  return {
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/lp/shutter-automation`,
      images: [{ url: image, alt: lpShutterAutomation.heroImage.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    // Self-canonical, with ?d=, gclid and utm_* deliberately dropped.
    alternates: { canonical: `${SITE_URL}/lp/shutter-automation` },
  }
}

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const { d, t } = await searchParams
  const { name } = resolveDistrict(d)
  // Server-side only — the Places key never reaches the browser.
  const place = await getPlaceReviews()
  return (
    <LandingPage
      page={lpShutterAutomation}
      district={name}
      place={place}
      featured={featuredReviews.shutter}
      initialType={resolveShutterType(t) ?? undefined}
    />
  )
}
