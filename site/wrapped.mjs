// 2026 Wrapped — the story deck. Numbers come from local git history of the
// work repos under ~/Work (author Ilham / rilambang, 2026-01-01..2026-12-18,
// deduped by commit hash). No analytics, no tracking, no dependencies.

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
  siteAsOf: 'rilambang.github.io/wrapped/',
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const n = (x) => x.toLocaleString('en-US')
const MONTH_LABELS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function wrappedBody() {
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
    topLanguage: W.languages[0].name,
    topLanguageCommits: W.languages[0].commits,
    posts: W.posts,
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
        <a class="wr-link rv" style="--d:.32s" href="../#work">PIJAR on rilambang.com →</a>`,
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
        <div class="wr-dots rv" style="--d:.2s" aria-hidden="true">${dots}</div>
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
        <a class="wr-link rv" style="--d:.34s" href="../blog/">Read the writing →</a>`,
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
        <a class="wr-link rv" style="--d:.3s" href="../blog/half-a-day-to-build-a-week-to-listen.html">Read the build →</a>`,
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
        <a class="wr-link rv" style="--d:.3s" href="../">Back to rilambang.com →</a>`,
    },
  ]

  const segments = slides.map((s, i) => `<button type="button" class="wr__seg" data-goto="${i}" aria-label="Go to slide ${i + 1}: ${esc(s.label)}"><i></i></button>`).join('')
  const slideHtml = slides.map((s, i) => `
      <article class="wr-slide ${s.cls || ''}" data-slide="${i}" data-dur="${s.dur}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}: ${esc(s.label)}"${i === 0 ? ' aria-hidden="false"' : ' aria-hidden="true"'}>${s.html}
      </article>`).join('')

  return `
<div class="wr" id="wr" data-total="${slides.length}">
  <div class="wr__prog" role="group" aria-label="Slides">${segments}</div>
  <header class="wr__top">
    <a class="wr__who" href="../" aria-label="Ilham Rilambang — back to rilambang.com">
      <span class="wr__avatar" aria-hidden="true">IR</span>
      <span class="wr__who-t">Ilham Rilambang<small>2026 Wrapped</small></span>
    </a>
    <button type="button" class="wr__pause" id="wr-pause" aria-label="Pause autoplay" aria-pressed="false">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path class="wr__ico-pause" d="M3 2h3.4v12H3zM9.6 2H13v12H9.6z"/><path class="wr__ico-play" d="M4 2l9 6-9 6z"/></svg>
    </button>
  </header>
  <main class="wr__stage" id="wr-stage">${slideHtml}
  </main>
  <footer class="wr__foot">
    <button type="button" class="wr__arrow" data-dir="-1" aria-label="Previous slide"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M10.2 2.4L4.6 8l5.6 5.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <span class="wr__count" aria-live="polite"><b id="wr-cur">1</b> / ${slides.length}</span>
    <button type="button" class="wr__arrow" data-dir="1" aria-label="Next slide"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5.8 2.4L11.4 8l-5.6 5.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  </footer>
</div>
<script type="application/json" id="wr-stats">${JSON.stringify(stats).replace(/</g, '\\u003c')}</script>`
}
