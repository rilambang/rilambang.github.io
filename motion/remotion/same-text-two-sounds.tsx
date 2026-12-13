import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame } from 'remotion'

// Two different readings of one word go through speech to text and come out as the same
// four letters, so a check that compares the transcript with the script passes both.
const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', PALE = '#f1d6dd'
const FPS = 30, DUR = 210
const ease = Easing.inOut(Easing.cubic)
const seg = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const T: React.FC<{ x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode }> =
  ({ x, y, s = 28, c = INK, w = 500, a = 'middle', o = 1, children }) => (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} opacity={o} fontFamily="Inter, sans-serif">{children}</text>
  )

const Wave: React.FC<{ x: number; y: number; parts: number; c: string }> = ({ x, y, parts, c }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => {
      const gap = parts > 1 && i % 3 === 2
      const h = gap ? 4 : 10 + ((i * 7) % 5) * 6
      return <rect key={i} x={x + i * 9} y={y - h / 2} width={5} height={h} rx={2} fill={c} />
    })}
  </g>
)

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 16
  const p = (d: number) => `${x2 - s * Math.cos(a + d)},${y2 - s * Math.sin(a + d)}`
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - 12 * Math.cos(a)} y2={y2 - 12 * Math.sin(a)} stroke={MUT} strokeWidth={4} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p(0.5)} ${p(-0.5)}`} fill={MUT} />
    </g>
  )
}

const Tick: React.FC<{ x: number; y: number; c: string; o: number }> = ({ x, y, c, o }) => (
  <polyline points={`${x - 12},${y} ${x - 3},${y + 10} ${x + 14},${y - 12}`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
)

const Clip: React.FC = () => {
  const f = useCurrentFrame()
  // the same trip, once per reading
  const trip = (s: number) => ({ in: seg(f, s, s + 28), out: seg(f, s + 34, s + 46), chk: seg(f, s + 48, s + 60) })
  const a = trip(10), b = trip(72)
  const clear = 1 - seg(f, 194, 206)
  const busy = (t: { in: number; out: number }) => t.in > 0 && t.out < 1
  const word = Math.max(a.out * (1 - seg(f, 66, 72)), b.out) * clear

  const pkt = (t: { in: number; out: number; chk: number }, sy: number, ey: number) => {
    if (t.in > 0 && t.in < 1) return { x: lerp(390, 556, t.in), y: lerp(sy, ey, t.in) }
    if (t.chk > 0 && t.chk < 1) return { x: lerp(1036, 1094, t.chk), y: 250 }
    return null
  }
  const pa = pkt(a, 135, 232), pb = pkt(b, 365, 268)

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <svg viewBox="0 0 1440 500" width={1440} height={500}>
        {/* two readings of one word */}
        <rect x={60} y={96} width={320} height={78} rx={16} fill={BG} stroke={INK} strokeWidth={3} />
        <Wave x={84} y={135} parts={1} c={INK} />
        <T x={300} y={145} s={30} w={600}>jay-peg</T>
        <rect x={60} y={326} width={320} height={78} rx={16} fill={BG} stroke={ACC} strokeWidth={3} />
        <Wave x={84} y={365} parts={4} c={ACC} />
        <T x={290} y={375} s={30} w={600} c={ACC}>J-P-E-G</T>
        <T x={220} y={70} s={24} c={MUT}>what was said</T>

        <Arrow x1={388} y1={135} x2={556} y2={232} />
        <Arrow x1={388} y1={365} x2={556} y2={268} />

        {/* the transcriber */}
        <rect x={560} y={196} width={240} height={108} rx={16} fill={busy(a) || busy(b) ? PALE : BG} stroke={INK} strokeWidth={3} />
        <T x={680} y={242} s={28}>speech</T>
        <T x={680} y={280} s={28}>to text</T>

        <Arrow x1={804} y1={250} x2={866} y2={250} />
        <rect x={870} y={212} width={162} height={76} rx={14} fill={BG} stroke={MUT} strokeWidth={3} />
        <T x={951} y={262} s={32} w={600} o={word}>JPEG</T>

        <Arrow x1={1036} y1={250} x2={1094} y2={250} />
        <rect x={1098} y={196} width={290} height={108} rx={16} fill={BG} stroke={INK} strokeWidth={3} />
        <T x={1243} y={242} s={28}>same as</T>
        <T x={1243} y={280} s={28}>the script?</T>

        {pa && <circle cx={pa.x} cy={pa.y} r={11} fill={INK} />}
        {pb && <circle cx={pb.x} cy={pb.y} r={11} fill={ACC} />}

        {/* the verdicts */}
        <Tick x={1130} y={356} c={INK} o={a.chk === 1 ? clear : 0} />
        <T x={1160} y={366} a="start" s={26} o={a.chk === 1 ? clear : 0}>jay-peg: pass</T>
        <Tick x={1130} y={410} c={ACC} o={b.chk === 1 ? clear : 0} />
        <T x={1160} y={420} a="start" s={26} c={ACC} o={b.chk === 1 ? clear : 0}>J-P-E-G: pass</T>
        <T x={1243} y={476} s={24} c={MUT} o={seg(f, 136, 146) * clear}>it can't tell them apart</T>
      </svg>
    </AbsoluteFill>
  )
}

registerRoot(() => (
  <Composition id="same-text-two-sounds" component={Clip} width={1440} height={500} fps={FPS} durationInFrames={DUR} />
))
