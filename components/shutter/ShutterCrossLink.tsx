import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'

/**
 * Shown on the roller-gate pages, which spend a paragraph explaining that a
 * roller gate is not a rolling shutter. People land there having searched for
 * the shutter, so the clarification ends with somewhere to go rather than a
 * dead end.
 */
export function ShutterCrossLink() {
  return (
    <Section theme="cream" size="md">
      <Container>
        <div className="flex max-w-3xl flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base leading-relaxed text-[color:var(--color-ink)]">
            Looking for a motorised <strong className="font-medium">rolling shutter</strong>{' '}
            rather than a gate? That is a different product, and we automate those too.
          </p>
          <Link
            href="/shutter-automation"
            className="group inline-flex shrink-0 items-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-medium text-[color:var(--color-ink)] transition-colors hover:border-[color:var(--color-electric)]"
          >
            Rolling shutter automation
            <ArrowRight
              aria-hidden
              className="h-4 w-4 text-[color:var(--color-electric)] transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </Section>
  )
}
