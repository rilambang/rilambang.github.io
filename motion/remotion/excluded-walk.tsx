import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame, useVideoConfig } from 'remotion'

const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', HOT = '#f6d9e1'
const COLS = 28, ROWS = 3

const seg = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })
const lin = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

const T: React.FC<{ x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle'; o?: number; w?: number; children: React.ReactNode }> =
  ({ x, y, s = 28, c = INK, a = 'middle', o = 1, w = 500, children }) => (
    <text x={x} y={y} textAnchor={a} fill={c} opacity={o} fontFamily="Inter, sans-serif" fontSize={s} fontWeight={w}>{children}</text>
  )
const Box: React.FC<{ x: number; y: number; w: number; h: number; label?: string; hot?: number }> = ({ x, y, w, h, label, hot = 0 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={12} fill={BG} stroke={INK} strokeWidth={3} />
    <rect x={x} y={y} width={w} height={h} rx={12} fill={HOT} stroke={ACC} strokeWidth={4} opacity={hot} />
    {label && <T x={x + w / 2} y={y + h / 2 + 10}>{label}</T>}
  </g>
)
const Arrow: React.FC<{ x1: number; x2: number; y: number }> = ({ x1, x2, y }) => (
  <g>
    <line x1={x1} y1={y} x2={x2 - 12} y2={y} stroke={MUT} strokeWidth={4} strokeLinecap="round" />
    <polygon points={`${x2},${y} ${x2 - 18},${y - 9} ${x2 - 18},${y + 9}`} fill={MUT} />
  </g>
)

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = f / (durationInFrames - 1)
  const back = 1 - seg(p, 0.92, 1)
  const Y1 = 140, Y2 = 370
  // both walkers leave together; the top one goes on through every tile in build/
  const src = lin(p, 0.05, 0.12), tst = lin(p, 0.14, 0.2)
  const walked = lin(p, 0.24, 0.86) * COLS * ROWS
  const done = seg(p, 0.24, 0.29) * back
  const start = lin(p, 0.01, 0.06)
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        <T x={50} y={52} a="start" c={ACC} w={700}>exclude: build</T>
        <T x={50} y={282} a="start" c={ACC} w={700}>include: App, Tests</T>
        {[Y1, Y2].map((y) => (
          <g key={y}>
            <Box x={50} y={y - 50} w={150} h={100} label="linter" />
            <Arrow x1={200} x2={270} y={y} />
            {start > 0 && start < 1 && <circle cx={200 + 70 * start} cy={y} r={12} fill={ACC} stroke={BG} strokeWidth={3} />}
            <Box x={270} y={y - 50} w={130} h={100} label="App" hot={src * back} />
            <Arrow x1={400} x2={440} y={y} />
            <Box x={440} y={y - 50} w={130} h={100} label="Tests" hot={tst * back} />
            <Arrow x1={570} x2={640} y={y} />
          </g>
        ))}
        <rect x={640} y={Y1 - 66} width={750} height={132} rx={14} fill={BG} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const c = Math.floor(i / ROWS), r = i % ROWS
          const k = Math.max(0, Math.min(1, walked - i)) * back
          const x = 659 + c * 25.6, y = Y1 - 49 + r * 36
          return (
            <g key={i}>
              <rect x={x} y={y} width={19} height={26} rx={4} fill={BG} stroke={MUT} strokeWidth={2} />
              <rect x={x} y={y} width={19} height={26} rx={4} fill={ACC} opacity={k} />
            </g>
          )
        })}
        <T x={1015} y={52} c={MUT}>build/, excluded and still walked</T>
        <T x={1015} y={246} c={ACC} o={seg(p, 0.32, 0.4) * back}>still walking...</T>
        <Box x={640} y={Y2 - 50} w={220} h={100} />
        <g opacity={done}>
          <Box x={640} y={Y2 - 50} w={220} h={100} hot={1} />
          <path d={`M684 ${Y2} l12 13 l24 -28`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <T x={780} y={Y2 + 10}>done</T>
        </g>
        <T x={1130} y={Y2 + 10} c={MUT} o={done}>same findings, no walk</T>
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => <Composition id="excluded-walk" component={Clip} width={1440} height={500} fps={30} durationInFrames={210} />)
