import React from 'react'
import { ACC, Arrow, back, BG, Box, INK, Mark, type Motion, MUT, on, PALE, seg, T } from './kit'

// the option box: lines of content, the last one in the accent colour
const Content: React.FC<{ x: number; y: number; id: string; off?: number; dash?: boolean }> = ({ x, y, id, off = 0, dash }) => (
  <g>
    <clipPath id={id}><rect x={x + 2} y={y + 2} width={346} height={306} rx={14} /></clipPath>
    <rect x={x} y={y} width={350} height={310} rx={16} fill={BG} stroke={dash ? MUT : ACC} strokeWidth={3} strokeDasharray={dash ? '12 10' : undefined} />
    <g clipPath={`url(#${id})`}>
      {[270, 220, 290, 230, 280, 200, 260, 290].map((w, i) => (
        <rect key={i} x={x + 28} y={y + 26 + i * 58 - off} width={w} height={28} rx={8} fill={i === 7 ? ACC : PALE} />
      ))}
    </g>
  </g>
)
const END = 164 // how far the content has to travel to bring the last line in

const Finger: React.FC<{ x: number; y: number; label: string; o: number }> = ({ x, y, label, o }) => (
  <g opacity={o}>
    <rect x={x - 66} y={y - 32} width={132} height={64} rx={32} fill={ACC} />
    <T x={x} y={y + 13} c={BG}>{label}</T>
  </g>
)

const Radio: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => (
  <g>
    <circle cx={x} cy={y} r={34} fill={BG} stroke={INK} strokeWidth={4} />
    <circle cx={x} cy={y} r={22 * on} fill={ACC} />
  </g>
)

const show = (p: number, a: number, b: number) => seg(p, a, a + 0.05) * (1 - seg(p, b, b + 0.05))

const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={80} y={140} width={920} height={400} rx={22} fill="none" stroke={INK} strokeWidth={3} />
    {children}
  </g>
)

const motions: Motion[] = [
  {
    id: 'taps-off', sec: 8, title: 'Touches switched off',
    draw: (p) => (
      <g>
        <Row>
          <Content x={150} y={185} id="a" dash />
          <T x={800} y={210} c={MUT}>row = button</T>
          <Radio x={800} y={320} on={on(p, 0.32)} />
        </Row>
        {/* the tap falls through and the row gets it */}
        <Finger x={325 + 330 * seg(p, 0.14, 0.3)} y={320} label="tap" o={show(p, 0.04, 0.34)} />
        <T x={800} y={420} o={on(p, 0.36)}>selected</T>
        {/* so does the drag, and nothing moves */}
        <Finger x={325 + 330 * seg(p, 0.6, 0.76)} y={430 - 130 * seg(p, 0.5, 0.6)} label="drag" o={show(p, 0.48, 0.78)} />
        <T x={540} y={600} o={on(p, 0.38)}>The tap selects. As intended.</T>
        <T x={540} y={668} c={ACC} o={on(p, 0.74)}>The drag falls through too.</T>
      </g>
    ),
  },
  {
    id: 'touches-back', sec: 9, title: 'The web view owns its touches',
    draw: (p) => {
      const off = END * (seg(p, 0.1, 0.34) - seg(p, 0.88, 0.98))
      return (
        <g>
          <Row>
            <Content x={150} y={185} id="b" off={off} />
            <Radio x={800} y={320} on={on(p, 0.72)} />
          </Row>
          <Finger x={325} y={450 - 160 * seg(p, 0.1, 0.34)} label="drag" o={show(p, 0.04, 0.34)} />
          <Finger x={325} y={320} label="tap" o={show(p, 0.42, 0.52)} />
          <T x={800} y={430} c={MUT} o={show(p, 0.46, 0.58)}>not selected</T>
          <Finger x={800} y={470 - 150 * seg(p, 0.6, 0.72)} label="tap" o={show(p, 0.6, 0.78)} />
          <T x={800} y={430} o={on(p, 0.76)}>selected</T>
          <T x={540} y={600} o={on(p, 0.34)}>Drag: the last line comes in.</T>
          <T x={540} y={668} c={MUT} o={on(p, 0.76)}>Only the circle selects now.</T>
        </g>
      )
    },
  },
  {
    id: 'which-gesture', sec: 6, title: 'Which gesture to keep?',
    draw: (p) => (
      <g>
        <Box x={80} y={180} w={360} h={130} a="tap to select" />
        <Arrow e={[440, 245, 640, 245]} o={on(p, 0.12)} />
        <Box x={640} y={180} w={360} h={130} dash />
        <g opacity={on(p, 0.18)}><Box x={640} y={180} w={360} h={130} a="the circle" b="another route" /></g>
        <Box x={80} y={390} w={360} h={130} a="drag to scroll" hot={on(p, 0.64)} />
        <Arrow e={[440, 455, 640, 455]} o={on(p, 0.36)} />
        <Box x={640} y={390} w={360} h={130} dash />
        <g opacity={on(p, 0.42)}><Box x={640} y={390} w={360} h={130} a="nothing" b="no other route" dash tone={ACC} /></g>
        <T x={540} y={650} c={ACC} o={on(p, 0.64)}>Keep the one with no other way.</T>
      </g>
    ),
  },
  {
    id: 'drag-to-end', sec: 8, title: 'Test with content that hurts',
    draw: (p) => (
      <g>
        <T x={285} y={150} c={MUT}>touches off</T>
        <T x={795} y={150} c={MUT}>touches on</T>
        <Content x={110} y={180} id="c" />
        <Content x={620} y={180} id="d" off={END * (seg(p, 0.42, 0.66) - seg(p, 0.88, 0.98))} />
        <T x={540} y={354} s={60} w={700} o={back(p) * (1 - seg(p, 0.34, 0.42)) + (1 - back(p))}>=</T>
        <T x={540} y={578} o={back(p) * (1 - seg(p, 0.34, 0.42)) + (1 - back(p))}>A screenshot sees no difference.</T>
        <T x={540} y={578} o={on(p, 0.42)}>Drag to the end.</T>
        <Finger x={795} y={440 - 160 * seg(p, 0.42, 0.66)} label="drag" o={show(p, 0.4, 0.68)} />
        <Mark x={285} y={640} ok={false} o={on(p, 0.7)} />
        <Mark x={795} y={640} ok o={on(p, 0.7)} />
      </g>
    ),
  },
]
export default motions
