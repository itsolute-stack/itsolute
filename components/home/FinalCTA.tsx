'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/button'
import { DotGrid } from '@/components/shared/DotGrid'
import { whatsappLink } from '@/lib/whatsapp'
import { SITE, GMAPS_URL } from '@/lib/content/site'
import { fadeUp, inView } from '@/lib/motion'

type Props = {
  headline: string
  sub: string
  primary?: string
  /** Where the primary button goes. Defaults to the plain contact page. */
  primaryHref?: string
  secondary?: string
  whatsappMessage?: string
  /** Overrides the default "final_cta" GA4 location. */
  dataLocation?: string
  /** Optional small line under the CTA row. Omit and nothing renders. */
  note?: string
}

export function FinalCTA({
  headline,
  sub,
  primary = 'Book a free audit',
  primaryHref = '/contact',
  secondary = 'WhatsApp us',
  whatsappMessage = "Hi ITSolute, I'd like to book a free IT audit.",
  dataLocation = 'final_cta',
  note,
}: Props) {
  return (
    <Section theme="dark" size="lg" className="relative">
      <DotGrid />
      <Container className="relative">
        <motion.div
          className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center"
          initial="initial"
          whileInView="animate"
          viewport={inView}
          variants={fadeUp}
        >
          <h2 className="text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-white md:text-5xl lg:text-6xl">
            {headline}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">{sub}</p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg" variant="primary">
              <Link href={primaryHref}>{primary}</Link>
            </Button>
            <a
              href={whatsappLink(whatsappMessage)}
              data-location={dataLocation}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-2 text-white transition-colors hover:text-[color:var(--color-accent)]"
            >
              <span>{secondary}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          {note ? (
            <p className="-mt-2 max-w-xl text-sm leading-relaxed text-slate-400">{note}</p>
          ) : null}

          <p className="mt-4 font-mono text-xs tracking-wide text-slate-500 md:text-sm">
            {SITE.contact.phoneDisplay} · {SITE.contact.email} ·{' '}
            <a
              href={GMAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {SITE.hq.addressLine}
            </a>{' '}
            · {SITE.hours.display}
          </p>
        </motion.div>
      </Container>
    </Section>
  )
}
