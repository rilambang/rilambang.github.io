// 2022–2026 Wrapped — the story decks. Numbers come from local git history of
// the work repos under ~/Work (author Ilham / rilambang, deduped by commit
// hash). No analytics, no tracking, no dependencies.

export const WRAPPED = {
  name: 'Muhammad Ilham Rilambang',
  asOf: '18 December 2026',
  commits: 2261,
  activeDays: 132,
  daysSoFar: 352,
  projects: 6,
  longestStreak: 37,
  streakRange: '28 September – 3 November',
  busiestMonth: 'October',
  busiestMonthCommits: 1339,
  monthShare: 59,
  months: [25, 2, 11, 13, 28, 14, 23, 23, 74, 1339, 426, 283],
  topDay: { date: '22 October', commits: 178 },
  peakHour: { label: '17:00', count: 166 },
  hours: [89, 62, 32, 22, 18, 35, 56, 62, 70, 103, 149, 134, 120, 148, 122, 163, 143, 166, 142, 86, 84, 87, 72, 96],
  topWeekday: { name: 'Thursday', count: 414 },
  languages: [
    { name: 'Swift', commits: 1298 },
    { name: 'Markdown', commits: 774 },
    { name: 'Python', commits: 113 },
    { name: 'TypeScript', commits: 105 },
    { name: 'Shell', commits: 100 },
    { name: 'HTML', commits: 85 },
    { name: 'JavaScript', commits: 77 },
    { name: 'SQL', commits: 77 },
    { name: 'CSS', commits: 37 },
  ],
  ranked: [
    { name: 'PIJAR iOS app', commits: 1903, days: 117, span: 'Jan – Dec' },
    { name: 'Ops dashboard', commits: 153, days: 8, span: 'Dec' },
    { name: 'AI-native delivery setup', commits: 79, days: 39, span: 'Oct – Dec' },
    { name: 'rilambang.com', commits: 67, days: 16, span: 'Oct – Dec' },
    { name: 'TechFlops', commits: 49, days: 17, span: 'Nov – Dec' },
    { name: 'Side experiments', commits: 10, days: 6, span: 'Feb – Dec' },
  ],
  posts: 24,
  figures: 38,
  siteCommits: 67,
  siteAsOf: 'rilambang.github.io/wrapped',
  milestone: {
    rank: 3,
    ipadRank: 6,
    date: '29 September 2026',
    dateShort: '29 Sep 2026',
    source: 'Sensor Tower',
    sourceUrl: 'https://app.sensortower.com/overview/6746177919?country=ID',
  },
}

export const WRAPPED_YEARS = [2022, 2023, 2024, 2025, 2026]

// One palette per Wrapped year. 2026 keeps the site's burgundy glass; each past
// year gets its own accent and field. Shared by the deck CSS and the share cards.
export const WRAPPED_THEMES = {
  2026: {
    pencil: '#fcf0f3', lead: '#d6b9c1', ink: '#ff8aa3',
    onInk: '#2a0b18', inkHover: '#ffa8ba',
    bg0: '#12050a', bg1: '#3b0e20', bg2: '#1a0a10', bg3: '#0a0306',
    field1: '#2b0b18', field2: '#1a0a10', field3: '#0c0407',
    glow1: '#ff8aa3', glow2: '#7a1c3a',
    haloA: 'rgba(255, 138, 163, 0.2)', haloB: 'rgba(122, 28, 58, 0.55)',
    orbA: 'rgba(255, 138, 163, 0.32)', orbB: 'rgba(122, 28, 58, 0.8)',
    avatarA: '#ff8aa3', avatarB: '#7a1c3a', avatarInk: '#fff',
    rule: 'rgba(255, 255, 255, 0.14)', edge: 'rgba(255, 255, 255, 0.16)',
    card: 'rgba(255, 255, 255, 0.06)', pill: 'rgba(255, 255, 255, 0.08)',
    linkLine: 'rgba(255, 138, 163, 0.45)', toast: 'rgba(18, 5, 10, 0.92)',
    pulse: 'rgba(255, 138, 163, 0.55)',
  },
  2025: {
    pencil: '#f5efff', lead: '#cbbce6', ink: '#c3a6ff',
    onInk: '#1f0f42', inkHover: '#d3bcff',
    bg0: '#080416', bg1: '#2d1959', bg2: '#180e36', bg3: '#060310',
    field1: '#2d1959', field2: '#180e36', field3: '#060310',
    glow1: '#c3a6ff', glow2: '#5b2fa8',
    haloA: 'rgba(195, 166, 255, 0.2)', haloB: 'rgba(91, 47, 168, 0.58)',
    orbA: 'rgba(195, 166, 255, 0.3)', orbB: 'rgba(91, 47, 168, 0.8)',
    avatarA: '#d3bcff', avatarB: '#9571e2', avatarInk: '#1f0f42',
    rule: 'rgba(195, 166, 255, 0.23)', edge: 'rgba(195, 166, 255, 0.23)',
    card: 'rgba(195, 166, 255, 0.08)', pill: 'rgba(195, 166, 255, 0.11)',
    linkLine: 'rgba(195, 166, 255, 0.45)', toast: 'rgba(8, 4, 22, 0.94)',
    pulse: 'rgba(195, 166, 255, 0.55)',
  },
  2024: {
    pencil: '#eef4ff', lead: '#b9c5e6', ink: '#7cc4ff',
    onInk: '#061a36', inkHover: '#9bd3ff',
    bg0: '#050b1c', bg1: '#182b66', bg2: '#0d1738', bg3: '#030714',
    field1: '#182b66', field2: '#0d1738', field3: '#030714',
    glow1: '#7cc4ff', glow2: '#2747a8',
    haloA: 'rgba(124, 196, 255, 0.2)', haloB: 'rgba(39, 71, 168, 0.58)',
    orbA: 'rgba(124, 196, 255, 0.3)', orbB: 'rgba(39, 71, 168, 0.8)',
    avatarA: '#9bd3ff', avatarB: '#4b94e8', avatarInk: '#061a36',
    rule: 'rgba(124, 196, 255, 0.23)', edge: 'rgba(124, 196, 255, 0.23)',
    card: 'rgba(124, 196, 255, 0.08)', pill: 'rgba(124, 196, 255, 0.11)',
    linkLine: 'rgba(124, 196, 255, 0.45)', toast: 'rgba(5, 11, 28, 0.94)',
    pulse: 'rgba(124, 196, 255, 0.55)',
  },
  2023: {
    pencil: '#eefbf5', lead: '#b4d2c6', ink: '#58e6b8',
    onInk: '#04251c', inkHover: '#7eedc8',
    bg0: '#04120f', bg1: '#0b332b', bg2: '#08201c', bg3: '#020b09',
    field1: '#0b332b', field2: '#08201c', field3: '#020b09',
    glow1: '#58e6b8', glow2: '#156b58',
    haloA: 'rgba(88, 230, 184, 0.2)', haloB: 'rgba(21, 107, 88, 0.6)',
    orbA: 'rgba(88, 230, 184, 0.3)', orbB: 'rgba(21, 107, 88, 0.8)',
    avatarA: '#7eedc8', avatarB: '#39bf9b', avatarInk: '#04251c',
    rule: 'rgba(88, 230, 184, 0.22)', edge: 'rgba(88, 230, 184, 0.22)',
    card: 'rgba(88, 230, 184, 0.07)', pill: 'rgba(88, 230, 184, 0.1)',
    linkLine: 'rgba(88, 230, 184, 0.45)', toast: 'rgba(4, 18, 15, 0.94)',
    pulse: 'rgba(88, 230, 184, 0.55)',
  },
  2022: {
    pencil: '#fdf1e1', lead: '#d9c0a3', ink: '#ffb45c',
    onInk: '#2a1404', inkHover: '#ffc57d',
    bg0: '#140a04', bg1: '#3a1b08', bg2: '#1c0d06', bg3: '#0b0502',
    field1: '#3a1b08', field2: '#1c0d06', field3: '#0b0502',
    glow1: '#ffb45c', glow2: '#9a4612',
    haloA: 'rgba(255, 180, 92, 0.2)', haloB: 'rgba(154, 70, 18, 0.55)',
    orbA: 'rgba(255, 180, 92, 0.32)', orbB: 'rgba(154, 70, 18, 0.8)',
    avatarA: '#ffc57d', avatarB: '#c97624', avatarInk: '#2a1404',
    rule: 'rgba(255, 180, 92, 0.24)', edge: 'rgba(255, 180, 92, 0.24)',
    card: 'rgba(255, 180, 92, 0.08)', pill: 'rgba(255, 180, 92, 0.11)',
    linkLine: 'rgba(255, 180, 92, 0.45)', toast: 'rgba(22, 11, 4, 0.94)',
    pulse: 'rgba(255, 180, 92, 0.55)',
  },
}

