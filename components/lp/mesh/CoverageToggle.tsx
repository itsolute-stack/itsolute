'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * "Router only" vs "With mesh", on a two-storey house in cross-section.
 *
 * Illustrative only: shading for strong / weak / no signal, and no figures —
 * no distances, speeds or square feet. Coverage figures depend on the house.
 */

const STRONG = 'var(--color-electric)'

function Room({
  x,
  y,
  w,
  h,
  level,
  name,
}: {
  x: number
  y: number
  w: number
  h: number
  level: 'strong' | 'weak' | 'none'
  name: string
}) {
  const fill = level === 'strong' ? STRONG : level === 'weak' ? '#f59e0b' : '#94a3b8'
  const opacity = level === 'strong' ? 0.22 : level === 'weak' ? 0.2 : 0.12
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} fillOpacity={opacity} />
      <text x={x + w / 2} y={y + 26} textAnchor="middle" fontSize="13" fill="#334155">
        {name}
      </text>
      <text
        x={x + w / 2}
        y={y + h - 14}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill={level === 'strong' ? '#1d4ed8' : level === 'weak' ? '#b45309' : '#64748b'}
      >
        {level === 'strong' ? 'Strong' : level === 'weak' ? 'Weak' : 'No signal'}
      </text>
    </g>
  )
}

function Unit({ x, y, router = false }: { x: number; y: number; router?: boolean }) {
  return router ? (
    <g aria-hidden>
      <rect x={x - 14} y={y - 8} width="28" height="12" rx="3" fill="#0f172a" />
      <line x1={x - 8} y1={y - 8} x2={x - 11} y2={y - 20} stroke="#0f172a" strokeWidth="2" />
      <line x1={x + 8} y1={y - 8} x2={x + 11} y2={y - 20} stroke="#0f172a" strokeWidth="2" />
    </g>
  ) : (
    <g aria-hidden>
      <rect
        x={x - 9}
        y={y - 18}
        width="18"
        height="22"
        rx="5"
        fill="#ffffff"
        stroke="#0f172a"
        strokeWidth="2"
      />
      <circle cx={x} cy={y - 4} r="2.5" fill={STRONG} />
    </g>
  )
}

export function CoverageToggle() {
  const [mesh, setMesh] = useState(false)

  const ground = mesh
    ? (['strong', 'strong', 'strong'] as const)
    : (['strong', 'strong', 'weak'] as const)
  const upper = mesh
    ? (['strong', 'strong', 'strong'] as const)
    : (['weak', 'none', 'none'] as const)

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 md:p-6">
      <div
        role="group"
        aria-label="Coverage view"
        className="inline-flex rounded-md border border-slate-300 p-1"
      >
        {[
          { v: false, l: 'Router only' },
          { v: true, l: 'With mesh' },
        ].map((o) => (
          <button
            key={o.l}
            type="button"
            aria-pressed={mesh === o.v}
            onClick={() => setMesh(o.v)}
            className={cn(
              'min-h-10 rounded px-4 text-sm font-medium transition-colors',
              mesh === o.v
                ? 'bg-[color:var(--color-ink)] text-white'
                : 'text-[color:var(--color-ink)] hover:bg-slate-100',
            )}
          >
            {o.l}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={
          mesh
            ? 'Illustration: with a mesh unit on each floor, every room on both floors has strong WiFi.'
            : 'Illustration: with only the router downstairs, the far ground-floor room is weak and most of the upper floor has little or no WiFi.'
        }
        className="mt-5 h-auto w-full"
      >
        {/* roof */}
        <polygon points="40,70 320,10 600,70" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
        {/* upper floor rooms */}
        <Room x={50} y={70} w={180} h={130} level={upper[0]} name="Stair landing" />
        <Room x={230} y={70} w={180} h={130} level={upper[1]} name="Bedroom" />
        <Room x={410} y={70} w={180} h={130} level={upper[2]} name="Bedroom" />
        {/* ground floor rooms */}
        <Room x={50} y={210} w={180} h={130} level={ground[0]} name="Living" />
        <Room x={230} y={210} w={180} h={130} level={ground[1]} name="Dining" />
        <Room x={410} y={210} w={180} h={130} level={ground[2]} name="Back room" />
        {/* slab + walls */}
        <rect x="50" y="200" width="540" height="10" fill="#64748b" />
        <rect x="50" y="70" width="540" height="270" fill="none" stroke="#0f172a" strokeWidth="3" />
        {[230, 410].map((x) => (
          <g key={x}>
            <line x1={x} y1="70" x2={x} y2="200" stroke="#0f172a" strokeWidth="3" />
            <line x1={x} y1="210" x2={x} y2="340" stroke="#0f172a" strokeWidth="3" />
          </g>
        ))}
        <line x1="20" y1="340" x2="620" y2="340" stroke="#0f172a" strokeWidth="3" />
        <text x="140" y="356" textAnchor="middle" fontSize="11" fill="#475569">
          Router by the front door
        </text>
        <Unit x={110} y={318} router />
        {mesh ? (
          <>
            <Unit x={320} y={178} />
            <Unit x={500} y={318} />
          </>
        ) : null}
      </svg>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        An illustration, not a measurement. How far WiFi reaches depends on the walls, slabs and
        layout of each house.
      </p>
    </div>
  )
}
