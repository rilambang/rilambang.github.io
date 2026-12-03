import React from 'react'
import { ACC, Arrow, back, BG, Box, Dot, INK, Mark, type Motion, MUT, on, seg, T } from './kit'

const motions: Motion[] = [
  {
    id: 'two-names', sec: 7, title: 'One phone, two functions',
    draw: (p) => (
      <g>
        <rect x={60} y={160} width={200} height={380} rx={32} fill={BG} stroke={INK} strokeWidth={3} />
        <rect x={132} y={182} width={56} height={14} rx={7} fill={INK} />
        <T x={160} y={362}>1 phone</T>
        <rect x={580} y={130} width={440} height={440} rx={18} fill={BG} stroke={INK} strokeWidth={3} />
        <T x={800} y={186} c={MUT}>server</T>
        {([['login', 'iPhone 13', 260, 0.08], ['later call', 'iPhone, iOS 17.6', 420, 0.3]] as const).map(([label, value, y, t]) => {
          const e = [260, y, 580, y]
          return (
            <g key={label}>
              <T x={420} y={y - 26} c={MUT}>{label}</T>
              <Arrow e={e} />
              <Dot e={e} k={seg(p, t, t + 0.18)} />
              <rect x={612} y={y - 46} width={376} height={92} rx={12} fill={BG} stroke={MUT} strokeWidth={2} strokeDasharray="8 8" />
              <g opacity={on(p, t + 0.18)}><Box x={612} y={y - 46} w={376} h={92} a={value} /></g>
            </g>
          )
        })}
        <T x={800} y={532} c={ACC} s={44} w={700} o={on(p, 0.6)}>looks like 2 devices</T>
        <T x={540} y={656} c={MUT} o={on(p, 0.68)}>Both true. You only see it side by side.</T>
      </g>
    ),
  },
  {
    id: 'copy-from-source', sec: 7, title: 'Fix the source, copies follow',
    draw: (p) => {
      // the producer switches helper, and the right string runs down to everything that copies
      const fix = (a: number) => seg(p, a, a + 0.07) * back(p)
      const Value: React.FC<{ x: number; y: number; k: number; label: string }> = ({ x, y, k, label }) => (
        <g>
          <Box x={x} y={y} w={380} h={124} />
          <T x={x + 190} y={y + 48} c={MUT} s={34}>{label}</T>
          <T x={x + 190} y={y + 98} c={ACC} o={1 - seg(k, 0, 0.5)}>iPhone, iOS 17.6</T>
          <T x={x + 190} y={y + 98} o={seg(k, 0.5, 1)}>iPhone 13</T>
        </g>
      )
      const src = fix(0.18), up = [490, 330, 630, 235], down = [490, 390, 630, 485], feed = [235, 240, 235, 300]
      return (
        <g>
          <Box x={80} y={140} w={310} h={100} />
          <T x={235} y={203} c={ACC} o={1 - seg(src, 0, 0.5)}>device info</T>
          <T x={235} y={203} o={seg(src, 0.5, 1)}>model name</T>
          <Arrow e={feed} />
          <Dot e={feed} k={seg(p, 0.22, 0.34)} />
          <Value x={80} y={300} k={fix(0.32)} label="stored value" />
          <Arrow e={up} /><Arrow e={down} />
          <Dot e={up} k={seg(p, 0.42, 0.62)} /><Dot e={down} k={seg(p, 0.42, 0.62)} />
          <Value x={640} y={170} k={fix(0.6)} label="copy 1" />
          <Value x={640} y={430} k={fix(0.6)} label="copy 2" />
          <T x={540} y={656} c={MUT} o={on(p, 0.68)}>Compute once, store it, copy it.</T>
        </g>
      )
    },
  },
  {
    id: 'stale-rows', sec: 7, title: 'A wrong row looks finished',
    draw: (p) => (
      <g>
        <T x={285} y={160} c={MUT}>identifier</T>
        <T x={795} y={160} c={MUT}>server gets</T>
        {([[200, 'iPhone19,2', 0.08], [410, 'iPhone18,4', 0.42]] as const).map(([y, id, t]) => (
          <g key={id}>
            <Box x={80} y={y} w={410} h={110} a={id} />
            <Arrow e={[490, y + 55, 590, y + 55]} />
            <Dot e={[490, y + 55, 590, y + 55]} k={seg(p, t, t + 0.12)} />
            <Box x={590} y={y} w={410} h={110} dash />
          </g>
        ))}
        <g opacity={on(p, 0.2)}>
          <Box x={590} y={200} w={410} h={110} a="iPhone19,2" tone={ACC} />
          <T x={540} y={358} c={MUT}>No row: looks odd, somebody asks.</T>
        </g>
        <g opacity={on(p, 0.54)}>
          <Box x={590} y={410} w={410} h={110} a="iPhone 17 Air" />
          <T x={540} y={568} c={MUT}>Wrong row: nobody asks.</T>
        </g>
        <T x={540} y={656} c={ACC} o={on(p, 0.68)}>There's no such phone. It's iPhone Air.</T>
      </g>
    ),
  },
  {
    id: 'vendor-row', sec: 7, title: 'Rows come from a file Apple ships',
    draw: (p) => {
      const a = [440, 270, 620, 270], b = [440, 480, 620, 480]
      return (
        <g>
          <Box x={80} y={200} w={360} h={140} a="profile.plist" b="in Xcode" />
          <Arrow e={a} />
          <Dot e={a} k={seg(p, 0.1, 0.34)} />
          <T x={530} y={246} c={MUT} s={34}>copy</T>
          <Box x={620} y={200} w={380} h={140} dash />
          <g opacity={on(p, 0.34)}><Box x={620} y={200} w={380} h={140} a="row added" b="modelIdentifier" /></g>
          <Box x={80} y={410} w={360} h={140} a="no profile" b="for one model" dash tone={MUT} />
          <Arrow e={b} o={0.35} />
          <Mark x={530} y={480} ok={false} o={on(p, 0.52)} />
          <Box x={620} y={410} w={380} h={140} dash />
          <T x={810} y={494} c={ACC} o={on(p, 0.58)}>row left out</T>
          <T x={540} y={656} c={MUT} o={on(p, 0.68)}>Never guess from the pattern.</T>
        </g>
      )
    },
  },
  {
    id: 'raw-on-miss', sec: 7, title: 'On a miss, send the raw value',
    draw: (p) => {
      const e = [540, 240, 540, 300]
      const l = [540, 300, 280, 390], r = [540, 300, 800, 390]
      return (
        <g>
          <Box x={340} y={140} w={400} h={100} a="iPhone19,2" />
          <Arrow e={e} />
          <Dot e={l} k={seg(p, 0.1, 0.3)} c={MUT} /><Dot e={r} k={seg(p, 0.1, 0.3)} />
          <T x={540} y={344} c={MUT}>no row</T>
          <T x={280} y={420} c={MUT}>friendly fallback</T>
          <T x={800} y={420} c={MUT}>honest fallback</T>
          <Box x={80} y={450} w={400} h={110} dash /><Box x={600} y={450} w={400} h={110} dash />
          <g opacity={on(p, 0.3)}>
            <Box x={80} y={450} w={400} h={110} a={'"iPhone"'} tone={ACC} />
            <Box x={600} y={450} w={400} h={110} a="iPhone19,2" />
          </g>
          <T x={280} y={610} c={ACC} o={on(p, 0.48)}>information gone</T>
          <T x={800} y={610} o={on(p, 0.48)}>can be named later</T>
          <T x={540} y={676} c={MUT} o={on(p, 0.64)}>A guess is worse than a gap.</T>
        </g>
      )
    },
  },
]
export default motions