const themeVars = (year) => {
  const T = WRAPPED_THEMES[year] || WRAPPED_THEMES[2026]
  return Object.entries(T)
    .map(([k, v]) => `--wp-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`).replace(/([a-z])(\d)/g, '$1-$2')}:${v}`)
    .join(';')
}

// Same repo scan as 2026, grouped by public project or generic layer so no
// internal module or tool names reach the page.
export const WRAPPED_PAST = {
  2025: {
    year: 2025, commits: 114, activeDays: 48, daysInYear: 365, projects: 2, repos: 11,
    firstShort: '9 Apr', lastShort: '22 Dec', spanShort: '9 Apr – 22 Dec', rangePill: '9 Apr – 22 Dec 2025',
    coverSub: 'PIJAR begins and side quests fill the gaps — from 9 April to 22 December.',
    totalSub: 'About 2 commits for every day you touched a keyboard — and 48 active days out of 365.',
    months: [0, 0, 0, 14, 0, 5, 44, 6, 16, 4, 13, 12], topMonthIdx: 6, topMonthName: 'July', topMonthCommits: 44, monthShare: 39,
    monthBody: '44 commits in July alone. The history starts in April and runs to 22 December.',
    longestStreak: 3, streakSub: '30 June – 2 July: at least one commit every single day.',
    topDay: { date: '9 July', commits: 8 },
    ranked: [{ name: 'PIJAR', commits: 103 }, { name: 'Side experiments', commits: 11 }],
    rankNote: 'PIJAR took 90% of everything. Side experiments shared the other 11 commits across eight repositories.',
    spotlight: {
      kicker: '#1 project', word: 'PIJAR', title: '103 commits across 3 repositories.',
      body: 'PIJAR enters the history in April and runs to December: SwiftUI with MVVM and Clean Architecture for the school exam app.',
      pills: ['90% of your commits', 'Apr → Dec'], link: '#work', linkLabel: 'PIJAR on rilambang.com →',
    },
    languages: [{ name: 'Swift', commits: 81 }, { name: 'Markdown', commits: 12 }],
    langSub: 'Seven in ten commits touched Swift.',
    langNote: 'Two languages in all: Swift and Markdown.',
    peakHour: { idx: 9, label: '09:00', count: 16 }, topHours: [9], secondHour: { label: '14:00', count: 15 },
    hours: [0, 0, 0, 0, 0, 1, 0, 1, 13, 16, 12, 8, 3, 14, 15, 13, 9, 5, 2, 0, 1, 1, 0, 0],
    topWeekday: { name: 'Wednesday', count: 37 },
    rhythmTitle: '9am was your sharpest hour.',
    rhythmBody: '16 commits landed in the 09:00 hour. Wednesdays carried the week with 37.',
    topProject: { name: 'PIJAR', commits: 103, share: 90 },
    dateLabel: '2025 · 9 Apr – 22 Dec', url: 'rilambang.github.io/wrapped/2025',
  },
  2024: {
    year: 2024, commits: 227, activeDays: 65, daysInYear: 366, projects: 1, repos: 14,
    firstShort: '16 Jan', lastShort: '24 Dec', spanShort: '16 Jan – 24 Dec', rangePill: '16 Jan – 24 Dec 2024',
    coverSub: 'Another year of Indihome Eazy and Antares Eazy — from 16 January to 24 December.',
    totalSub: 'About 3½ commits for every day you touched a keyboard — and 65 active days out of 366.',
    months: [14, 29, 20, 6, 13, 14, 22, 37, 39, 13, 4, 16], topMonthIdx: 8, topMonthName: 'September', topMonthCommits: 39, monthShare: 17,
    monthBody: '39 commits in September alone. The quietest month was November, with 4. December is counted to the 24th.',
    longestStreak: 4, streakSub: '20 May – 23 May: at least one commit every single day.',
    topDay: { date: '11 July', commits: 11 },
    ranked: [{ name: 'App targets', commits: 122 }, { name: 'Shared modules', commits: 96 }, { name: 'Tooling', commits: 9 }],
    rankNote: 'One project, fourteen repositories. App targets and shared modules took 96% of the year.',
    spotlight: {
      kicker: '#1 project', word: 'Indihome', title: '122 app commits, plus 96 in modules.',
      body: 'Another year on Indihome Eazy and Antares Eazy: moving the flagship from UIKit to SwiftUI and from MVC to modular Clean Architecture without breaking it.',
      pills: ['1 project · 14 repos', 'Jan → Dec'], link: '#work', linkLabel: 'Indihome on rilambang.com →',
    },
    languages: [{ name: 'Swift', commits: 127 }, { name: 'Python', commits: 6 }, { name: 'Markdown', commits: 5 }],
    langSub: 'More than half the year touched Swift.',
    langNote: 'Three languages in all: Swift, Python and Markdown.',
    peakHour: { idx: 8, label: '08:00', count: 28 }, topHours: [8], secondHour: { label: '14:00', count: 25 },
    hours: [6, 2, 0, 2, 1, 0, 4, 2, 28, 21, 12, 22, 17, 14, 25, 20, 11, 12, 5, 3, 10, 5, 3, 2],
    topWeekday: { name: 'Wednesday', count: 61 },
    rhythmTitle: '8am was your sharpest hour.',
    rhythmBody: '28 commits landed in the 08:00 hour. Wednesdays carried the week with 61.',
    topProject: { name: 'Indihome Eazy & Antares Eazy', commits: 227, share: 100 },
    dateLabel: '2024 · 16 Jan – 24 Dec', url: 'rilambang.github.io/wrapped/2024',
  },
  2023: {
    year: 2023, commits: 273, activeDays: 74, daysInYear: 365, projects: 1, repos: 7,
    firstShort: '2 Jan', lastShort: '22 Dec', spanShort: '2 Jan – 22 Dec', rangePill: '2 Jan – 22 Dec 2023',
    coverSub: 'One year of commits on Indihome Eazy and Antares Eazy — from 2 January to 22 December.',
    totalSub: 'About 4 commits for every day you touched a keyboard — and 74 active days out of 365.',
    months: [13, 10, 31, 7, 6, 12, 13, 24, 24, 46, 59, 28], topMonthIdx: 10, topMonthName: 'November', topMonthCommits: 59, monthShare: 22,
    monthBody: '59 commits in November alone. The quietest month was May, with 6. December is counted to the 22nd.',
    longestStreak: 4, streakSub: '13 November – 16 November: at least one commit every single day.',
    topDay: { date: '13 December', commits: 16 },
    ranked: [{ name: 'App targets', commits: 185 }, { name: 'Shared modules', commits: 88 }],
    rankNote: 'One project, seven repositories: the app targets and the shared modules they lean on.',
    spotlight: {
      kicker: '#1 project', word: 'Indihome', title: '185 app commits, plus 88 in modules.',
      body: 'Part of the 2022–2025 run on Indihome Eazy and Antares Eazy: the move from UIKit to SwiftUI and from MVC to modular Clean Architecture.',
      pills: ['1 project · 7 repos', 'Jan → Dec'], link: '#work', linkLabel: 'Indihome on rilambang.com →',
    },
    languages: [{ name: 'Swift', commits: 159 }, { name: 'Shell', commits: 7 }],
    langSub: 'More than half the year touched Swift.',
    langNote: 'Two languages in all: Swift and Shell.',
    peakHour: { idx: 9, label: '09:00', count: 34 }, topHours: [9], secondHour: { label: '14:00', count: 32 },
    hours: [1, 7, 7, 5, 5, 1, 4, 7, 17, 34, 28, 29, 12, 12, 32, 15, 11, 13, 4, 6, 6, 7, 5, 5],
    topWeekday: { name: 'Tuesday', count: 101 },
    rhythmTitle: '9am was your sharpest hour.',
    rhythmBody: '34 commits landed in the 09:00 hour. Tuesdays carried the week with 101.',
    topProject: { name: 'Indihome Eazy & Antares Eazy', commits: 273, share: 100 },
    dateLabel: '2023 · 2 Jan – 22 Dec', url: 'rilambang.github.io/wrapped/2023',
  },
  2022: {
    year: 2022, commits: 2, activeDays: 1, daysInYear: 365, projects: 1, repos: 1,
    firstShort: '29 Dec', lastShort: '29 Dec', spanShort: '29 Dec', rangePill: '29 Dec 2022',
    coverSub: 'A two-commit prologue, dated 29 December.',
    totalSub: 'Two commits on the only active day in this history — 1 day out of 365.',
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2], topMonthIdx: 11, topMonthName: 'December', topMonthCommits: 2, monthShare: 100,
    monthTitle: 'December was the whole year.',
    monthBody: 'Two commits, both on 29 December. Every other month is a zero — the history starts here.',
    longestStreak: 1, streakSub: '29 December: the one active day in this history.',
    topDay: { date: '29 December', commits: 2 },
    ranked: [{ name: 'App targets', commits: 2 }],
    rankNote: 'One project, one repository, one day.',
    spotlight: {
      kicker: 'Where it started', word: 'Indihome', title: 'Two commits on 29 December.',
      body: 'The local history opens with two commits in the Eazy iOS repo — the first lines of the Indihome Eazy and Antares Eazy work that fills the next two years.',
      pills: ['1 project · 1 repo', '29 Dec'], link: '#work', linkLabel: 'Indihome on rilambang.com →',
    },
    languages: [{ name: 'Swift', commits: 2 }],
    langSub: 'Both commits, both Swift.',
    langNote: 'One language: Swift.',
    peakHour: { idx: 14, label: '14:00', count: 1 }, topHours: [14, 17], secondHour: { label: '17:00', count: 1 },
    hours: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    topWeekday: { name: 'Thursday', count: 2 },
    rhythmTitle: 'Two commits, one Thursday.',
    rhythmBody: 'One at 14:00 and one at 17:00. Thursday took both.',
    topProject: { name: 'Indihome Eazy & Antares Eazy', commits: 2, share: 100 },
    dateLabel: '2022 · 29 Dec', url: 'rilambang.github.io/wrapped/2022',
  },
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const n = (x) => x.toLocaleString('en-US')
const MONTH_LABELS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function yearNav(current, isRoot) {
  const href = (y) => isRoot
    ? (y === 2026 ? './' : `${y}/`)
    : (y === 2026 ? '../' : (y === current ? './' : `../${y}/`))
  return `<nav class="wr__years" aria-label="Wrapped by year">${WRAPPED_YEARS.map((y) =>
    `<a class="wr__year${y === current ? ' is-current' : ''}" href="${href(y)}"${y === current ? ' aria-current="page"' : ''} aria-label="${y} Wrapped" title="${y} Wrapped">'${String(y).slice(2)}</a>`).join('')}</nav>`
}

function deck({ year, slides, stats, root, isRoot }) {
  const segments = slides.map((s, i) => `<button type="button" class="wr__seg" data-goto="${i}" aria-label="Go to slide ${i + 1}: ${esc(s.label)}"><i></i></button>`).join('')
  const slideHtml = slides.map((s, i) => `
      <article class="wr-slide ${s.cls || ''}" data-slide="${i}" data-dur="${s.dur}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}: ${esc(s.label)}"${i === 0 ? ' aria-hidden="false"' : ' aria-hidden="true"'}>${s.html}
      </article>`).join('')

  return `
