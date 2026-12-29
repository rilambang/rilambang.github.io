import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame, useVideoConfig } from 'remotion'

const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', HOT = '#f6d9e1'

const seg = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })

const T: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; w?: number; children: React.ReactNode }> =
  ({ x, y, s = 28, c = INK, o = 1, w = 500, children }) => (
    <text x={x} y={y} textAnchor="middle" fill={c} opacity={o} fontFamily="Inter, sans-serif" fontSize={s} fontWeight={w}>{children}</text>
  )
const Arrow: React.FC<{ x1: number; x2: number; y: number }> = ({ x1, x2, y }) => (
  <g>
    <line x1={x1} y1={y} x2={x2 - 12} y2={y} stroke={MUT} strokeWidth={4} strokeLinecap="round" />
    <polygon points={`${x2},${y} ${x2 - 18},${y - 9} ${x2 - 18},${y + 9}`} fill={MUT} />
  </g>
)
// fixed specks; each drifts on a whole number of cycles, so the loop closes on itself
const DUST = [[95, 150, 9], [150, 255, 6], [190, 135, 7], [345, 145, 8], [405, 220, 6], [380, 300, 9], [120, 330, 7], [425, 130, 6], [330, 350, 6], [165, 200, 5]]

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const p = f / (durationInFrames - 1)
  const back = 1 - seg(p, 0.88, 0.98)
  const dust = seg(p, 0.22, 0.36) * back
  const score = seg(p, 0.36, 0.54) * back
  const wave = (n: number, ph: number) => Math.sin(2 * Math.PI * (p * n + ph))
  const go = (a: number, b: number, x1: number, x2: number) => {
    const k = seg(p, a, b)
    return k > 0 && k < 1 ? <circle cx={x1 + (x2 - x1) * k} cy={250} r={12} fill={ACC} stroke={BG} strokeWidth={3} /> : null
  }
  const mx = 640 + 240 * score
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        <T x={260} y={62} c={MUT}>the scene</T>
        <rect x={60} y={90} width={400} height={300} rx={16} fill={BG} stroke={INK} strokeWidth={3} />
        <line x1={80} y1={345} x2={440} y2={345} stroke={MUT} strokeWidth={3} />
        <circle cx={260} cy={190} r={34} fill={HOT} stroke={INK} strokeWidth={3} />
        <circle cx={249} cy={186} r={4} fill={INK} /><circle cx={271} cy={186} r={4} fill={INK} />
        <rect x={222} y={230} width={76} height={115} rx={18} fill={HOT} stroke={INK} strokeWidth={3} />
        <g opacity={dust}>
          {DUST.map(([x, y, r], i) => (
            <circle key={i} cx={x + 14 * wave(2, i * 0.17)} cy={y + 10 * wave(1, i * 0.23)} r={r} fill={ACC} />
          ))}
        </g>
        <T x={260} y={440} c={ACC} o={dust}>dust added</T>

        <Arrow x1={460} x2={580} y={250} />
        {go(0.06, 0.18, 460, 580)}{go(0.3, 0.42, 460, 580)}

        <T x={760} y={62} c={MUT}>the motion check</T>
        <rect x={580} y={130} width={360} height={240} rx={16} fill={BG} stroke={INK} strokeWidth={3} />
        <T x={640} y={200} c={score < 0.5 ? ACC : MUT} w={score < 0.5 ? 700 : 500}>fail</T>
        <T x={880} y={200} c={score > 0.5 ? ACC : MUT} w={score > 0.5 ? 700 : 500}>pass</T>
        <line x1={640} y1={270} x2={880} y2={270} stroke={MUT} strokeWidth={6} strokeLinecap="round" />
        <line x1={760} y1={246} x2={760} y2={294} stroke={INK} strokeWidth={3} strokeDasharray="6 5" />
        <circle cx={mx} cy={270} r={19} fill={ACC} stroke={BG} strokeWidth={4} />
        <T x={760} y={340} c={MUT} s={24}>scores motion</T>
        <T x={760} y={440} c={ACC} o={score}>now it passes</T>

        <Arrow x1={940} x2={1060} y={250} />
        {go(0.52, 0.64, 940, 1060)}

        <T x={1220} y={62} c={MUT}>the explanation</T>
        <rect x={1060} y={130} width={320} height={240} rx={16} fill={BG} stroke={INK} strokeWidth={3} />
        {[190, 230, 270, 310].map((y, i) => (
          <line key={y} x1={1100} y1={y} x2={i === 3 ? 1240 : 1340} y2={y} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        ))}
        <T x={1220} y={440} o={seg(p, 0.6, 0.67) * back}>exactly as clear as before</T>
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => <Composition id="gate-dust" component={Clip} width={1440} height={500} fps={30} durationInFrames={210} />)
