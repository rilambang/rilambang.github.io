import React from 'react'
import { registerRoot } from 'remotion'
import { ACC, Arrow, BG, Box, Dot, INK, Mark, MUT, PALE, recap, root, seg, T } from './kit'

// box 0 -> box 1 -> box 2 -> box 0, round and round
const EDGES = [[430, 230, 650, 230], [800, 290, 660, 450], [420, 450, 280, 290]]

const Sheet: React.FC<{ widths: number[]; scroll?: number; id: string }> = ({ widths, scroll = 0, id }) => (
  <g>
    <clipPath id={id}><rect x={612} y={190} width={356} height={368} /></clipPath>
    <rect x={610} y={130} width={360} height={430} rx={24} fill={BG} stroke={INK} strokeWidth={3} />
    <rect x={750} y={156} width={80} height={10} rx={5} fill={PALE} />
    <g clipPath={`url(#${id})`}>
      {widths.map((w, i) => (
        <rect key={i} x={640} y={205 + i * 60 - scroll} width={w} height={28} rx={8} fill={i === widths.length - 1 ? ACC : PALE} />
      ))}
    </g>
  </g>
)

registerRoot(root('sheet-loop', [
  {
    sec: 8, title: 'The sheet measures itself',
    draw: (p) => {
      const lap = (seg(p, 0, 1) * 3) % 1
      const i = Math.floor(lap * 3), k = Math.min(1, (lap * 3 - i) / 0.65)
      const hot = (n: number) => (k === 1 && (i + 1) % 3 === n ? 1 : 0)
      return (
        <g>
          <Box x={110} y={170} w={320} h={120} a="scroll view" b="reports a height" hot={hot(0)} />
          <Box x={650} y={170} w={320} h={120} a="sheet" b="resizes to fit" hot={hot(1)} />
          <Box x={380} y={450} w={320} h={120} a="content" b="lays out again" hot={hot(2)} />
          {EDGES.map((e) => <Arrow key={e.join()} e={e} c={ACC} />)}
          <Dot e={EDGES[i]} k={k < 1 ? Math.max(0.001, k) : 1} />
          <g opacity={seg(p, 0.3, 0.38)}>
            <T x={540} y={642} c={MUT}>First frame: seeded with an enormous number,</T>
            <T x={540} y={688} c={MUT}>to hide that there was no answer yet.</T>
          </g>
        </g>
      )
    },
  },
  {
    sec: 6, title: 'The system owns the height',
    draw: (p) => {
      const e = [430, 345, 610, 345]
      return (
        <g>
          <Box x={110} y={285} w={320} h={120} a="system" b="picks a height" />
          <Arrow e={e} />
          <Dot e={e} k={seg(p, 0.05, 0.25)} c={MUT} />
          <Sheet id="long" widths={[290, 250, 280, 200, 290, 230, 270, 220, 180]} scroll={190 * seg(p, 0.3, 0.8)} />
          <T x={540} y={650} c={MUT} o={seg(p, 0.3, 0.4)}>One arrow. The content scrolls inside.</T>
        </g>
      )
    },
  },
  {
    sec: 5, title: 'The price: white space',
    draw: (p) => (
      <g>
        <Sheet id="short" widths={[290, 180]} />
        <rect x={634} y={340} width={312} height={196} rx={14} fill="none" stroke={ACC} strokeWidth={4} strokeDasharray="12 10" opacity={seg(p, 0.2, 0.35)} />
        <T x={310} y={300} o={seg(p, 0.1, 0.2)}>a short text</T>
        <Arrow e={[500, 400, 600, 420]} o={seg(p, 0.3, 0.4)} />
        <T x={310} y={380} c={ACC} o={seg(p, 0.3, 0.4)}>empty, on purpose</T>
        <T x={540} y={650} c={MUT} o={seg(p, 0.5, 0.6)}>Written in the commit, so nobody "fixes" it.</T>
      </g>
    ),
  },
  {
    sec: 6, title: 'What I could check',
    draw: (p) => (
      <g>
        {([['Builds on a real iPhone', true], ['Package tests render the sheet', true], ['The iOS 18 crash, seen and gone', false]] as const).map(([l, ok], i) => (
          <g key={l} opacity={seg(p, 0.05 + i * 0.15, 0.12 + i * 0.15)}>
            <Box x={80} y={150 + i * 120} w={780} h={92} a={l} tone={ok ? INK : ACC} />
            <Mark x={945} y={196 + i * 120} ok={ok} o={seg(p, 0.14 + i * 0.15, 0.2 + i * 0.15)} />
          </g>
        ))}
        <g opacity={seg(p, 0.6, 0.68)}>
          <T x={540} y={582} c={ACC} s={40} w={700}>So the commit says "Not verified"</T>
          <T x={540} y={640} c={MUT}>and why: I had no iOS 18 to try it on.</T>
        </g>
      </g>
    ),
  },
  recap(['Let one side own the size', 'A seed that hides a frame is a warning', 'Write the visual cost down', "Couldn't reproduce it? Say so"]),
]))
