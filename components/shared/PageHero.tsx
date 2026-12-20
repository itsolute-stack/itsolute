'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { DotGrid } from '@/components/shared/DotGrid'
import { PlaceholderImage } from '@/components/shared/PlaceholderImage'
import { Button } from '@/components/ui/button'
import { whatsappLink } from '@/lib/whatsapp'
import { easeOutQuart } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  headline: string
  sub?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; message?: string }
  /**
   * Optional hero image. When provided, the hero becomes a two-column layout
   * (text left, image right on desktop), mirroring the home Hero. When omitted,
   * the hero is the single-column text layout used across all other pages —
   * those callers are unchanged.
   *
   * Pass `intent` when the real photo may not exist yet: the image then renders
   * through PlaceholderImage, which falls back to a styled block (plus a dev
   * TODO chip) instead of a broken image, and upgrades automatically once the
   * file is dropped in.
   */
  image?: {
    src: string
    alt: string
    intent?: string
    /**
     * The photo's real size (see lib/localImage heroImage). When given, the
     * frame takes the photo's own shape, so nothing is cropped and the space
     * is reserved before it loads. Without it the frame is 4:3.
     */
    width?: number
    height?: number
  }
  /**
   * Overrides the default "hero" GA4 location. Bengaluru and Karnataka pages
   * pass their own so those leads can be separated from Kerala ones.
   */
  dataLocation?: string
  /** Optional small line under the CTA row. Omit and nothing renders. */
  ctaNote?: string
}

export function PageHero({
  eyebrow,
  headline,
  sub,
  primaryCta,
  secondaryCta,
  image,
  dataLocation = 'hero',
  ctaNote,
}: Props) {
  const content = (
    <motion.div
      className={cn('flex flex-col gap-6', image ? 'lg:col-span-7' : 'max-w-4xl')}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeOutQuart }}
    >
      <Eyebrow theme="dark">{eyebrow}</Eyebrow>
      <h1 className="text-5xl leading-[1.0] font-medium tracking-[-0.04em] md:text-6xl lg:text-7xl">
        {headline}
      </h1>
      {sub ? (
        <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">{sub}</p>
      ) : null}
      {primaryCta || secondaryCta ? (
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          {primaryCta ? (
            <Button asChild size="lg" variant="primary">
              {primaryCta.href.startsWith('http') ? (
                <a
                  href={primaryCta.href}
                  data-location={dataLocation}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {primaryCta.label}
                </a>
              ) : (
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              )}
            </Button>
          ) : null}
          {secondaryCta ? (
            <a
              href={whatsappLink(secondaryCta.message)}
              data-location={dataLocation}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-2 text-white transition-colors hover:text-[color:var(--color-accent)]"
            >
              <span>{secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          ) : null}
        </div>
      ) : null}
      {ctaNote ? (
        <p className="max-w-xl text-sm leading-relaxed text-slate-400">{ctaNote}</p>
      ) : null}
    </motion.div>
  )

  return (
    <section className="theme-dark relative isolate overflow-hidden bg-[color:var(--color-ink)] pt-32 pb-20 text-white md:pt-40 md:pb-28">
      <DotGrid />
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 -right-32 h-[40vh] w-[40vh] rounded-full opacity-30 blur-3xl"
        style={{
          background: 'radial-gradient(closest-side, rgba(6,182,212,0.3), transparent)',
        }}
      />
      <Container className="relative">
        {image ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {content}
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: easeOutQuart }}
            >
              {image.intent ? (
                <PlaceholderImage
                  src={image.src}
                  alt={image.alt}
                  intent={image.intent}
                  width={1200}
                  height={900}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                  className="aspect-[4/3] w-full rounded-lg border border-white/10"
                />
              ) : (
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10"
                  style={
                    image.width && image.height
                      ? { aspectRatio: `${image.width} / ${image.height}` }
                      : undefined
                  }
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    preload
                  />
                </div>
              )}
            </motion.div>
          </div>
        ) : (
          content
        )}
      </Container>
    </section>
  )
}
