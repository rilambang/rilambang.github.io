import React from 'react'
import { registerRoot } from 'remotion'
import { ACC, Arrow, BG, Box, INK, Mark, MUT, PALE, recap, root, seg, T } from './kit'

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
    <rect x={x - 62} y={y - 30} width={124} height={60} rx={30} fill={ACC} />
    <T x={x} y={y + 11} c={BG}>{label}</T>
  </g>
)

const Radio: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => (
  <g>
    <circle cx={x} cy={y} r={34} fill={BG} stroke={INK} strokeWidth={4} />
    <circle cx={x} cy={y} r={22 * on} fill={ACC} />
  </g>
)

const show = (p: number, a: number, b: number) => seg(p, a, a + 0.04) * (1 - seg(p, b, b + 0.04))

registerRoot(root('touch-route', [
  {
    sec: 9, title: 'Touches switched off',
    draw: (p) => (
      <g>
        <rect x={80} y={140} width={920} height={390} rx={22} fill="none" stroke={INK} strokeWidth={3} />
        <T x={820} y={200} c={MUT}>the row is a button</T>
        <Content x={150} y={180} id="a" dash />
        <T x={325} y={575} c={MUT}>web view</T>
        <Radio x={820} y={320} on={seg(p, 0.3, 0.36)} />
        {/* the tap falls through and the row gets it */}
        <Finger x={325 + 330 * seg(p, 0.14, 0.3)} y={320} label="tap" o={show(p, 0.06, 0.38)} />
        <T x={820} y={420} o={show(p, 0.34, 0.46)}>selected</T>
        {/* so does the drag, and nothing moves */}
        <Finger x={325 + 330 * seg(p, 0.55, 0.72)} y={420 - 130 * seg(p, 0.48, 0.55)} label="drag" o={show(p, 0.48, 0.92)} />
        <T x={540} y={650} c={ACC} o={seg(p, 0.72, 0.8)}>The drag falls through too. The last line is out of reach.</T>
      </g>
    ),
  },
  {
    sec: 8, title: 'The web view owns its touches',
    draw: (p) => {
      const off = END * seg(p, 0.12, 0.4)
      return (
        <g>
          <rect x={80} y={140} width={920} height={390} rx={22} fill="none" stroke={INK} strokeWidth={3} />
          <Content x={150} y={180} id="b" off={off} />
          <Finger x={325} y={440 - 160 * seg(p, 0.12, 0.4)} label="drag" o={show(p, 0.05, 0.42)} />
          <Finger x={325} y={320} label="tap" o={show(p, 0.5, 0.58)} />
          <T x={820} y={430} c={MUT} o={show(p, 0.54, 0.64)}>not selected</T>
          <Radio x={820} y={320} on={seg(p, 0.78, 0.82)} />
          <Finger x={820} y={470 - 150 * seg(p, 0.66, 0.78)} label="tap" o={show(p, 0.66, 0.84)} />
          <T x={820} y={430} o={seg(p, 0.86, 0.9)}>selected</T>
          <T x={540} y={650} c={MUT} o={seg(p, 0.4, 0.48)}>The last line scrolls in. The circle still selects.</T>
        </g>
      )
    },
  },
  {
    sec: 6, title: 'Which gesture to keep?',
    draw: (p) => (
      <g>
        <Box x={80} y={180} w={360} h={130} a="tap to select" />
        <Arrow e={[440, 245, 640, 245]} o={seg(p, 0.15, 0.25)} />
        <g opacity={seg(p, 0.2, 0.3)}><Box x={640} y={180} w={360} h={130} a="also: the circle" b="another route" /></g>
        <g opacity={seg(p, 0.4, 0.48)}>
          <Box x={80} y={390} w={360} h={130} a="drag to scroll" hot={seg(p, 0.7, 0.8)} />
          <Arrow e={[440, 455, 640, 455]} />
          <Box x={640} y={390} w={360} h={130} a="no other route" dash tone={ACC} />
        </g>
        <T x={540} y={650} c={ACC} o={seg(p, 0.7, 0.8)}>Keep the one that has no other way.</T>
      </g>
    ),
  },
  {
    sec: 7, title: 'Test with content that hurts',
    draw: (p) => (
      <g>
        <T x={285} y={150} c={MUT}>touches off</T>
        <T x={795} y={150} c={MUT}>touches on</T>
        <Content x={110} y={180} id="c" />
        <Content x={620} y={180} id="d" off={END * seg(p, 0.45, 0.7)} />
        <T x={540} y={348} s={56} w={700} o={show(p, 0.1, 0.38)}>=</T>
        <T x={540} y={570} o={show(p, 0.1, 0.38)}>A screenshot sees no difference.</T>
        <g opacity={seg(p, 0.45, 0.5)}>
          <T x={540} y={570}>Drag to the end.</T>
          <Mark x={285} y={640} ok={false} o={seg(p, 0.72, 0.78)} />
          <Mark x={795} y={640} ok o={seg(p, 0.72, 0.78)} />
        </g>
      </g>
    ),
  },
  recap(['Hit testing off kills every gesture', 'A fixed height needs working scroll', 'Keep the gesture with no other route', 'Drag an oversized sample to the end']),
]))
