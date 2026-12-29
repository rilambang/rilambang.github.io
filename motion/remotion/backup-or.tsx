import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame, useVideoConfig } from 'remotion'

const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', HOT = '#f6d9e1'

const seg = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })

const T: React.FC<{ x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle'; o?: number; w?: number; mono?: boolean; children: React.ReactNode }> =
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
const Arrow: React.FC<{ x1: number; x2: number; y: number; o?: number }> = ({ x1, x2, y, o = 1 }) => (
  <g opacity={o}>
    <line x1={x1} y1={y} x2={x2 - 12} y2={y} stroke={MUT} strokeWidth={4} strokeLinecap="round" />
    <polygon points={`${x2},${y} ${x2 - 18},${y - 9} ${x2 - 18},${y + 9}`} fill={MUT} />
  </g>
)
const Cross: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={20} fill={BG} stroke={ACC} strokeWidth={3} />
    <path d={`M${x - 8} ${y - 8} l16 16 M${x + 8} ${y - 8} l-16 16`} stroke={ACC} strokeWidth={5} strokeLinecap="round" />
  </g>
)

const STEPS: [string, number, number][] = [['dump', 50, 130], ['check', 230, 130], ['delete oldest', 410, 210]]
const LOGX = 670, LOGW = 270, SX = 1010, SW = 42, GAP = 54

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = f / (durationInFrames - 1)
  const back = 1 - seg(p, 0.9, 0.99)
  const on = (a: number) => seg(p, a, a + 0.05) * back
  const Y1 = 135, Y2 = 345
  const dot = (e: number[], a: number, b: number) => {
    const k = seg(p, a, b)
    return k > 0 && k < 1 ? <circle cx={e[0] + (e[1] - e[0]) * k} cy={e[2]} r={12} fill={ACC} stroke={BG} strokeWidth={3} /> : null
  }
  // top shelf: the oldest good backup drops out, the rest move up, an empty one takes the last place
  const drop = seg(p, 0.42, 0.48), shift = seg(p, 0.47, 0.55)
  // bottom: the failure goes under the two steps that never run and up into the log
  const pts = [[115, Y2 + 45], [115, Y2 + 90], [805, Y2 + 90], [805, Y2 + 45]]
  const k = seg(p, 0.2, 0.46) * 780
  const pos = k < 45 ? [115, Y2 + 45 + k] : k < 735 ? [115 + (k - 45), Y2 + 90] : [805, Y2 + 90 - (k - 735)]
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        <T x={50} y={56} a="start" c={ACC} w={700}>run_once || log</T>
        <T x={50} y={272} a="start" c={ACC} w={700}>{'sh "$0" once || log'}</T>
        <T x={1187} y={56} c={MUT}>the seven backups kept</T>
        {[Y1, Y2].map((y, lane) => (
          <g key={y}>
            {STEPS.map(([l, x, w], i) => (
              <g key={l} opacity={lane === 1 && i > 0 ? 1 - 0.6 * on(0.2) : 1}>
                <Box x={x} y={y - 45} w={w} h={90} label={l}
                  hot={i === 0 ? on(0.1) : lane === 0 ? on(i === 1 ? 0.24 : 0.36) : 0} />
              </g>
            ))}
            <Arrow x1={180} x2={230} y={y} o={lane === 1 ? 1 - 0.6 * on(0.2) : 1} />
            <Arrow x1={360} x2={410} y={y} o={lane === 1 ? 1 - 0.6 * on(0.2) : 1} />
            <Arrow x1={620} x2={LOGX} y={y} o={lane === 1 ? 1 - 0.6 * on(0.2) : 1} />
            <Box x={LOGX} y={y - 45} w={LOGW} h={90} />
            <Cross x={180} y={y - 45} o={on(0.1)} />
          </g>
        ))}
        {dot([180, 230, Y1], 0.16, 0.24)}
        {dot([360, 410, Y1], 0.29, 0.36)}
        {dot([620, LOGX, Y1], 0.44, 0.52)}
        <g opacity={on(0.52)}><Box x={LOGX} y={Y1 - 45} w={LOGW} h={90} label="backup ok" hot={1} /></g>
        <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={ACC} strokeWidth={4} strokeLinejoin="round" />
        <polygon points={`805,${Y2 + 47} 796,${Y2 + 65} 814,${Y2 + 65}`} fill={ACC} />
        {k > 0 && k < 780 && <circle cx={pos[0]} cy={pos[1]} r={12} fill={ACC} stroke={BG} strokeWidth={3} />}
        <g opacity={on(0.45)}><Box x={LOGX} y={Y2 - 45} w={LOGW} h={90} label="FAIL dump" /></g>
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i}>
            {/* the moved shelf fades out while the full one fades in, so nothing slides back at the loop */}
            <g opacity={(i === 0 ? 1 - drop : 1) * back}
              transform={i === 0 ? `translate(0 ${drop * 40})` : `translate(${-GAP * shift} 0)`}>
              <rect x={SX + i * GAP} y={Y1 - 35} width={SW} height={70} rx={8} fill={INK} />
            </g>
            <rect x={SX + i * GAP} y={Y1 - 35} width={SW} height={70} rx={8} fill={INK} opacity={1 - back} />
            <rect x={SX + i * GAP} y={Y2 - 35} width={SW} height={70} rx={8} fill={INK} />
          </g>
        ))}
        <rect x={SX + 6 * GAP} y={Y1 - 35} width={SW} height={70} rx={8} fill={BG} stroke={ACC} strokeWidth={4} strokeDasharray="8 6" opacity={on(0.55)} />
        <T x={1187} y={Y1 + 84} c={ACC} o={on(0.56)}>a good one swapped for an empty</T>
        <T x={1187} y={Y2 + 84} o={on(0.5)}>all seven still good</T>
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => <Composition id="backup-or" component={Clip} width={1440} height={500} fps={30} durationInFrames={225} />)
