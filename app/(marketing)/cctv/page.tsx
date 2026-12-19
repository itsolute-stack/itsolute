import Script from 'next/script'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { PageHero } from '@/components/shared/PageHero'
import { Button } from '@/components/ui/button'
import { FinalCTA } from '@/components/home/FinalCTA'
import { FAQ } from '@/components/home/FAQ'
import { cctvCopy, cctvFAQs } from '@/lib/content/copy/cctv'
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/content/site'
import { cn } from '@/lib/utils'

export const metadata = {
  title: {
    absolute: 'CCTV Camera Installation in Kottayam, Kerala | Homes & Business | ITSolute',
  },
  description:
    'CCTV camera installation for homes and businesses in Kottayam and across Kerala — IP and HD cameras, mobile viewing, night vision, and recording. Free site survey, GST invoicing.',
  alternates: { canonical: `${SITE_URL}/cctv` },
  openGraph: {
    title:
      'CCTV Camera Installation in Kottayam, Kerala | Homes & Business | ITSolute',
    description:
      'CCTV camera installation for homes and businesses in Kottayam and across Kerala — IP and HD cameras, mobile viewing, night vision, and recording. Free site survey, GST invoicing.',
    url: `${SITE_URL}/cctv`,
  },
}

export default function CctvPage() {
  return (
    <>
      <PageHero
        eyebrow={cctvCopy.hero.eyebrow}
        headline={cctvCopy.hero.headline}
        sub={cctvCopy.hero.sub}
        primaryCta={{
          label: cctvCopy.hero.primaryCta,
          href: '/contact?service=cctv',
        }}
        secondaryCta={{
          label: cctvCopy.hero.secondaryCta,
          message: cctvCopy.hero.whatsappMessage,
        }}
      />

      {/* What we install */}
      <Section theme="light">
        <Container>
          <SectionHeader
            eyebrow={cctvCopy.install.eyebrow}
            headline={cctvCopy.install.headline}
          />
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {cctvCopy.install.items.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-6 transition-all hover:border-slate-300"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="h-8 w-8 text-[color:var(--color-electric)]"
                  />
                  <h3 className="text-lg font-medium tracking-tight text-[color:var(--color-ink)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Who we install for */}
      <Section theme="dark">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow={cctvCopy.who.eyebrow}
                headline={cctvCopy.who.headline}
                theme="dark"
              />
            </div>
            <ul className="lg:col-span-7 flex flex-col gap-3">
              {cctvCopy.who.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 rounded-lg border border-white/10 bg-white/[0.02] p-5"
                >
                  <ArrowRight
                    className="mt-1 h-5 w-5 shrink-0 text-[color:var(--color-accent)]"
                    strokeWidth={2}
                  />
                  <span className="text-base text-slate-200 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Why us */}
      <Section theme="cream">
        <Container>
          <SectionHeader
            eyebrow={cctvCopy.why.eyebrow}
            headline={cctvCopy.why.headline}
          />
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cctvCopy.why.points.map((p) => (
              <div key={p.title} className="flex flex-col gap-3">
                <Check
                  aria-hidden
                  className="h-7 w-7 text-[color:var(--color-electric)]"
                  strokeWidth={2}
                />
                <h3 className="text-lg md:text-xl font-medium tracking-tight text-[color:var(--color-ink)]">
                  {p.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section theme="dark">
        <Container>
          <SectionHeader
            eyebrow={cctvCopy.process.eyebrow}
            headline={cctvCopy.process.headline}
            theme="dark"
          />
          <ol className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-6">
            {cctvCopy.process.steps.map((step, i) => (
              <li key={step.index} className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-[color:var(--color-accent)] tracking-widest">
                    {step.index}
                  </span>
                  {i < cctvCopy.process.steps.length - 1 ? (
                    <span
                      aria-hidden
                      className="hidden md:block flex-1 h-px bg-gradient-to-r from-white/30 to-transparent"
                    />
                  ) : null}
                </div>
                <h3 className="text-xl md:text-2xl font-medium tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="text-base text-slate-300 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Typical setups */}
      <Section theme="light">
        <Container>
          <SectionHeader
            eyebrow={cctvCopy.tiers.eyebrow}
            headline={cctvCopy.tiers.headline}
          />
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {cctvCopy.tiers.items.map((tier) => (
              <div
                key={tier.title}
                className={cn(
                  'flex flex-col gap-5 rounded-lg border bg-white p-8',
                  tier.highlight
                    ? 'border-[color:var(--color-electric)] shadow-[0_0_0_1px_var(--color-electric)]'
                    : 'border-slate-200',
                )}
              >
                {tier.highlight ? (
                  <span className="self-start rounded-sm bg-[color:var(--color-electric)] px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                    Most common
                  </span>
                ) : null}
                <h3 className="text-2xl font-medium tracking-tight text-[color:var(--color-ink)]">
                  {tier.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-widest text-[color:var(--color-electric)]">
                  {tier.scope}
                </p>
                <p className="text-base text-slate-600 leading-relaxed">{tier.details}</p>
                <p className="mt-2 font-mono text-3xl md:text-4xl font-medium tracking-tight text-[color:var(--color-ink)]">
                  {tier.from}
                  <span className="ml-2 font-sans text-sm font-normal text-slate-500">
                    starting
                  </span>
                </p>
                <Button asChild className="mt-auto" variant={tier.highlight ? 'primary' : 'secondary'}>
                  <Link href="/contact?service=cctv">Request a site survey</Link>
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm text-slate-500 leading-relaxed">
            {cctvCopy.tiers.disclaimer}
          </p>
          <p className="mt-4 max-w-2xl text-sm text-slate-500 leading-relaxed">
            Securing the entrance as well? Pair your CCTV with{' '}
            <Link
              href="/entrance-automation/automatic-gates"
              className="text-[color:var(--color-electric)] hover:underline"
            >
              automatic gate installation
            </Link>{' '}
            or{' '}
            <Link
              href="/entrance-automation/boom-barriers"
              className="text-[color:var(--color-electric)] hover:underline"
            >
              boom barrier installation
            </Link>
            {' '}— one team wires the cameras, the gate and everything between them.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-slate-500 leading-relaxed">
            Cameras need stable WiFi.{' '}
            <Link
              href="/mesh-wifi/multi-floor-home"
              className="text-[color:var(--color-electric)] hover:underline"
            >
              See mesh WiFi for multi-floor homes
            </Link>
            , including coverage out to the sit-out and the gate.
          </p>
        </Container>
      </Section>

      {/* FAQ */}
      <FAQ
        eyebrow="CCTV FAQS"
        headline="Common questions before your site survey."
        faqs={cctvFAQs}
      />

      {/* Final CTA */}
      <FinalCTA
        headline={cctvCopy.finalCta.headline}
        sub={cctvCopy.finalCta.sub}
        primary={cctvCopy.finalCta.primary}
        secondary={cctvCopy.finalCta.secondary}
        whatsappMessage={cctvCopy.hero.whatsappMessage}
      />

      <Script
        id="cctv-service-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'CCTV Installation & Surveillance',
              description:
                'CCTV camera installation for homes and businesses in Kottayam and across Kerala — IP and HD cameras, recording, mobile viewing, and night vision.',
              slug: 'cctv',
              serviceType: 'CCTV Installation',
              priceRange: { low: '14000', high: '300000' },
            }),
          ),
        }}
      />
      <Script
        id="cctv-breadcrumb-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'CCTV', url: `${SITE_URL}/cctv` },
            ]),
          ),
        }}
      />
      <Script
        id="cctv-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(cctvFAQs)) }}
      />
    </>
  )
}
