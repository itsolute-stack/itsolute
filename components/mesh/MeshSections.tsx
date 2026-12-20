import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { LocalPhoto } from '@/components/shared/LocalPhoto'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { ExtenderChecker } from '@/components/mesh/ExtenderChecker'
import {
  BRAND_DISCLAIMER,
  DECO_MODELS,
  DECO_MODES,
  INSTALL_ONLY,
  ISP_GUIDE,
  DOUBLE_NAT,
  DIAGNOSE_STEPS,
  EXTENDER_UPGRADE_CREDIT,
  MESH_CHILD_LINKS,
  MESH_DISTRICT_LINKS,
  meshHub,
} from '@/lib/content/copy/meshWifi'

/** Brand disclaimer line, for any section that names a brand outside the package cards. */
export function BrandDisclaimer({ className }: { className?: string }) {
  return (
    <p className={className ?? 'mt-6 max-w-3xl text-xs leading-relaxed text-slate-400'}>
      {BRAND_DISCLAIMER}
    </p>
  )
}

/** Hub + two siblings + the four districts — every child page ends here. */
export function MeshRelatedPages({
  current,
  siblings,
}: {
  current: string
  siblings: readonly string[]
}) {
  const picks = MESH_CHILD_LINKS.filter((l) => siblings.includes(l.slug) && l.slug !== current)
  return (
    <Section theme="light" size="md">
      <Container>
        <SectionHeader eyebrow="MORE ON HOME WIFI" headline="Where to go next." />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/mesh-wifi"
            className="group flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-[color:var(--color-electric)]"
          >
            <span className="text-lg font-medium text-[color:var(--color-ink)]">
              Mesh WiFi installation
            </span>
            <span className="text-sm leading-relaxed text-slate-600">
              Packages, how it works and what it costs.
            </span>
            <ArrowRight
              aria-hidden
              className="mt-auto h-4 w-4 text-[color:var(--color-electric)] transition-transform group-hover:translate-x-1"
            />
          </Link>
          {picks.map((l) => (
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
        <MeshDistrictChips className="mt-8" />
      </Container>
    </Section>
  )
}

export function MeshDistrictChips({
  className,
  exclude,
}: {
  className?: string
  exclude?: string
}) {
  return (
    <div className={className}>
      <p className="font-mono text-xs tracking-wider text-slate-500 uppercase">By district</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {MESH_DISTRICT_LINKS.filter((d) => d.slug !== exclude).map((d) => (
          <Link
            key={d.slug}
            href={`/mesh-wifi/${d.slug}`}
            className="group inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[color:var(--color-ink)] transition-colors hover:border-[color:var(--color-electric)]"
          >
            <MapPin aria-hidden className="h-4 w-4 text-[color:var(--color-electric)]" />
            Mesh WiFi in {d.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------- Deco --------------------------------- */

export function DecoSections() {
  return (
    <>
      <Section theme="white">
        <Container>
          <SectionHeader
            eyebrow="DECO MODELS"
            headline="The M4 as standard. The rest on request."
          />
          <div className="mt-10 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 font-mono text-xs tracking-wider text-slate-500 uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3">
                    Model
                  </th>
                  <th scope="col" className="px-5 py-3">
                    WiFi
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Class
                  </th>
                  <th scope="col" className="px-5 py-3">
                    With us
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Price
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Suits
                  </th>
                </tr>
              </thead>
              <tbody>
                {DECO_MODELS.map((m, i) => (
                  <tr
                    key={m.model}
                    className={
                      i === 0
                        ? 'bg-[color:var(--color-surface-cream)]'
                        : 'border-t border-slate-200'
                    }
                  >
                    <th scope="row" className="px-5 py-4 font-medium text-[color:var(--color-ink)]">
                      {m.model}
                    </th>
                    <td className="px-5 py-4 text-slate-700">{m.wifi}</td>
                    <td className="px-5 py-4 font-mono text-slate-700">{m.cls}</td>
                    <td className="px-5 py-4 text-slate-700">{m.role}</td>
                    <td className="px-5 py-4 text-slate-700">{m.price}</td>
                    <td className="px-5 py-4 text-slate-700">{m.suits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-500">
            Upgrade models are quoted on request. Ports, guest networks, parental controls and
            Ethernet backhaul vary by model — we confirm what yours has before ordering. Coverage is
            sized by floors and walls at the house, not by the figure on the box.
          </p>
          <BrandDisclaimer />
        </Container>
      </Section>

      <Section theme="light" size="md">
        <Container>
          <SectionHeader eyebrow="ROUTER OR ACCESS POINT" headline="Which mode, and why." />
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {DECO_MODES.map((m) => (
              <div key={m.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-medium text-[color:var(--color-ink)]">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section theme="cream" size="md">
        <Container>
          <div className="max-w-3xl">
            <SectionHeader eyebrow={INSTALL_ONLY.eyebrow} headline={INSTALL_ONLY.headline} />
            <p className="mt-6 text-base leading-relaxed text-slate-700 md:text-lg">
              {INSTALL_ONLY.body}
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}

/* ------------------------------ Extender ------------------------------- */

export function ExtenderSections() {
  return (
    <>
      <Section theme="white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeader eyebrow="THREE QUESTIONS" headline="Extender or mesh?" />
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                An extender fixes one weak room in a small house. Answer all three — if any is a no,
                you need mesh.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ExtenderChecker />
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="light" size="md">
        <Container>
          <SectionHeader
            eyebrow={meshHub.extenderVsMesh.eyebrow}
            headline={meshHub.extenderVsMesh.headline}
          />
          <CompareTable />
        </Container>
      </Section>

      {EXTENDER_UPGRADE_CREDIT ? (
        <Section theme="cream" size="md">
          <Container>
            <div className="max-w-3xl">
              <SectionHeader
                eyebrow={EXTENDER_UPGRADE_CREDIT.eyebrow}
                headline={EXTENDER_UPGRADE_CREDIT.headline}
              />
              <p className="mt-6 text-base leading-relaxed text-slate-700 md:text-lg">
                {EXTENDER_UPGRADE_CREDIT.body}
              </p>
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  )
}

export function CompareTable() {
  return (
    <div className="mt-10 overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-slate-50 font-mono text-xs tracking-wider text-slate-500 uppercase">
          <tr>
            <th scope="col" className="px-5 py-3">
              <span className="sr-only">Compared on</span>
            </th>
            <th scope="col" className="px-5 py-3">
              Extender
            </th>
            <th scope="col" className="px-5 py-3">
              Mesh
            </th>
          </tr>
        </thead>
        <tbody>
          {meshHub.extenderVsMesh.rows.map((r) => (
            <tr key={r.label} className="border-t border-slate-200">
              <th scope="row" className="px-5 py-4 font-medium text-[color:var(--color-ink)]">
                {r.label}
              </th>
              <td className="px-5 py-4 leading-relaxed text-slate-700">{r.extender}</td>
              <td className="px-5 py-4 leading-relaxed text-slate-700">{r.mesh}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* -------------------------------- ISPs --------------------------------- */

export function IspSections() {
  return (
    <>
      <Section theme="white">
        <Container>
          <SectionHeader eyebrow="BY PROVIDER" headline="How we set it up with your ISP." />
          <Accordion type="single" collapsible className="mt-10 max-w-3xl">
            {ISP_GUIDE.map((g) => (
              <AccordionItem key={g.isp} value={g.isp}>
                <AccordionTrigger className="text-left text-base font-medium">
                  {g.isp}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-slate-700">
                  {g.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-500">{DOUBLE_NAT.note}</p>
          <BrandDisclaimer />
        </Container>
      </Section>
      <Section theme="cream" size="md">
        <Container>
          <div className="max-w-3xl">
            <SectionHeader eyebrow={DOUBLE_NAT.eyebrow} headline={DOUBLE_NAT.headline} />
            <p className="mt-6 text-base leading-relaxed text-slate-700 md:text-lg">
              {DOUBLE_NAT.body}
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}

/* ----------------------------- Multi-floor ----------------------------- */

export function MultiFloorSections() {
  return (
    <Section theme="white" size="md">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="OUTSIDE THE WALLS"
              headline="The sit-out, the terrace, the cameras."
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Indoor units are built for indoors. A unit near a door reaches part of the sit-out;
              the garden, the gate and the terrace need an outdoor unit on selected models, priced
              once we know the house. And if there are cameras out there, they need that coverage
              more than anyone sitting on the verandah does.
            </p>
            <Link
              href="/cctv"
              className="group mt-6 inline-flex items-center gap-2 text-base font-medium text-[color:var(--color-electric)] hover:underline"
            >
              Cameras that need stable WiFi? See CCTV installation
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <LocalPhoto
              src="/images/mesh-wifi/sitout-coverage.jpg"
              alt="Man on a laptop video call in the covered sit-out of a Kerala home while it rains"
              intent="The sit-out of a two-storey Kerala house in the evening, chairs out, a mesh unit visible just inside the door"
              sizes="(max-width: 1024px) 100vw, 50vw"
              fallbackAspect="aspect-[16/9]"
              className="rounded-lg"
            />
          </div>
        </div>
      </Container>
    </Section>
  )
}

/* ------------------------------ Dead zone ------------------------------ */

export function DiagnoseSection() {
  return (
    <Section theme="white">
      <Container>
        <SectionHeader eyebrow="TWO-MINUTE CHECK" headline="Is it the plan, or the WiFi?" />
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {DIAGNOSE_STEPS.map((s, i) => (
            <li
              key={s.title}
              className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-6"
            >
              <span className="font-mono text-xs text-slate-500">0{i + 1}</span>
              <h3 className="text-lg font-medium text-[color:var(--color-ink)]">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