<div class="wr" id="wr" data-total="${slides.length}" data-year="${year}" style="${themeVars(year)}">
  <div class="wr__prog" role="group" aria-label="Slides">${segments}</div>
  <header class="wr__top">
    <a class="wr__who" href="${root}" aria-label="Ilham Rilambang — back to rilambang.com">
      <span class="wr__avatar" aria-hidden="true">IR</span>
      <span class="wr__who-t">Ilham Rilambang<small>${year} Wrapped</small></span>
    </a>
    <div class="wr__top-right">
      ${yearNav(year, isRoot)}
      <button type="button" class="wr__pause" id="wr-pause" aria-label="Pause autoplay" aria-pressed="false">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path class="wr__ico-pause" d="M3 2h3.4v12H3zM9.6 2H13v12H9.6z"/><path class="wr__ico-play" d="M4 2l9 6-9 6z"/></svg>
      </button>
    </div>
  </header>
  <main class="wr__stage" id="wr-stage">${slideHtml}
  </main>
  <footer class="wr__foot">
    <button type="button" class="wr__arrow" data-dir="-1" aria-label="Previous slide"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M10.2 2.4L4.6 8l5.6 5.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="wr__foot-mid">
      <span class="wr__count" aria-live="polite"><b id="wr-cur">1</b> / ${slides.length}</span>
      <div class="wr__acts">
        <button type="button" class="wr__act" data-wr-save aria-label="Save this slide as a PNG">Save</button>
        <button type="button" class="wr__act" data-wr-share aria-label="Share this slide">Share</button>
      </div>
    </div>
    <button type="button" class="wr__arrow" data-dir="1" aria-label="Next slide"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5.8 2.4L11.4 8l-5.6 5.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  </footer>
  <div class="wr__toast" role="status" aria-live="polite"></div>
