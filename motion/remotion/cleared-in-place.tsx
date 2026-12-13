import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame } from 'remotion'

// Clearing through a signal: Clear changes one value in the environment, it travels into the
// scroll view, and each part empties its own state in place. Identity and offset never move.
const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', PALE = '#f1d6dd'
const FPS = 30, DUR = 210
const ease = Easing.inOut(Easing.cubic)
const seg = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })

const T: React.FC<{ x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode }> =
  ({ x, y, s = 28, c = INK, w = 500, a = 'middle', o = 1, children }) => (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} opacity={o} fontFamily="Inter, sans-serif">{children}</text>
  )

const VX = 470, VY = 50, VW = 440, VH = 400
const PARTS = ['text box', 'ordering', 'ticks'] as const

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  const press = seg(f, 24, 32) * (1 - seg(f, 40, 48))
  const p1 = seg(f, 34, 62) // packet: Clear -> scroll view
  const fan = seg(f, 62, 76) // the value reaches each part
  const empty = (i: number) => seg(f, 72 + i * 6, 88 + i * 6) * (1 - seg(f, 168 + i * 8, 190 + i * 8))
  const typing = seg(f, 166, 206)

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        {/* Clear */}
        <rect x={70} y={212} width={200} height={76} rx={38} fill={press > 0.01 ? ACC : BG} fillOpacity={press > 0.01 ? press : 1} stroke={ACC} strokeWidth={3} />
        <T x={170} y={261} s={30} w={600} c={press > 0.5 ? BG : ACC}>Clear</T>

        {/* Clear -> scroll view, through the environment */}
        <line x1={278} y1={250} x2={446} y2={250} stroke={ACC} strokeWidth={4} strokeLinecap="round" />
        <polygon points={`${464},250 ${448},240 ${448},260`} fill={ACC} />
        <T x={362} y={222} s={24} c={MUT}>one value</T>
        <T x={362} y={296} s={24} c={MUT}>changes</T>
        <circle cx={284 + p1 * 170} cy={250} r={11} fill={ACC} opacity={p1 > 0 && p1 < 1 ? 1 : 0} />

        {/* the scroll view, scrolled part-way down, never moved */}
        <defs>
          <clipPath id="vp"><rect x={VX + 3} y={VY + 3} width={VW - 6} height={VH - 6} rx={16} /></clipPath>
        </defs>
        <g clipPath="url(#vp)">
          {[VY - 78, VY + 378].map((y, k) => (
            <g key={y}>
              <rect x={VX + 70} y={y} width={VW - 96} height={100} rx={12} fill={BG} stroke={MUT} strokeWidth={2.5} />
              <T x={VX + 92} y={k ? y + 34 : y + 86} a="start" s={24} c={MUT}>{k ? 7 : 3}</T>
            </g>
          ))}
        </g>
        <rect x={VX} y={VY} width={VW} height={VH} rx={18} fill="none" stroke={INK} strokeWidth={3} />
        {PARTS.map((name, i) => {
          const y = VY + 36 + i * 114
          const e = empty(i)
          return (
            <g key={name}>
              <rect x={VX + 70} y={y} width={VW - 96} height={100} rx={12} fill={BG} stroke={e > 0.5 ? ACC : MUT} strokeWidth={2.5} />
              <T x={VX + 92} y={y + 38} a="start" s={26} c={MUT}>{`${i + 4}  ${name}`}</T>
              <rect x={VX + 92} y={y + 58} width={(VW - 150) * (1 - e) * (0.6 + i * 0.15)} height={20} rx={6} fill={ACC} />
              {/* the branch from the entry point to the part */}
              <line x1={VX + 6} y1={250} x2={VX + 62} y2={y + 50} stroke={ACC} strokeWidth={3} strokeLinecap="round" opacity={0.25 + 0.75 * fan * (1 - typing)} />
              <circle cx={VX + 6 + 56 * fan} cy={250 + (y + 50 - 250) * fan} r={8} fill={ACC} opacity={fan > 0 && fan < 1 ? 1 : 0} />
            </g>
          )
        })}

        {/* readout */}
        <T x={980} y={110} a="start" s={28} c={MUT}>scroll offset</T>
        <T x={980} y={160} a="start" s={40} w={600}>300 pt</T>
        <T x={980} y={250} a="start" s={28} c={MUT}>identity</T>
        <T x={980} y={296} a="start" s={32} w={600}>unchanged</T>
        <T x={980} y={400} a="start" s={28} c={ACC} o={seg(f, 92, 104) * (1 - seg(f, 160, 170))}>each part empties itself</T>
        <T x={980} y={400} a="start" s={28} c={MUT} o={seg(f, 172, 182) * (1 - seg(f, 198, 206))}>answer again, same place</T>
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => (
  <Composition id="cleared-in-place" component={Clip} width={1440} height={500} fps={FPS} durationInFrames={DUR} />
))
