// Shared drawing kit for the post motions. The rules: motion graphics, 60 fps, looping, subtle,
// ONE scene per clip. A post gets several motions, one idea each, that together explain it.
// The diagram is on screen from the first frame; only what moves goes back to its start at the
// end of the loop (see `back`), so there is no cut and no blank frame.
// 1080x720 with nothing under 34px, so it still reads at phone width.
import React from 'react'
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion'

export const FPS = 60
export const BG = '#fcf2f4', INK = '#2b0e18', ACC = '#a31d47', MUT = '#6a4250', PALE = '#dcc3cb', HOT = '#f6d9e1'

// progress 0..1 between two moments of the loop, eased
export const seg = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })
// 1 for most of the loop, 0 again by its last frame
export const back = (p: number) => 1 - seg(p, 0.9, 0.98)
// appears at `a`, gone again before the loop restarts
export const on = (p: number, a: number) => seg(p, a, a + 0.07) * back(p)

export const T: React.FC<{ x: number; y: number; c?: string; s?: number; w?: number; o?: number; children: React.ReactNode }> =
  ({ x, y, c = INK, s = 38, w = 500, o = 1, children }) => (
    <text x={x} y={y} textAnchor="middle" fill={c} opacity={o} fontFamily="Inter, sans-serif" fontSize={s} fontWeight={w}>{children}</text>
  )

export const Box: React.FC<{ x: number; y: number; w: number; h: number; a?: string; b?: string; tone?: string; hot?: number; dash?: boolean }> =
  ({ x, y, w, h, a, b, tone = INK, hot = 0, dash }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} fill={BG} stroke={tone} strokeWidth={3} strokeDasharray={dash ? '10 8' : undefined} />
      <rect x={x} y={y} width={w} height={h} rx={16} fill={HOT} stroke={ACC} strokeWidth={5} opacity={hot} />
      {a && <T x={x + w / 2} y={y + h / 2 + (b ? -8 : 13)}>{a}</T>}
      {b && <T x={x + w / 2} y={y + h / 2 + 38} c={MUT} s={34}>{b}</T>}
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

export type Motion = { id: string; sec: number; title: string; draw: (p: number) => React.ReactNode }

export const Clip: React.FC<{ m: Motion }> = ({ m }) => {
  const f = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1080 720" width={1080} height={720}>
        <T x={540} y={82} s={46} w={700} c={ACC}>{m.title}</T>
        {/* f / length, not length - 1: the frame after the last one is frame 0 */}
        {m.draw(f / durationInFrames)}
      </svg>
    </AbsoluteFill>
  )
}
