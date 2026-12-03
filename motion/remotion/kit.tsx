// Shared drawing kit for the post motions. The rules: motion graphics, 60 fps, looping, subtle,
// and one clip explains the whole of its post's learning.
// 1080x720 with nothing under 32px, so it still reads at phone width.
import React from 'react'
import { AbsoluteFill, Composition, Easing, interpolate, Sequence, useCurrentFrame } from 'remotion'

export const FPS = 60
export const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', PALE = '#dcc3cb', HOT = '#f6d9e1'

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
// progress 0..1 between two moments of a scene, eased
export const seg = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) })

export const T: React.FC<{ x: number; y: number; c?: string; s?: number; w?: number; o?: number; a?: 'start' | 'middle'; children: React.ReactNode }> =
  ({ x, y, c = INK, s = 34, w = 500, o = 1, a = 'middle', children }) => (
    <text x={x} y={y} textAnchor={a} fill={c} opacity={o} fontFamily="Inter, sans-serif" fontSize={s} fontWeight={w}>{children}</text>
  )

export const Box: React.FC<{ x: number; y: number; w: number; h: number; a: string; b?: string; tone?: string; hot?: number; dash?: boolean }> =
  ({ x, y, w, h, a, b, tone = INK, hot = 0, dash }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={BG} stroke={tone} strokeWidth={3} strokeDasharray={dash ? '10 8' : undefined} />
      <rect x={x} y={y} width={w} height={h} rx={14} fill={HOT} stroke={ACC} strokeWidth={5} opacity={hot} />
      <T x={x + w / 2} y={y + h / 2 + (b ? -8 : 12)}>{a}</T>
      {b && <T x={x + w / 2} y={y + h / 2 + 34} c={MUT} s={32}>{b}</T>}
    </g>
  )

export const Arrow: React.FC<{ e: number[]; c?: string; o?: number }> = ({ e: [x1, y1, x2, y2], c = MUT, o = 1 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 22
  const p = (d: number) => `${x2 - s * Math.cos(a + d)},${y2 - s * Math.sin(a + d)}`
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={x2 - 14 * Math.cos(a)} y2={y2 - 14 * Math.sin(a)} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p(0.45)} ${p(-0.45)}`} fill={c} />
    </g>
  )
}

// a dot travelling along an edge; hidden before it leaves and once it has arrived
export const Dot: React.FC<{ e: number[]; k: number; c?: string }> = ({ e: [x1, y1, x2, y2], k, c = ACC }) =>
  k > 0 && k < 1 ? <circle cx={x1 + (x2 - x1) * k} cy={y1 + (y2 - y1) * k} r={15} fill={c} stroke={BG} strokeWidth={3} /> : null

export const Mark: React.FC<{ x: number; y: number; ok: boolean; o: number }> = ({ x, y, ok, o }) => (
  <path d={ok ? `M${x - 18} ${y} l12 13 l24 -28` : `M${x - 14} ${y - 14} l28 28 M${x + 14} ${y - 14} l-28 28`}
    fill="none" stroke={ok ? INK : ACC} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
)

export type Scene = { sec: number; title: string; draw: (p: number) => React.ReactNode }

export const recap = (lines: string[]): Scene => ({
  sec: 5,
  title: 'What I keep',
  draw: (p) => lines.map((l, i) => {
    const o = seg(p, 0.04 + i * 0.1, 0.14 + i * 0.1)
    return (
      <g key={l} opacity={o} transform={`translate(0 ${(1 - o) * 12})`}>
        <rect x={60} y={150 + i * 130} width={960} height={104} rx={14} fill={BG} stroke={i ? INK : ACC} strokeWidth={3} />
        <T x={540} y={214 + i * 130} s={36}>{l}</T>
      </g>
    )
  }),
})

// Every scene fades in from the bare background and back out to it, so the last frame of the
// loop and the first are the same empty sheet.
const FADE = 0.4 * FPS
const Play: React.FC<{ scene: Scene }> = ({ scene }) => {
  const f = useCurrentFrame()
  const n = Math.round(scene.sec * FPS)
  const o = interpolate(f, [0, FADE, n - 1 - FADE, n - 1], [0, 1, 1, 0], clamp)
  return (
    <svg viewBox="0 0 1080 720" width={1080} height={720} opacity={o}>
      <T x={540} y={82} s={46} w={700} c={ACC}>{scene.title}</T>
      {scene.draw(f / (n - 1))}
    </svg>
  )
}

export const root = (id: string, scenes: Scene[]) => {
  const frames = scenes.map((s) => Math.round(s.sec * FPS))
  const total = frames.reduce((a, b) => a + b, 0)
  const Clip: React.FC = () => (
    <AbsoluteFill style={{ background: BG }}>
      {scenes.map((s, i) => (
        <Sequence key={s.title} from={frames.slice(0, i).reduce((a, b) => a + b, 0)} durationInFrames={frames[i]}>
          <Play scene={s} />
        </Sequence>
      ))}
    </AbsoluteFill>
  )
  return () => <Composition id={id} component={Clip} width={1080} height={720} fps={FPS} durationInFrames={total} />
}
