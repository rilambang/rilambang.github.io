// Open Graph cards for 2022–2025 Wrapped. Writes wrapped-og-<year>.svg beside
// wrapped-og-card.svg and renders site/assets/wrapped/og-<year>.png. Needs rsvg-convert.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { WRAPPED_PAST, WRAPPED_THEMES } from '../site/wrapped.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const n = (x) => x.toLocaleString('en-US')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const OG_SUB = {
  2025: 'PIJAR begins and side quests fill the gaps.',
  2024: 'Another year of Indihome Eazy and Antares Eazy.',
  2023: 'One year of commits on Indihome Eazy and Antares Eazy.',
  2022: 'A two-commit prologue, dated 29 December.',
}

const card = (Y) => {
  const projectWord = Y.projects === 1 ? 'project' : 'projects'
  const repoWord = Y.repos === 1 ? 'repo' : 'repos'
  const T = WRAPPED_THEMES[Y.year] || WRAPPED_THEMES[2026]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${T.bg1}"/>
      <stop offset="0.48" stop-color="${T.bg2}"/>
      <stop offset="1" stop-color="${T.bg3}"/>
    </linearGradient>
    <radialGradient id="pink" cx="0.86" cy="0.08" r="0.7">
      <stop offset="0" stop-color="${T.ink}" stop-opacity="0.42"/>
      <stop offset="1" stop-color="${T.ink}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="wine" cx="0.08" cy="0.98" r="0.75">
      <stop offset="0" stop-color="${T.glow2}" stop-opacity="0.8"/>
      <stop offset="1" stop-color="${T.glow2}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ink" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${T.pencil}"/>
      <stop offset="1" stop-color="${T.ink}"/>
    </linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.035"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.07"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#pink)"/>
  <rect width="1200" height="630" fill="url(#wine)"/>
  <g font-family="'Helvetica Neue', Helvetica, Arial, sans-serif">
    <rect x="36" y="36" width="1128" height="558" rx="30" fill="url(#panel)" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5"/>
    <text x="82" y="104" font-size="16" font-weight="700" letter-spacing="4" fill="${T.ink}">RILAMBANG.COM</text>
    <text x="1118" y="104" font-size="16" font-weight="700" letter-spacing="4" fill="${T.ink}" text-anchor="end">${Y.year} WRAPPED</text>
    <text x="82" y="235" font-size="104" font-weight="800" letter-spacing="-4" fill="${T.pencil}">${Y.year}, wrapped.</text>
    <text x="86" y="294" font-size="28" font-weight="500" fill="${T.lead}">${esc(OG_SUB[Y.year])}</text>
    <text x="86" y="384" font-size="42" font-weight="800" letter-spacing="-1.5" fill="url(#ink)">${n(Y.commits)} commits  ·  ${Y.projects} ${projectWord}  ·  ${Y.repos} ${repoWord}</text>
    <g font-size="18" font-weight="600" fill="${T.pencil}">
      <rect x="86" y="428" width="182" height="42" rx="21" fill="${T.ink}" fill-opacity="0.10" stroke="${T.ink}" stroke-opacity="0.24"/>
      <text x="105" y="455">${n(Y.activeDays)} active ${Y.activeDays === 1 ? 'day' : 'days'}</text>
      <rect x="280" y="428" width="156" height="42" rx="21" fill="${T.ink}" fill-opacity="0.10" stroke="${T.ink}" stroke-opacity="0.24"/>
      <text x="299" y="455">${Y.longestStreak}-day streak</text>
      <rect x="448" y="428" width="218" height="42" rx="21" fill="${T.ink}" fill-opacity="0.10" stroke="${T.ink}" stroke-opacity="0.24"/>
      <text x="467" y="455">${esc(Y.languages[0].name)} · ${n(Y.languages[0].commits)} commits</text>
    </g>
    <text x="82" y="536" font-size="20" font-weight="700" fill="${T.pencil}">Muhammad Ilham Rilambang</text>
    <text x="1118" y="536" font-size="14" font-weight="500" letter-spacing="1.5" fill="${T.lead}" text-anchor="end">${Y.rangePill.toUpperCase()}</text>
  </g>
</svg>
`
}

for (const Y of Object.values(WRAPPED_PAST)) {
  const svg = card(Y)
  const src = path.join(ROOT, `wrapped-og-${Y.year}.svg`)
  const out = path.join(ROOT, 'site', 'assets', 'wrapped', `og-${Y.year}.png`)
  fs.writeFileSync(src, svg)
  execFileSync('rsvg-convert', ['-w', '1200', '-h', '630', '-o', out, src])
  console.log(`wrapped-og-${Y.year}.svg -> ${path.relative(ROOT, out)}`)
}
