import React from 'react'
import { ACC, back, BG, INK, Mark, type Motion, MUT, on, PALE, seg, T } from './kit'

// One scene per motion. `parity` is the check that came before any screen; `payload` is
// the same numbers with the rows no longer travelling.
const motions: Motion[] = [
  {
    id: 'parity', sec: 9, title: 'Two copies, one hash each',
    draw: (p) => (
      <g>
        {([[80, 'the sheet'], [600, 'the app']] as const).map(([x, label]) => (
          <g key={label}>
            <rect x={x} y={140} width={400} height={380} rx={18} fill="none" stroke={INK} strokeWidth={3} />
            <T x={x + 200} y={124} c={MUT} s={34}>{label}</T>
          </g>
        ))}
        {Array.from({ length: 6 }, (_, i) => {
          const t = 0.03 + i * 0.055
          return (
            <g key={i}>
              {[80, 600].map((x) => (
                <g key={x} opacity={on(p, t)}>
                  <rect x={x + 30} y={170 + i * 56} width={340} height={44} rx={9} fill={BG} stroke={MUT} strokeWidth={2} />
                  <rect x={x + 44} y={180 + i * 56} width={136} height={24} rx={6} fill={PALE} />
                </g>
              ))}
              <g opacity={on(p, t + 0.05)}>
                <Mark x={540} y={192 + i * 56} ok o={1} />
              </g>
            </g>
          )
        })}
        <T x={540} y={584} s={38} w={600} o={on(p, 0.5)}>24,141 rows, hashed both sides</T>
        <T x={540} y={640} c={MUT} s={36} o={on(p, 0.62)}>0 only in the sheet · 0 only in the app · 0 changed</T>
        <T x={540} y={694} c={ACC} s={36} w={700} o={on(p, 0.74)}>revenue, to the rupiah</T>
      </g>
    ),
  },
  {
    id: 'payload', sec: 9, title: 'Same numbers, less to carry',
    draw: (p) => {
      const rows = Array.from({ length: 40 }, (_, i) => ({ x: 178 + (i % 5) * 146, y: 214 + Math.floor(i / 5) * 36 }))
      const gone = (1 - seg(p, 0.26, 0.44)) * back(p)
      const swap = seg(p, 0.42, 0.56)
      return (
        <g>
          <rect x={150} y={150} width={780} height={340} rx={18} fill="none" stroke={INK} strokeWidth={3} />
          {rows.map((r, i) => (
            <rect key={i} x={r.x} y={r.y} width={126} height={22} rx={6} fill={PALE} opacity={gone} />
          ))}
          <g opacity={swap * back(p)}>
            <rect x={200} y={290} width={680} height={90} rx={12} fill={PALE} stroke={ACC} strokeWidth={3} />
            <T x={540} y={348} s={38} w={600}>one row of totals</T>
          </g>
          <T x={540} y={560} s={44} w={650} o={1 - swap}>2.3 MB, every row on every page</T>
          <T x={540} y={560} c={ACC} s={44} w={700} o={swap * back(p)}>13 KB, totals only</T>
          <T x={540} y={622} c={MUT} s={36} o={1 - swap}>cold start: 75 s</T>
          <T x={540} y={622} c={INK} s={36} w={700} o={swap * back(p)}>cold start: 0.26 s</T>
          <T x={540} y={686} c={MUT} s={34} o={swap * back(p)}>the rows never leave the database</T>
        </g>
      )
    },
  },
]

export default motions
