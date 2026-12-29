import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame, useVideoConfig } from 'remotion'

const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', HOT = '#f6d9e1'

const seg = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })

const T: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; w?: number; children: React.ReactNode }> =
  ({ x, y, s = 28, c = INK, o = 1, w = 500, children }) => (
    <text x={x} y={y} textAnchor="middle" fill={c} opacity={o} fontFamily="Inter, sans-serif" fontSize={s} fontWeight={w}>{children}</text>
  )
const Arrow: React.FC<{ x1: number; x2: number; y: number; c?: string; o?: number }> = ({ x1, x2, y, c = MUT, o = 1 }) => {
  const d = Math.sign(x2 - x1)
  return (
    <g opacity={o}>
      <line x1={x1} y1={y} x2={x2 - 12 * d} y2={y} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <polygon points={`${x2},${y} ${x2 - 18 * d},${y - 9} ${x2 - 18 * d},${y + 9}`} fill={c} />
    </g>
  )
}
const Chip: React.FC<{ x: number; y: number; label: string; hot?: boolean }> = ({ x, y, label, hot }) => (
  <g>
    <rect x={x - 46} y={y - 24} width={92} height={48} rx={10} fill={hot ? ACC : BG} stroke={hot ? ACC : INK} strokeWidth={3} />
    <T x={x} y={y + 9} s={26} c={hot ? BG : INK}>{label}</T>
  </g>
)

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = f / (durationInFrames - 1)
  const back = 1 - seg(p, 0.9, 0.99)
  const Y1 = 160, Y2 = 370
  const ask1 = seg(p, 0.03, 0.15), ans1 = seg(p, 0.18, 0.32)
  const ask2 = seg(p, 0.34, 0.46), ans2 = seg(p, 0.49, 0.6)
  const dot = (k: number, y: number) =>
    k > 0 && k < 1 ? <circle cx={400 + 240 * k} cy={y} r={12} fill={ACC} stroke={BG} strokeWidth={3} /> : null
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        <T x={225} y={56} c={MUT}>token scope</T>
        <T x={760} y={56} c={MUT}>private sheet</T>
        <T x={1230} y={56} c={MUT}>import</T>
        {([[Y1, 'spreadsheets.readonly'], [Y2, 'drive.readonly']] as const).map(([y, l]) => (
          <g key={l}>
            <rect x={50} y={y - 50} width={350} height={100} rx={12} fill={BG} stroke={INK} strokeWidth={3} />
            <T x={225} y={y + 10}>{l}</T>
            <Arrow x1={400} x2={640} y={y - 28} />
          </g>
        ))}
        {dot(ask1, Y1 - 28)}{dot(ask2, Y2 - 28)}

        <rect x={640} y={90} width={240} height={350} rx={16} fill={BG} stroke={INK} strokeWidth={3} />
        <T x={760} y={256}>CSV export</T>
        <T x={760} y={292} c={MUT} s={24}>the URL</T>

        <Arrow x1={640} x2={400} y={Y1 + 32} c={ACC} o={seg(p, 0.16, 0.2) * back} />
        <g opacity={seg(p, 0.16, 0.19) * back}><Chip x={594 - 74 * ans1} y={Y1 + 32} label="401" hot /></g>

        <Arrow x1={880} x2={1060} y={Y2} />
        <g opacity={seg(p, 0.47, 0.5) * (1 - seg(p, 0.6, 0.63))}><Chip x={926 + 88 * ans2} y={Y2} label="CSV" /></g>

        <rect x={1060} y={90} width={340} height={350} rx={16} fill={BG} stroke={INK} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => {
          const y = 122 + i * 50, k = seg(p, 0.56 + i * 0.015, 0.6 + i * 0.015) * back
          return (
            <g key={i}>
              <rect x={1090} y={y} width={280} height={36} rx={8} fill={BG} stroke={MUT} strokeWidth={2} strokeDasharray="8 6" />
              <g opacity={k}>
                <rect x={1090} y={y} width={280} height={36} rx={8} fill={HOT} stroke={INK} strokeWidth={2} />
                <line x1={1108} y1={y + 18} x2={1200} y2={y + 18} stroke={INK} strokeWidth={5} strokeLinecap="round" />
                <line x1={1222} y1={y + 18} x2={1346} y2={y + 18} stroke={MUT} strokeWidth={5} strokeLinecap="round" />
              </g>
            </g>
          )
        })}
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => <Composition id="scope-export" component={Clip} width={1440} height={500} fps={30} durationInFrames={210} />)
