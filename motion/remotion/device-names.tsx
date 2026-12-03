import React from 'react'
import { registerRoot } from 'remotion'
import { ACC, Arrow, BG, Box, Dot, INK, MUT, recap, root, seg, T } from './kit'

// phone on the left, what the server has stored on the right
const Send: React.FC<{ p: number; second: string; tone: string }> = ({ p, second, tone }) => (
  <g>
    <rect x={60} y={170} width={180} height={330} rx={30} fill={BG} stroke={INK} strokeWidth={3} />
    <rect x={122} y={190} width={56} height={14} rx={7} fill={INK} />
    <T x={150} y={348}>one phone</T>
    <rect x={580} y={130} width={440} height={420} rx={18} fill={BG} stroke={INK} strokeWidth={3} />
    <T x={800} y={184} c={MUT}>server</T>
    {[['login', 'iPhone 13', 250, 0.08], ['later call', second, 410, 0.34]].map(([label, value, y, t0]) => {
      const e = [240, y as number, 580, y as number], t = t0 as number
      return (
        <g key={label}>
          <T x={405} y={(y as number) - 24} c={MUT}>{label}</T>
          <Arrow e={e} />
          <Dot e={e} k={seg(p, t, t + 0.2)} c={tone} />
          <rect x={620} y={(y as number) - 44} width={360} height={88} rx={12} fill={BG} stroke={MUT} strokeWidth={2} strokeDasharray="8 8" />
          <g opacity={seg(p, t + 0.2, t + 0.26)}>
            <rect x={620} y={(y as number) - 44} width={360} height={88} rx={12} fill={BG} stroke={tone} strokeWidth={5} />
            <T x={800} y={(y as number) + 12}>{value}</T>
          </g>
        </g>
      )
    })}
  </g>
)

registerRoot(root('device-names', [
  {
    sec: 7, title: 'Two functions name the phone',
    draw: (p) => (
      <g>
        <Send p={p} second="iPhone, iOS 17.6" tone={ACC} />
        <T x={800} y={518} c={ACC} s={40} w={700} o={seg(p, 0.64, 0.72)}>two devices</T>
        <T x={540} y={640} c={MUT} o={seg(p, 0.7, 0.78)}>Both strings are true. Neither request looks wrong alone.</T>
      </g>
    ),
  },
  {
    sec: 6, title: 'One function names the phone',
    draw: (p) => (
      <g>
        <Send p={p} second="iPhone 13" tone={INK} />
        <T x={800} y={518} s={40} w={700} o={seg(p, 0.62, 0.7)}>one device</T>
        <T x={540} y={640} c={MUT} o={seg(p, 0.68, 0.76)}>Say it the same way everywhere it is sent.</T>
      </g>
    ),
  },
  {
    sec: 6, title: 'Compute once, then copy',
    draw: (p) => {
      const up = [440, 360, 640, 245], down = [440, 360, 640, 475]
      return (
        <g>
          <Box x={80} y={300} w={360} h={120} a="stored value" b="iPhone 13" hot={seg(p, 0.08, 0.2)} />
          <Arrow e={up} /><Arrow e={down} />
          <Dot e={up} k={seg(p, 0.25, 0.55)} /><Dot e={down} k={seg(p, 0.25, 0.55)} />
          <Box x={640} y={185} w={360} h={120} a="later payload" b="copies it" hot={seg(p, 0.55, 0.62)} />
          <Box x={640} y={415} w={360} h={120} a="later payload" b="copies it" hot={seg(p, 0.55, 0.62)} />
          <T x={540} y={640} c={MUT} o={seg(p, 0.62, 0.7)}>Fix the source and the copies are fixed too.</T>
        </g>
      )
    },
  },
  {
    sec: 8, title: 'The name table behind it',
    draw: (p) => {
      const row = (y: number, id: string, out: string, t: number, tone: string, note: string) => (
        <g opacity={seg(p, t, t + 0.05)}>
          <Box x={60} y={y} w={300} h={100} a={id} />
          <Arrow e={[360, y + 50, 430, y + 50]} />
          <Arrow e={[650, y + 50, 720, y + 50]} />
          <Dot e={[360, y + 50, 720, y + 50]} k={seg(p, t + 0.05, t + 0.2)} />
          <g opacity={seg(p, t + 0.18, t + 0.24)}>
            <Box x={720} y={y} w={300} h={100} a={out} tone={tone} />
            <T x={870} y={y + 142} c={MUT} s={32}>{note}</T>
          </g>
        </g>
      )
      const wrong = seg(p, 0.3, 0.38)
      return (
        <g>
          <Box x={430} y={190} w={220} h={330} a="table" />
          {row(190, 'iPhone18,4', 'iPhone Air', 0.06, INK, 'row fixed')}
          <g opacity={wrong}>
            <T x={870} y={366} c={ACC} s={32}>was "iPhone 17 Air"</T>
            <line x1={720} y1={355} x2={720 + 300 * seg(p, 0.38, 0.46)} y2={355} stroke={ACC} strokeWidth={4} />
          </g>
          {row(420, 'no row yet', 'the raw id', 0.52, ACC, 'ugly, but true')}
          <T x={540} y={650} c={MUT} o={seg(p, 0.78, 0.86)}>Copy rows from what Apple ships. Never guess.</T>
        </g>
      )
    },
  },
  recap(['One fact, one function, one string', 'Compare payloads, not just requests', 'Fill tables from a vendor file', 'On a miss, send the raw value']),
]))