</div>
<script type="application/json" id="wr-stats">${JSON.stringify(stats).replace(/</g, '\\u003c')}</script>`
}

export function wrappedBody(root = '../', isRoot = true) {
  const W = WRAPPED
  const maxMonth = Math.max(...W.months)
  const maxLang = W.languages[0].commits
  const maxRank = W.ranked[0].commits
  const maxHour = Math.max(...W.hours)
  const monthAria = MONTH_NAMES.map((m, i) => `${m} ${n(W.months[i])}`).join(', ')

  const rankRows = W.ranked.map((p, i) => `
        <li class="wr-rank__row rv" style="--d:${(0.08 + i * 0.06).toFixed(2)}s">
          <span class="wr-rank__n">${i + 1}</span>
          <span class="wr-rank__name">${esc(p.name)}</span>
          <span class="wr-rank__val">${n(p.commits)}</span>
          <span class="wr-rank__track"><i class="wr-bar wr-bar--x" style="--w:${(p.commits / maxRank).toFixed(4)};--d:${(0.16 + i * 0.06).toFixed(2)}s"></i></span>
        </li>`).join('')

  const monthCols = W.months.map((v, i) => {
    const month = i === 9
    return `
          <div class="wr-chart__col${month ? ' is-top' : ''}" title="${MONTH_NAMES[i]}: ${n(v)} commits">
            ${month ? `<span class="wr-chart__val">${n(v)}</span>` : '<span class="wr-chart__val" aria-hidden="true"></span>'}
            <span class="wr-chart__bar-wrap"><i class="wr-bar wr-bar--y" style="--h:${(v / maxMonth).toFixed(4)};--d:${(0.08 + i * 0.035).toFixed(3)}s"></i></span>
            <span class="wr-chart__m" aria-hidden="true">${MONTH_LABELS[i]}</span>
          </div>`
  }).join('')

  const langRows = W.languages.slice(0, 5).map((l, i) => `
          <li class="wr-lang rv" style="--d:${(0.08 + i * 0.06).toFixed(2)}s">
            <span class="wr-lang__name">${esc(l.name)}</span>
            <span class="wr-lang__track"><i class="wr-bar wr-bar--x" style="--w:${(l.commits / maxLang).toFixed(4)};--d:${(0.16 + i * 0.06).toFixed(2)}s"></i></span>
            <span class="wr-lang__val">${n(l.commits)}</span>
          </li>`).join('')

  const dots = Array.from({ length: W.longestStreak }, (_, i) => `<i class="wr-dot" style="--i:${i}"></i>`).join('')
  const dotCols = Math.min(10, W.longestStreak)

  const hourBars = W.hours.map((v, h) => `
          <div class="wr-hours__col${h === 17 ? ' is-top' : ''}" title="${String(h).padStart(2, '0')}:00 — ${n(v)} commits">
            <span class="wr-hours__bar-wrap"><i class="wr-bar wr-bar--y" style="--h:${(v / maxHour).toFixed(4)};--d:${(0.08 + h * 0.018).toFixed(3)}s"></i></span>
          </div>`).join('')

  const stats = {
    name: W.name,
    year: 2026,
    asOf: W.asOf,
    commits: W.commits,
    projects: W.projects,
    activeDays: W.activeDays,
    streak: W.longestStreak,
    topProject: W.ranked[0].name,
    topProjectCommits: W.ranked[0].commits,
    topProjectShare: 84,
    topLanguage: W.languages[0].name,
    topLanguageCommits: W.languages[0].commits,
    fourth: { value: W.posts, label: 'posts' },
    months: W.months,
    topMonthIndex: 9,
    hours: W.hours,
    topHours: [W.peakHour.label ? parseInt(W.peakHour.label, 10) : 17],
    milestone: W.milestone,
    dateLabel: '2026, so far · 18 Dec 2026',
    url: W.siteAsOf,
  }

  const slides = [
    {
      dur: 6500,
      label: 'Cover',
      cls: 'wr-slide--cover',
      html: `
        <div class="wr-ghost" aria-hidden="true">2026</div>
        <p class="wr-kicker rv">${esc(W.name)}</p>
        <h1 class="wr-title wr-title--xl rv" style="--d:.08s">2026,<br>wrapped.</h1>
        <p class="wr-sub rv" style="--d:.16s">One year of commits, projects and things shipped — from 5 January to 18 December.</p>
        <div class="wr-pills rv" style="--d:.24s">
          <span>${n(W.commits)} commits</span><span>${W.projects} projects</span><span>${W.posts} posts</span>
        </div>
        <p class="wr-tap rv" style="--d:.32s"><i class="wr-tap__dot" aria-hidden="true"></i>Tap, swipe or use ← →</p>`,
    },
    {
      dur: 6000,
      label: 'Total commits',
      html: `
        <p class="wr-kicker rv">Total commits</p>
        <p class="wr-big wr-big--count rv" data-count="${W.commits}" style="--d:.06s">${n(W.commits)}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">across ${W.projects} projects.</h2>
        <p class="wr-sub rv" style="--d:.18s">About 17 commits for every day you touched a keyboard — and ${W.activeDays} active days out of ${W.daysSoFar} so far this year.</p>
        <div class="wr-pills rv" style="--d:.24s">
          <span>5 Jan – 18 Dec 2026</span><span>${W.activeDays} active days</span>
        </div>`,
    },
    {
      dur: 8000,
      label: 'Top projects',
      html: `
        <p class="wr-kicker rv">Your top projects</p>
        <h2 class="wr-title rv" style="--d:.05s">Where the commits went.</h2>
        <ol class="wr-rank">${rankRows}
        </ol>
        <p class="wr-sub wr-sub--small rv" style="--d:.48s">PIJAR took 84% of everything. The other five projects shared 358 commits.</p>`,
    },
    {
      dur: 7000,
      label: 'Number one project',
      cls: 'wr-slide--pijar',
      html: `
        <p class="wr-kicker rv">#1 project</p>
        <p class="wr-big wr-big--word rv" style="--d:.06s">PIJAR</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">${n(1903)} commits across ${117} active days.</h2>
        <p class="wr-sub rv" style="--d:.18s">Lead iOS engineer on the exam app from January to December: exam flows, one sign-in across app and web, clearer error messages — and a December motion pass that honours Reduce Motion.</p>
        <div class="wr-pills rv" style="--d:.26s">
          <span>84% of your commits</span><span>Jan → Dec</span>
        </div>
        <a class="wr-link rv" style="--d:.32s" href="${root}#work">PIJAR on rilambang.com →</a>`,
    },
    {
      dur: 7000,
      label: 'App Store milestone',
      html: `
        <p class="wr-kicker rv">App Store · Indonesia</p>
        <p class="wr-big rv" style="--d:.06s">#${W.milestone.rank}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">in Education.</h2>
        <p class="wr-sub rv" style="--d:.18s">Sensor Tower's ranking history puts PIJAR at No.&nbsp;${W.milestone.rank} on Indonesia's free Education chart for iPhone on ${esc(W.milestone.date)}. It also reached No.&nbsp;${W.milestone.ipadRank} on iPad that day.</p>
        <div class="wr-pills rv" style="--d:.26s">
          <span>#${W.milestone.rank} · iPhone</span><span>#${W.milestone.ipadRank} · iPad</span><span>${esc(W.milestone.dateShort)}</span>
        </div>
        <a class="wr-link rv" style="--d:.32s" href="${W.milestone.sourceUrl}" target="_blank" rel="noopener">Sensor Tower category rankings →</a>`,
    },
    {
      dur: 7800,
      label: 'Busiest month',
      html: `
        <p class="wr-kicker rv">Your busiest month</p>
        <h2 class="wr-title rv" style="--d:.05s">October took <em>${W.monthShare}%</em> of the year.</h2>
        <div class="wr-chart rv" style="--d:.1s" role="img" aria-label="Commits by month in 2026: ${esc(monthAria)}.">${monthCols}
        </div>
        <p class="wr-sub wr-sub--small rv" style="--d:.36s">${n(W.busiestMonthCommits)} commits in October alone. The quietest month was February, with 2. December is counted to the 18th.</p>`,
    },
    {
      dur: 6500,
      label: 'Longest streak',
      html: `
        <p class="wr-kicker rv">Your longest streak</p>
        <p class="wr-big wr-big--count rv" data-count="${W.longestStreak}" style="--d:.06s">${W.longestStreak}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">days in a row.</h2>
        <p class="wr-sub rv" style="--d:.18s">${esc(W.streakRange)}: at least one commit every single day.</p>
        <div class="wr-dots rv" style="--d:.2s;--cols:${dotCols}" aria-hidden="true">${dots}</div>
        <div class="wr-stats rv" style="--d:.34s">
          <div><strong>${W.activeDays}</strong><span>active days</span></div>
          <div><strong>${W.daysSoFar}</strong><span>days so far</span></div>
          <div><strong data-count="${W.topDay.commits}">${W.topDay.commits}</strong><span>best day · ${esc(W.topDay.date)}</span></div>
        </div>`,
    },
    {
      dur: 7500,
      label: 'Top language',
      html: `
        <p class="wr-kicker rv">Your top language</p>
        <p class="wr-big wr-big--word rv" style="--d:.06s">Swift</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">${n(W.languages[0].commits)} commits touched Swift.</h2>
        <p class="wr-sub rv" style="--d:.18s">More than half your year. A commit can count for more than one language — Markdown came second.</p>
        <ul class="wr-langs">${langRows}
        </ul>
        <p class="wr-note rv" style="--d:.44s">Also: HTML 85 · JavaScript 77 · SQL 77 · CSS 37</p>`,
    },
    {
      dur: 7200,
      label: 'Writing',
      html: `
        <p class="wr-kicker rv">You wrote it down</p>
        <p class="wr-big wr-big--count rv" data-count="${W.posts}" style="--d:.06s">${W.posts}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">posts on rilambang.com.</h2>
        <p class="wr-sub rv" style="--d:.18s">The site was rebuilt from scratch in October, then filled with notes from shipping iOS — ${W.figures} figures, with at least one drawing or motion in every piece.</p>
        <div class="wr-stats rv" style="--d:.26s">
          <div><strong data-count="${W.siteCommits}">${W.siteCommits}</strong><span>site commits</span></div>
          <div><strong data-count="774">774</strong><span>Markdown commits</span></div>
          <div><strong data-count="${W.figures}">${W.figures}</strong><span>figures</span></div>
        </div>
        <a class="wr-link rv" style="--d:.34s" href="${root}blog/">Read the writing →</a>`,
    },
    {
      dur: 7500,
      label: 'Ops dashboard',
      html: `
        <p class="wr-kicker rv">The December sprint</p>
        <h2 class="wr-title rv" style="--d:.05s">Half a day to build. Two weeks to listen.</h2>
        <p class="wr-sub rv" style="--d:.12s">An ops dashboard for a 24,000-row spreadsheet: imported into Postgres, checked row for row, then tuned until a page carried 13 KB instead of 2.3 MB.</p>
        <div class="wr-stats rv" style="--d:.2s">
          <div><strong data-count="153">153</strong><span>commits</span></div>
          <div><strong>8</strong><span>active days · 4–18 Dec</span></div>
          <div><strong>13 KB</strong><span>page, from 2.3 MB</span></div>
        </div>
        <a class="wr-link rv" style="--d:.3s" href="${root}blog/half-a-day-to-build-a-week-to-listen.html">Read the build →</a>`,
    },
    {
      dur: 7500,
      label: 'Side quests',
      html: `
        <p class="wr-kicker rv">The rest of the year</p>
        <h2 class="wr-title rv" style="--d:.05s">Side quests.</h2>
        <div class="wr-cards">
          <div class="wr-card rv" style="--d:.1s">
            <span class="wr-card__tag">AI-native delivery setup</span>
            <strong data-count="79">79</strong>
            <span class="wr-card__meta">commits · 39 days</span>
            <p>Agent rules, guardrails and a 7/10 audit.</p>
          </div>
          <div class="wr-card rv" style="--d:.18s">
            <span class="wr-card__tag">TechFlops</span>
            <strong data-count="49">49</strong>
            <span class="wr-card__meta">commits · 17 days</span>
            <p>Motion episode pipeline and an upload tool.</p>
          </div>
          <div class="wr-card wr-card--wide rv" style="--d:.26s">
            <div class="wr-card__stack"><span class="wr-card__tag">Five side experiments</span><span class="wr-card__meta">February to December</span></div>
            <div class="wr-card__big"><strong data-count="10">10</strong><span class="wr-card__meta">commits</span></div>
          </div>
        </div>`,
    },
    {
      dur: 7500,
      label: 'Rhythm',
      html: `
        <p class="wr-kicker rv">Your rhythm</p>
        <h2 class="wr-title rv" style="--d:.05s">5pm was your sharpest hour.</h2>
        <p class="wr-sub rv" style="--d:.12s">${W.peakHour.count} commits landed in the 17:00 hour. ${W.topWeekday.name}s carried the week with ${W.topWeekday.count}.</p>
        <div class="wr-hours rv" style="--d:.16s" role="img" aria-label="Commits by hour of day, peaking at 17:00 with ${W.peakHour.count} commits.">${hourBars}
        </div>
        <div class="wr-hours__axis rv" style="--d:.2s" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>17</span><span>23</span></div>
        <div class="wr-stats rv" style="--d:.26s">
          <div><strong>${W.peakHour.count}</strong><span>at 17:00</span></div>
          <div><strong>149</strong><span>at 10:00</span></div>
          <div><strong>${W.topWeekday.count}</strong><span>on Thursdays</span></div>
        </div>`,
    },
    {
      dur: 0,
      label: 'Share card',
      cls: 'wr-slide--share',
      html: `
        <p class="wr-kicker rv">2026, in one card</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.05s">Take the year with you.</h2>
        <div class="wr-share rv" style="--d:.1s">
          <canvas id="wr-canvas" class="wr-canvas" width="1080" height="1920" aria-label="Share card: ${n(W.commits)} commits, ${W.projects} projects, ${W.activeDays} active days, ${W.longestStreak}-day streak, top project ${esc(W.ranked[0].name)}, top language Swift."></canvas>
          <div class="wr-share__copy">
            <p class="wr-sub wr-sub--small">A story card for your camera roll or a chat.</p>
            <div class="wr-share__actions wr__no-nav">
              <button type="button" class="wr-btn wr-btn--primary" id="wr-download">Download PNG</button>
              <button type="button" class="wr-btn" id="wr-share">Share</button>
              <button type="button" class="wr-btn" id="wr-copy">Copy link</button>
            </div>
            <p class="wr-status" id="wr-status" role="status" aria-live="polite"></p>
            <noscript><p class="wr-note">${n(W.commits)} commits · ${W.projects} projects · ${W.activeDays} active days · ${W.longestStreak}-day streak · top project ${esc(W.ranked[0].name)} · top language Swift.</p></noscript>
          </div>
        </div>
        <p class="wr-note rv" style="--d:.24s">Built from 2026 git history, 5 Jan – 18 Dec. No analytics, no tracking.</p>
        <a class="wr-link rv" style="--d:.3s" href="${root}">Back to rilambang.com →</a>`,
    },
  ]

  return deck({ year: 2026, slides, stats, root, isRoot })
}

export function wrappedPastBody(year, root = '../../') {
  const Y = WRAPPED_PAST[year]
  if (!Y) throw new Error(`No wrapped data for ${year}`)
  const maxMonth = Math.max(...Y.months)
  const maxLang = Y.languages[0].commits
  const maxRank = Math.max(...Y.ranked.map((r) => r.commits))
  const maxHour = Math.max(...Y.hours)
  const monthAria = MONTH_NAMES.map((m, i) => `${m} ${n(Y.months[i])}`).join(', ')
  const topHours = Y.topHours || [Y.peakHour.idx]

  const rankRows = Y.ranked.map((p, i) => `
        <li class="wr-rank__row rv" style="--d:${(0.08 + i * 0.06).toFixed(2)}s">
          <span class="wr-rank__n">${i + 1}</span>
          <span class="wr-rank__name">${esc(p.name)}</span>
          <span class="wr-rank__val">${n(p.commits)}</span>
          <span class="wr-rank__track"><i class="wr-bar wr-bar--x" style="--w:${(p.commits / maxRank).toFixed(4)};--d:${(0.16 + i * 0.06).toFixed(2)}s"></i></span>
        </li>`).join('')

  const monthCols = Y.months.map((v, i) => {
    const top = i === Y.topMonthIdx
    return `
          <div class="wr-chart__col${top ? ' is-top' : ''}" title="${MONTH_NAMES[i]}: ${n(v)} commits">
            ${top ? `<span class="wr-chart__val">${n(v)}</span>` : '<span class="wr-chart__val" aria-hidden="true"></span>'}
            <span class="wr-chart__bar-wrap"><i class="wr-bar wr-bar--y" style="--h:${(v / maxMonth).toFixed(4)};--d:${(0.08 + i * 0.035).toFixed(3)}s"></i></span>
            <span class="wr-chart__m" aria-hidden="true">${MONTH_LABELS[i]}</span>
          </div>`
  }).join('')

  const langRows = Y.languages.slice(0, 5).map((l, i) => `
          <li class="wr-lang rv" style="--d:${(0.08 + i * 0.06).toFixed(2)}s">
            <span class="wr-lang__name">${esc(l.name)}</span>
            <span class="wr-lang__track"><i class="wr-bar wr-bar--x" style="--w:${(l.commits / maxLang).toFixed(4)};--d:${(0.16 + i * 0.06).toFixed(2)}s"></i></span>
            <span class="wr-lang__val">${n(l.commits)}</span>
          </li>`).join('')

  const dots = Array.from({ length: Y.longestStreak }, (_, i) => `<i class="wr-dot" style="--i:${i}"></i>`).join('')
  const dotCols = Math.min(10, Y.longestStreak)

  const hourBars = Y.hours.map((v, h) => `
          <div class="wr-hours__col${topHours.includes(h) ? ' is-top' : ''}" title="${String(h).padStart(2, '0')}:00 — ${n(v)} commits">
            <span class="wr-hours__bar-wrap"><i class="wr-bar wr-bar--y" style="--h:${(v / maxHour).toFixed(4)};--d:${(0.08 + h * 0.018).toFixed(3)}s"></i></span>
          </div>`).join('')

  const stats = {
    name: WRAPPED.name,
    year: Y.year,
    commits: Y.commits,
    projects: Y.projects,
    activeDays: Y.activeDays,
    streak: Y.longestStreak,
    topProject: Y.topProject.name,
    topProjectCommits: Y.topProject.commits,
    topProjectShare: Y.topProject.share,
    topLanguage: Y.languages[0].name,
    topLanguageCommits: Y.languages[0].commits,
    fourth: { value: Y.repos, label: 'repos' },
    months: Y.months,
    topMonthIndex: Y.topMonthIdx,
    hours: Y.hours,
    topHours,
    dateLabel: Y.dateLabel,
    url: Y.url,
  }
  const projectWord = Y.projects === 1 ? 'project' : 'projects'
  const monthHeading = Y.monthTitle || `${Y.topMonthName} took <em>${Y.monthShare}%</em> of the year.`

  const slides = [
    {
      dur: 6500,
      label: 'Cover',
      cls: 'wr-slide--cover',
      html: `
        <div class="wr-ghost" aria-hidden="true">${Y.year}</div>
        <p class="wr-kicker rv">${esc(WRAPPED.name)}</p>
        <h1 class="wr-title wr-title--xl rv" style="--d:.08s">${Y.year},<br>wrapped.</h1>
        <p class="wr-sub rv" style="--d:.16s">${esc(Y.coverSub)}</p>
        <div class="wr-pills rv" style="--d:.24s">
          <span>${n(Y.commits)} commits</span><span>${Y.projects} ${projectWord}</span><span>${Y.activeDays} active ${Y.activeDays === 1 ? 'day' : 'days'}</span>
        </div>
        <p class="wr-tap rv" style="--d:.32s"><i class="wr-tap__dot" aria-hidden="true"></i>Tap, swipe or use ← →</p>`,
    },
    {
      dur: 6000,
      label: 'Total commits',
      html: `
        <p class="wr-kicker rv">Total commits</p>
        <p class="wr-big wr-big--count rv" data-count="${Y.commits}" style="--d:.06s">${n(Y.commits)}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">across ${Y.projects} ${projectWord}.</h2>
        <p class="wr-sub rv" style="--d:.18s">${esc(Y.totalSub)}</p>
        <div class="wr-pills rv" style="--d:.24s">
          <span>${esc(Y.rangePill)}</span><span>${Y.activeDays} active ${Y.activeDays === 1 ? 'day' : 'days'}</span>
        </div>`,
    },
    {
      dur: 8000,
      label: 'Where the commits went',
      html: `
        <p class="wr-kicker rv">Your top projects</p>
        <h2 class="wr-title rv" style="--d:.05s">Where the commits went.</h2>
        <ol class="wr-rank">${rankRows}
        </ol>
        <p class="wr-sub wr-sub--small rv" style="--d:.48s">${esc(Y.rankNote)}</p>`,
    },
    {
      dur: 7000,
      label: 'Number one project',
      cls: 'wr-slide--pijar',
      html: `
        <p class="wr-kicker rv">${esc(Y.spotlight.kicker)}</p>
        <p class="wr-big wr-big--word rv" style="--d:.06s">${esc(Y.spotlight.word)}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">${esc(Y.spotlight.title)}</h2>
        <p class="wr-sub rv" style="--d:.18s">${esc(Y.spotlight.body)}</p>
        <div class="wr-pills rv" style="--d:.26s">
          ${Y.spotlight.pills.map((p) => `<span>${esc(p)}</span>`).join('')}
        </div>
        <a class="wr-link rv" style="--d:.32s" href="${root}${Y.spotlight.link}">${esc(Y.spotlight.linkLabel)}</a>`,
    },
    {
      dur: 7800,
      label: 'Busiest month',
      html: `
        <p class="wr-kicker rv">Your busiest month</p>
        <h2 class="wr-title rv" style="--d:.05s">${monthHeading}</h2>
        <div class="wr-chart rv" style="--d:.1s" role="img" aria-label="Commits by month in ${Y.year}: ${esc(monthAria)}.">${monthCols}
        </div>
        <p class="wr-sub wr-sub--small rv" style="--d:.36s">${esc(Y.monthBody)}</p>`,
    },
    {
      dur: 6500,
      label: 'Longest streak',
      html: `
        <p class="wr-kicker rv">Your longest streak</p>
        <p class="wr-big wr-big--count rv" data-count="${Y.longestStreak}" style="--d:.06s">${Y.longestStreak}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">${Y.longestStreak === 1 ? 'day' : 'days'} in a row.</h2>
        <p class="wr-sub rv" style="--d:.18s">${esc(Y.streakSub)}</p>
        <div class="wr-dots rv" style="--d:.2s;--cols:${dotCols}" aria-hidden="true">${dots}</div>
        <div class="wr-stats rv" style="--d:.34s">
          <div><strong>${Y.activeDays}</strong><span>active ${Y.activeDays === 1 ? 'day' : 'days'}</span></div>
          <div><strong>${Y.daysInYear}</strong><span>days in ${Y.year}</span></div>
          <div><strong data-count="${Y.topDay.commits}">${Y.topDay.commits}</strong><span>best day · ${esc(Y.topDay.date)}</span></div>
        </div>`,
    },
    {
      dur: 7500,
      label: 'Top language',
      html: `
        <p class="wr-kicker rv">Your top language</p>
        <p class="wr-big wr-big--word rv" style="--d:.06s">${esc(Y.languages[0].name)}</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.12s">${n(Y.languages[0].commits)} commits touched ${esc(Y.languages[0].name)}.</h2>
        <p class="wr-sub rv" style="--d:.18s">${esc(Y.langSub)} A commit can count for more than one language.</p>
        <ul class="wr-langs">${langRows}
        </ul>
        <p class="wr-note rv" style="--d:.44s">${esc(Y.langNote)}</p>`,
    },
    {
      dur: 7500,
      label: 'Rhythm',
      html: `
        <p class="wr-kicker rv">Your rhythm</p>
        <h2 class="wr-title rv" style="--d:.05s">${esc(Y.rhythmTitle)}</h2>
        <p class="wr-sub rv" style="--d:.12s">${esc(Y.rhythmBody)}</p>
        <div class="wr-hours rv" style="--d:.16s" role="img" aria-label="Commits by hour of day in ${Y.year}, peaking at ${Y.peakHour.label} with ${Y.peakHour.count} ${Y.peakHour.count === 1 ? 'commit' : 'commits'}.">${hourBars}
        </div>
        <div class="wr-hours__axis rv" style="--d:.2s" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>17</span><span>23</span></div>
        <div class="wr-stats rv" style="--d:.26s">
          <div><strong>${Y.peakHour.count}</strong><span>at ${Y.peakHour.label}</span></div>
          <div><strong>${Y.secondHour.count}</strong><span>at ${Y.secondHour.label}</span></div>
          <div><strong>${Y.topWeekday.count}</strong><span>on ${Y.topWeekday.name}s</span></div>
        </div>`,
    },
    {
      dur: 0,
      label: 'Share card',
      cls: 'wr-slide--share',
      html: `
        <p class="wr-kicker rv">${Y.year}, in one card</p>
        <h2 class="wr-title wr-title--sm rv" style="--d:.05s">Take the year with you.</h2>
        <div class="wr-share rv" style="--d:.1s">
          <canvas id="wr-canvas" class="wr-canvas" width="1080" height="1920" aria-label="Share card: ${n(Y.commits)} commits, ${Y.projects} ${projectWord}, ${Y.activeDays} active ${Y.activeDays === 1 ? 'day' : 'days'}, ${Y.longestStreak}-day streak, top project ${esc(Y.topProject.name)}, top language ${esc(Y.languages[0].name)}."></canvas>
          <div class="wr-share__copy">
            <p class="wr-sub wr-sub--small">A story card for your camera roll or a chat.</p>
            <div class="wr-share__actions wr__no-nav">
              <button type="button" class="wr-btn wr-btn--primary" id="wr-download">Download PNG</button>
              <button type="button" class="wr-btn" id="wr-share">Share</button>
              <button type="button" class="wr-btn" id="wr-copy">Copy link</button>
            </div>
            <p class="wr-status" id="wr-status" role="status" aria-live="polite"></p>
            <noscript><p class="wr-note">${n(Y.commits)} commits · ${Y.projects} ${projectWord} · ${Y.activeDays} active ${Y.activeDays === 1 ? 'day' : 'days'} · ${Y.longestStreak}-day streak · top project ${esc(Y.topProject.name)} · top language ${esc(Y.languages[0].name)}.</p></noscript>
          </div>
        </div>
        <p class="wr-note rv" style="--d:.24s">Built from ${Y.year} git history, ${esc(Y.spanShort)}. No analytics, no tracking.</p>
        <a class="wr-link rv" style="--d:.3s" href="${root}">Back to rilambang.com →</a>`,
    },
  ]

  return deck({ year, slides, stats, root, isRoot: false })
}
