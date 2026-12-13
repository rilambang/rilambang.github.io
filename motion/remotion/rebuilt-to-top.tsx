import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame } from 'remotion'

// Clearing through identity: Clear changes the answer area's identity, every view is rebuilt,
// and the scroll offset falls back to the top. Then the reader scrolls down and answers again.
const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', PALE = '#f1d6dd'
const FPS = 30, DUR = 210
const ease = Easing.inOut(Easing.cubic)
const seg = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })

const T: React.FC<{ x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode }> =
  ({ x, y, s = 28, c = INK, w = 500, a = 'middle', o = 1, children }) => (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} opacity={o} fontFamily="Inter, sans-serif">{children}</text>
  )

const Head: React.FC<{ x: number; y: number; dir: 'down' | 'left'; c: string }> = ({ x, y, dir, c }) => (
  <polygon points={dir === 'down' ? `${x},${y} ${x - 10},${y - 16} ${x + 10},${y - 16}` : `${x},${y} ${x + 16},${y - 10} ${x + 16},${y + 10}`} fill={c} />
)

const VX = 90, VY = 50, VW = 420, VH = 400, CARD = 104, OFF = 300

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  const press = seg(f, 24, 32) * (1 - seg(f, 40, 48))
  const p1 = seg(f, 34, 54) // packet: Clear -> identity
  const spin = seg(f, 54, 74) // identity changes
  const p2 = seg(f, 60, 80) // packet: identity -> content
  const rebuild = seg(f, 78, 86) * (1 - seg(f, 88, 98)) // views torn down and drawn again
  const toTop = seg(f, 86, 104)
  const back = seg(f, 160, 192) // reader scrolls down again
  const refill = seg(f, 176, 200)
  const offset = OFF * (1 - toTop) + OFF * back
  const filled = 1 - seg(f, 84, 90) + refill
  const shown = Math.round(offset)
  const atTop = toTop * (1 - back)

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        <defs>
          <clipPath id="vp"><rect x={VX + 3} y={VY + 3} width={VW - 6} height={VH - 6} rx={16} /></clipPath>
        </defs>
        {/* the scroll view */}
        <g clipPath="url(#vp)" opacity={1 - rebuild * 0.85}>
          {Array.from({ length: 8 }, (_, i) => {
            const y = VY + 22 + i * CARD - offset
            return (
              <g key={i}>
                <rect x={VX + 26} y={y} width={VW - 52} height={CARD - 20} rx={12} fill={BG} stroke={MUT} strokeWidth={2.5} />
                <T x={VX + 62} y={y + 39} s={26} w={600} c={MUT}>{i + 1}</T>
                <rect x={VX + 90} y={y + 18} width={150} height={20} rx={6} fill={PALE} />
                <rect x={VX + 90} y={y + 48} width={(VW - 180) * Math.min(1, filled) * (0.55 + (i % 3) * 0.2)} height={18} rx={6} fill={ACC} />
              </g>
            )
          })}
        </g>
        <rect x={VX} y={VY} width={VW} height={VH} rx={18} fill="none" stroke={INK} strokeWidth={3} />

        {/* Clear */}
        <rect x={620} y={58} width={220} height={78} rx={39} fill={press > 0.01 ? ACC : BG} fillOpacity={press > 0.01 ? press : 1} stroke={ACC} strokeWidth={3} />
        <T x={730} y={108} s={30} w={600} c={press > 0.5 ? BG : ACC}>Clear</T>

        {/* Clear -> identity */}
        <line x1={730} y1={140} x2={730} y2={262} stroke={MUT} strokeWidth={4} strokeLinecap="round" />
        <Head x={730} y={280} dir="down" c={MUT} />
        <circle cx={730} cy={146 + p1 * 116} r={11} fill={ACC} opacity={p1 > 0 && p1 < 1 ? 1 : 0} />

        {/* identity */}
        <rect x={620} y={284} width={220} height={96} rx={16} fill={BG} stroke={spin > 0 && spin < 1 ? ACC : INK} strokeWidth={3} />
        <T x={706} y={342} s={28}>identity</T>
        <g transform={`rotate(${spin * 360} 802 332)`}>
          <circle cx={802} cy={332} r={18} fill="none" stroke={ACC} strokeWidth={4} strokeDasharray="70 44" />
        </g>

        {/* identity -> content */}
        <line x1={612} y1={332} x2={540} y2={332} stroke={ACC} strokeWidth={4} strokeLinecap="round" />
        <Head x={520} y={332} dir="left" c={ACC} />
        <circle cx={606 - p2 * 80} cy={332} r={11} fill={ACC} opacity={p2 > 0 && p2 < 1 ? 1 : 0} />

        {/* readout */}
        <T x={900} y={110} a="start" s={28} c={MUT}>scroll offset</T>
        <T x={900} y={160} a="start" s={40} w={600} c={atTop > 0.5 ? ACC : INK}>{shown} pt</T>
        <T x={900} y={250} a="start" s={28} c={MUT}>every view</T>
        <T x={900} y={296} a="start" s={32} w={600} c={INK} o={1 - seg(f, 76, 84) + seg(f, 150, 160)}>kept</T>
        <T x={900} y={296} a="start" s={32} w={600} c={ACC} o={seg(f, 76, 84) * (1 - seg(f, 150, 160))}>destroyed and rebuilt</T>
        <T x={900} y={400} a="start" s={28} c={ACC} o={seg(f, 100, 112) * (1 - seg(f, 152, 162))}>the page jumps to the top</T>
        <T x={900} y={400} a="start" s={28} c={MUT} o={seg(f, 162, 172) * (1 - seg(f, 196, 206))}>scroll back, answer again</T>
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => (
  <Composition id="rebuilt-to-top" component={Clip} width={1440} height={500} fps={FPS} durationInFrames={DUR} />
))
