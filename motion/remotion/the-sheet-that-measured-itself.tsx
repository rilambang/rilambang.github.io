import React from 'react'
import { ACC, Arrow, BG, Box, Dot, INK, Mark, type Motion, MUT, on, PALE, seg, T } from './kit'

const Sheet: React.FC<{ x: number; y: number; h: number; widths: number[]; scroll?: number; id: string }> =
  ({ x, y, h, widths, scroll = 0, id }) => (
    <g>
      <clipPath id={id}><rect x={x + 2} y={y + 46} width={356} height={h - 62} /></clipPath>
      <rect x={x} y={y} width={360} height={h} rx={24} fill={BG} stroke={INK} strokeWidth={3} />
      <rect x={x + 140} y={y + 20} width={80} height={10} rx={5} fill={PALE} />
      <g clipPath={`url(#${id})`}>
        {widths.map((w, i) => (
          <rect key={i} x={x + 30} y={y + 60 + i * 60 - scroll} width={w} height={28} rx={8} fill={i === widths.length - 1 ? ACC : PALE} />
        ))}
      </g>
    </g>
  )

// box 0 -> box 1 -> box 2 -> box 0, round and round
const EDGES = [[430, 220, 650, 220], [800, 280, 660, 440], [420, 440, 280, 280]]

const motions: Motion[] = [
  {
    // periodic by construction: two laps, and the second ends where the first began
    id: 'height-circle', sec: 8, title: 'The sheet measures itself',
    draw: (p) => {
      const lap = (p * 2) % 1
      const i = Math.floor(lap * 3), t = lap * 3 - i
      const hot = (n: number) => (n === i ? 1 - seg(t, 0, 0.35) : n === (i + 1) % 3 ? seg(t, 0.65, 1) : 0)
      return (
        <g>
          <Box x={110} y={160} w={320} h={120} a="measure" b="the content" hot={hot(0)} />
          <Box x={650} y={160} w={320} h={120} a="sheet" b="takes that height" hot={hot(1)} />
          <Box x={380} y={440} w={320} h={120} a="content" b="lays out again" hot={hot(2)} />
          {EDGES.map((e) => <Arrow key={e.join()} e={e} c={ACC} />)}
          <Dot e={EDGES[i]} k={0.001 + 0.998 * seg(t, 0, 1)} />
          <T x={540} y={656} c={MUT}>It usually settles. That is not a guarantee.</T>
        </g>
      )
    },
  },
  {
    id: 'huge-seed', sec: 7, title: 'A seed that hides frame one',
    draw: (p) => (
      <g>
        <Box x={80} y={160} w={440} h={400} />
        <T x={300} y={222} c={MUT}>frame 1</T>
        <T x={300} y={330}>no measurement yet</T>
        <T x={300} y={400} c={ACC}>seed:</T>
        <T x={300} y={466} c={ACC} s={34}>greatestFiniteMagnitude</T>
        <Box x={560} y={160} w={440} h={400} dash />
        <T x={780} y={222} c={MUT}>frame 2</T>
        <Arrow e={[490, 370, 590, 370]} o={on(p, 0.2)} />
        <Dot e={[490, 370, 590, 370]} k={seg(p, 0.2, 0.4)} />
        <g opacity={on(p, 0.4)}>
          <T x={780} y={330}>first real number</T>
          <T x={780} y={400}>the sheet looks right</T>
        </g>
        <T x={540} y={656} c={MUT} o={on(p, 0.6)}>Two passes needed, one of them hidden.</T>
      </g>
    ),
  },
  {
    id: 'one-owner', sec: 8, title: 'The system owns the height',
    draw: (p) => {
      const scroll = 190 * (seg(p, 0.15, 0.55) - seg(p, 0.75, 0.97))
      return (
        <g>
          <T x={290} y={160} c={MUT}>long text: scrolls</T>
          <T x={790} y={160} c={MUT}>short text</T>
          <Sheet id="long" x={110} y={190} h={390} scroll={scroll} widths={[290, 250, 280, 200, 290, 230, 270, 220]} />
          <Sheet id="short" x={610} y={190} h={390} widths={[290, 180]} />
          <rect x={634} y={380} width={312} height={170} rx={14} fill="none" stroke={ACC} strokeWidth={4} strokeDasharray="12 10" opacity={on(p, 0.4)} />
          <T x={790} y={478} c={ACC} o={on(p, 0.4)}>white space</T>
          <T x={540} y={656} c={MUT}>No measuring, no seed. One accepted cost.</T>
        </g>
      )
    },
  },
  {
    id: 'not-verified', sec: 7, title: 'What I could check',
    draw: (p) => (
      <g>
        {([['Builds on a real iPhone', true], ['Package tests render it', true], ['iOS 18 crash, seen and gone', false]] as const).map(([l, ok], i) => (
          <g key={l}>
            <Box x={80} y={140 + i * 120} w={780} h={94} a={l} tone={ok ? INK : ACC} dash={!ok} />
            <Box x={895} y={140 + i * 120} w={105} h={94} dash />
            <Mark x={947} y={187 + i * 120} ok={ok} o={on(p, 0.1 + i * 0.14)} />
          </g>
        ))}
        <g opacity={on(p, 0.54)}>
          <T x={540} y={570} c={ACC} s={44} w={700}>Commit says "Not verified"</T>
          <T x={540} y={640} c={MUT}>and why: no iOS 18 to try it on.</T>
        </g>
      </g>
    ),
  },
  {
    id: 'size-direction', sec: 8, title: 'Which way does the size travel?',
    draw: (p) => {
      const lap = (p * 2) % 1
      const down = [180, 285, 180, 435], up = [380, 435, 380, 285]
      const loop = [900, 435, 900, 285], push = [700, 285, 700, 435]
      return (
        <g>
          <T x={280} y={150} c={MUT}>layout</T>
          <T x={800} y={150} c={ACC}>a loop</T>
          <Box x={80} y={175} w={400} h={110} a="parent" /><Box x={80} y={435} w={400} h={110} a="child" />
          <Box x={600} y={175} w={400} h={110} a="parent" tone={ACC} /><Box x={600} y={435} w={400} h={110} a="child" tone={ACC} />
          <Arrow e={down} /><Arrow e={up} /><Arrow e={push} c={ACC} /><Arrow e={loop} c={ACC} />
          <T x={280} y={372} c={MUT} s={34}>asks / answers</T>
          <T x={800} y={372} c={ACC} s={34}>stored</T>
          {/* layout: one trip down, one back, then rest */}
          <Dot e={down} k={seg(p, 0.05, 0.25)} c={INK} /><Dot e={up} k={seg(p, 0.27, 0.47)} c={INK} />
          {/* loop: never rests */}
          <Dot e={push} k={0.001 + 0.998 * seg(lap, 0, 0.5)} /><Dot e={loop} k={lap < 0.5 ? 0 : 0.001 + 0.998 * seg(lap, 0.5, 1)} />
          <T x={280} y={610} o={on(p, 0.47)}>ends</T>
          <T x={800} y={610} c={ACC}>round again</T>
          <T x={540} y={676} c={MUT}>A loop needs a proof that it ends.</T>
        </g>
      )
    },
  },
]
export default motions
