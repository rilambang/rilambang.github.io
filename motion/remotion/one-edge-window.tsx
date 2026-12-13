import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame } from 'remotion'

// Five rows of follow-ups on a time axis and a period window that slides to an earlier month
// and back. Ringed: each row's latest follow-up on or before the window's end (the snapshot).
// Filled: follow-ups inside the window (the log). The first count barely notices the window.
const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', PALE = '#f1d6dd'
const FPS = 30, DUR = 240
const ease = Easing.inOut(Easing.cubic)
const seg = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })

const T: React.FC<{ x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode }> =
  ({ x, y, s = 28, c = INK, w = 500, a = 'middle', o = 1, children }) => (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} opacity={o} fontFamily="Inter, sans-serif">{children}</text>
  )

const ROWS: [string, number[]][] = [
  ['A', [300, 420, 880]],
  ['B', [340, 700]],
  ['C', [420, 760, 940]],
  ['D', [380, 560]],
  ['E', [300, 720, 960]],
]
const WIN = 160, LATE = 820, EARLY = 480

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  const x0 = LATE + (EARLY - LATE) * (seg(f, 30, 80) - seg(f, 125, 165))
  const x1 = x0 + WIN
  let snap = 0, inside = 0
  ROWS.forEach(([, d]) => {
    if (d.some((x) => x <= x1)) snap++
    if (d.some((x) => x >= x0 && x <= x1)) inside++
  })

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        {/* the period */}
        <rect x={x0} y={54} width={WIN} height={316} rx={12} fill={PALE} fillOpacity={0.7} stroke={ACC} strokeWidth={3} />
        <T x={x0 + WIN / 2} y={40} s={26} c={ACC} w={600}>period</T>
        <T x={x0} y={420} s={24} c={MUT}>from</T>
        <T x={x1} y={420} s={24} c={MUT}>to</T>

        {/* time axis */}
        <line x1={270} y1={384} x2={1000} y2={384} stroke={MUT} strokeWidth={3} strokeLinecap="round" />
        <polygon points="1018,384 1002,376 1002,392" fill={MUT} />
        <T x={1018} y={460} s={24} c={MUT} a="end">time</T>

        {ROWS.map(([name, dots], r) => {
          const y = 94 + r * 64
          const latest = Math.max(...dots.filter((x) => x <= x1))
          const counted = dots.some((x) => x >= x0 && x <= x1)
          return (
            <g key={name}>
              <T x={226} y={y + 9} s={28} w={600} c={counted ? ACC : INK}>{name}</T>
              <line x1={270} y1={y} x2={1000} y2={y} stroke={PALE} strokeWidth={2} />
              {dots.map((x) => {
                const inWin = x >= x0 && x <= x1
                return <circle key={x} cx={x} cy={y} r={11} fill={inWin ? ACC : BG} stroke={inWin ? ACC : MUT} strokeWidth={3} />
              })}
              <circle cx={latest} cy={y} r={21} fill="none" stroke={INK} strokeWidth={3} />
            </g>
          )
        })}

        {/* the two counts */}
        <circle cx={1080} cy={92} r={18} fill="none" stroke={INK} strokeWidth={3} />
        <T x={1112} y={84} a="start" s={24} c={MUT}>latest on or before the end</T>
        <T x={1112} y={130} a="start" s={40} w={600}>{`${snap} of 5`}</T>
        <circle cx={1080} cy={232} r={11} fill={ACC} />
        <T x={1112} y={224} a="start" s={24} c={MUT}>touched inside the period</T>
        <T x={1112} y={270} a="start" s={40} w={600} c={ACC}>{`${inside} of 5`}</T>
        <T x={1064} y={362} a="start" s={26} c={INK}>same rows,</T>
        <T x={1064} y={400} a="start" s={26} c={INK}>two questions</T>
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => (
  <Composition id="one-edge-window" component={Clip} width={1440} height={500} fps={FPS} durationInFrames={DUR} />
))
