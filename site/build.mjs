// The whole site, from nothing: posts (markdown) + figures + content -> docs/. No dependencies.
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { ME, FACTS, WORK, ROLES, ALSO, REPOS, CERTS, CONTACT } from './content.mjs'
import { figures } from './figures.mjs'
import { WRAPPED, WRAPPED_PAST, WRAPPED_YEARS, wrappedBody, wrappedPastBody } from './wrapped.mjs'

const HERE = import.meta.dirname
const OUT = path.resolve(HERE, '..', 'docs')
const SITE = 'https://rilambang.github.io'
const assetV = (rel) => createHash('sha1').update(fs.readFileSync(path.join(HERE, rel))).digest('hex').slice(0, 8)
const WRAPPED_CSS = `assets/wrapped/wrapped.css?v=${assetV('assets/wrapped/wrapped.css')}`
const WRAPPED_JS = `assets/wrapped/wrapped.js?v=${assetV('assets/wrapped/wrapped.js')}`
const sources = JSON.parse(fs.readFileSync(path.join(HERE, 'sources.json'), 'utf8'))
// publication order, oldest first; the pager reads in this order, the index newest first
const ORDER = ['kiosk-and-assessment-apps', 'splitting-an-app-into-local-packages', 'build-time-is-a-dependency-graph-problem',
  'uikit-to-swiftui-without-a-rewrite', 'a-design-system-is-a-review-policy', 'how-i-review-ios-pull-requests',
  'the-ios-stack-i-actually-reach-for', 'ai-native-development-process', 'what-a-green-build-does-not-prove',
  'four-gates-that-certified-nothing', 'mvvm-to-viper-part-one', 'mvvm-to-viper-part-two', 'mvvm-to-viper-part-three',
  'exam-mode-one-screen-earlier', 'what-a-year-of-ai-native-ios-still-cant-prove', 'an-audit-week-on-a-shipping-ios-app',
  'one-sign-in-across-app-and-web', 'every-way-out-of-an-exam', 'the-release-that-only-changed-its-words',
  'let-the-pipeline-say-it-out-loud', 'one-phone-two-names', 'the-sheet-that-measured-itself',
  'a-view-that-ignores-taps-ignores-scrolls', 'half-a-day-to-build-a-week-to-listen',
  'excluded-is-not-skipped', 'the-backup-that-said-ok', 'the-dust-was-for-the-gate', 'the-scope-my-test-agreed-with']

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Motion figures. New ones: Remotion (motion/remotion/), motion graphics at 60 fps, looping,
// subtle, ONE scene per clip (never several scenes in one motion; a post gets several motions that
// together explain it). The poster is the fully drawn frame no-JS and reduced-motion readers get. The entries without loop/w/h are older
// 1440x500 HyperFrames renders and stay as published. Both live in site/assets/motion/<id>.mp4.
const MOTION = {
  handoff: { alt: 'A web sign-in hands off to the app, the account syncs under a success tick, and then the same student goes straight in while a different student lands on Login.', cap: 'The tick is the promise. The profile decides which door opens.' },
  doors: { alt: 'Four ways out of an exam: submit, the timer, an exit, and a paper the server closed.', cap: 'Four doors out. Leaving through one cancels what the others left behind.' },
  release: { alt: 'A lock file where one version moves on words alone, five reference frames re-recorded, and a build number stepping from 1 to 3.', cap: 'A wording change is a release event: one tag, five frames, a new build number.' },
  pipeline: { alt: 'A commit and a tag both end at one Discord card that carries the tester link, the release page and a mention.', cap: 'The job that ships is the job that says it shipped.' },
  'two-names': { loop: true, w: 1080, h: 720, alt: 'One phone sends two requests to a server. Login stores iPhone 13; a later call stores iPhone, iOS 17.6, so the server appears to hold two devices.', cap: 'Two true strings from one phone. The server reads them as two devices.' },
  'copy-from-source': { loop: true, w: 1080, h: 720, alt: 'The helper changes from device info to model name. The stored value becomes iPhone 13, and the two later payloads that copy it change with it.', cap: 'Fix the producer once and every copy is right.' },
  'stale-rows': { loop: true, w: 1080, h: 720, alt: 'A name table. An identifier with no row, iPhone19,2, is sent as it is and looks odd. A wrong row turns iPhone18,4 into iPhone 17 Air, a phone that does not exist, and looks finished.', cap: 'A gap gets noticed. A wrong row doesn\'t.' },
  'vendor-row': { loop: true, w: 1080, h: 720, alt: 'A row is copied from the modelIdentifier in a profile.plist that ships with Xcode. A model with no profile gets no row.', cap: 'Copy what Apple ships. Leave out what it doesn\'t.' },
  'raw-on-miss': { loop: true, w: 1080, h: 720, alt: 'A lookup for iPhone19,2 misses. A friendly fallback sends iPhone and the information is gone; an honest one sends iPhone19,2, which can be named later.', cap: 'Let a miss pass the original through.' },
  'height-circle': { loop: true, w: 1080, h: 720, alt: 'A loop that never leaves three boxes: the content is measured, the sheet takes that height, the content lays out again, and is measured again.', cap: 'The sheet\'s height depends on a measurement taken inside the sheet.' },
  'huge-seed': { loop: true, w: 1080, h: 720, alt: 'Frame one has no measurement, so the height is seeded with greatestFiniteMagnitude. Frame two gets the first real number and the sheet looks right.', cap: 'The seed hides a frame the design has no answer for.' },
  'one-owner': { loop: true, w: 1080, h: 720, alt: 'Two sheets at the system\'s height. Long text scrolls inside one; short text leaves white space in the other.', cap: 'No measurement, no seed, and some white space I accepted.' },
  'not-verified': { loop: true, w: 1080, h: 720, alt: 'Two checks pass, building on a real iPhone and the package tests. The iOS 18 crash was never seen and gone, so the commit says Not verified.', cap: 'Two ticks and a cross, and the cross goes in the commit message.' },
  'size-direction': { loop: true, w: 1080, h: 720, alt: 'Left: a parent asks, a child answers, and it ends. Right: the child\'s answer is stored and becomes the parent\'s next proposal, round and round.', cap: 'Layout ends. A stored answer fed back needs a proof that it does.' },
  'taps-off': { loop: true, w: 1080, h: 720, alt: 'With the web view\'s touches off, a tap falls through to the row and selects it. A drag falls through too, so the content does not scroll.', cap: 'Turning off touches turns off all of them, the drag included.' },
  'touches-back': { loop: true, w: 1080, h: 720, alt: 'With touches back on, a drag brings the last line into view, a tap on the content no longer selects, and a tap on the radio circle does.', cap: 'One shortcut given up, one gesture given back.' },
  'which-gesture': { loop: true, w: 1080, h: 720, alt: 'Tapping to select has another route, the radio circle. Dragging to scroll has none, so it is the one to keep.', cap: 'When gestures compete, keep the one that has no other route.' },
  'drag-to-end': { loop: true, w: 1080, h: 720, alt: 'Two boxes, touches off and on, look the same in a screenshot. Dragging to the end brings the last line in only where touches are on.', cap: 'A picture can\'t tell them apart. A drag can.' },
  parity: { loop: true, w: 1080, h: 720, alt: 'Two columns of rows, the sheet and the app, are hashed against each other. Every pair matches, and the difference counters stay at zero.', cap: 'Two copies, one hash each. The zero is the whole point.' },
  payload: { loop: true, w: 1080, h: 720, alt: 'A page carrying a 2.3 MB snapshot of every row collapses to a 13 KB page of totals, and the clock falls from 75 seconds to 0.26.', cap: 'Same numbers. The rows stop travelling.' },
  'excluded-walk': { loop: true, alt: 'Two linter runs side by side. With build excluded, the linter checks App and Tests and then still walks every file in build. With only App and Tests included, it stops after those two and is done.', cap: 'Excluded from the report, not from the walk. (Schematic.)' },
  'backup-or': { loop: true, alt: 'The same failed dump in two scripts. Called as run_once or log, the failure passes through check and delete, logs backup ok, and an empty file replaces a good backup. Called as a child process, it goes straight to the log as FAIL dump and all seven backups stay.', cap: 'Above, the failure walks on through every step. Below, it goes straight to the log.' },
  'gate-dust': { loop: true, alt: 'A still scene fails a motion check. Dust is added to the scene, the marker on the check slides from fail to pass, and the explanation stays exactly as it was.', cap: 'The score moved. The explanation didn\'t. (Schematic.)' },
  'scope-export': { loop: true, alt: 'Two tokens ask the same CSV export address for a private sheet. The one with spreadsheets.readonly is sent back with a 401. The one with drive.readonly gets the CSV, and the import fills with rows.', cap: 'Same sheet, same account. The address decides which scope it takes.' },
}

// Post screenshots: the running product, cropped to the part the text talks about and
// checked for personal data. Files live in site/assets/posts/; caption and alt here.
const SHOTS = {
  // Drawn, not captured: scripts/mockups/need-actions.html renders this with invented rows.
  'need-actions-mock': { file: 'need-actions-mock.png', w: 1440, h: 780, alt: 'A drawn mock-up of the Need Actions screen: counters for open issues, a search box, and seven sample school rows, each with a problem tag, an institution, a region and PIC, a sheet row number and buttons to fix it.', cap: 'Interface illustration with sample data, not customer data.' },
}

// ── markdown subset: ## h2, paragraphs, - lists, > quotes, ``` code, ::fig id ─────────
const inline = (s) => {
  const codes = []
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`)
  s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`)
}

function render(md, slug) {
  const lines = md.split('\n'), out = []
  let figs = 0, i = 0
  while (i < lines.length) {
    const l = lines[i]
    if (!l.trim()) { i++; continue }
    if (l.startsWith('```')) {
      const code = []; i++
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++])
      i++; out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`); continue
    }
    if (l.startsWith('::fig ')) {
      const id = l.slice(6).trim(), f = figures[id]
      if (!f) throw new Error(`${slug}: unknown figure "${id}"`)
      const r = f(); figs++
      // A finished-frame PNG (scripts/stills.mjs) rides along for readers that drop inline
      // SVG, such as Medium's importer. Hidden here; lazy, so browsers never fetch it.
      const still = fs.existsSync(path.join(HERE, 'assets', 'figs', `${id}.png`))
        ? `<img class="fig__still" src="${SITE}/assets/figs/${id}.png" alt="${esc(r.alt)}" width="768" height="${r.h + 48}" loading="lazy" decoding="async">` : ''
      out.push(`<figure class="fig"><div class="fig__frame"><svg viewBox="0 0 720 ${r.h}" role="img" aria-label="${esc(r.alt)}">${r.svg}</svg>${still}</div>` +
        `<figcaption><span>${esc(r.cap)}</span><button type="button" class="fig__replay" hidden>Replay</button></figcaption></figure>`)
      i++; continue
    }
    if (l.startsWith('::motion ')) {
      const id = l.slice(9).trim(), m = MOTION[id]
      if (!m) throw new Error(`${slug}: unknown motion "${id}"`)
      figs++
      // Medium's importer drops <video>, so a GIF rides along, hidden like the figure stills.
      const gif = fs.existsSync(path.join(HERE, 'assets', 'motion', `${id}.gif`))
        ? `<img class="fig__still" src="${SITE}/assets/motion/${id}.gif" alt="${esc(m.alt)}" width="720" height="${Math.round(720 * (m.h || 500) / (m.w || 1440))}" loading="lazy" decoding="async">` : ''
      out.push(`<figure class="fig fig--motion"><div class="fig__frame"><video class="fig__video" width="${m.w || 1440}" height="${m.h || 500}" poster="../assets/motion/${id}.jpg" preload="metadata" muted playsinline${m.loop ? ' loop' : ''} aria-label="${esc(m.alt)}"><source src="../assets/motion/${id}.mp4" type="video/mp4"></video>${gif}</div>` +
        `<figcaption><span>${esc(m.cap)}</span><button type="button" class="fig__replay" hidden>Replay</button></figcaption></figure>`)
      i++; continue
    }
    if (l.startsWith('::shot ')) {
      const id = l.slice(7).trim(), s = SHOTS[id]
      if (!s) throw new Error(`${slug}: unknown shot "${id}"`)
      figs++
      out.push(`<figure class="fig fig--shot"><div class="fig__frame"><img class="fig__shot" src="${SITE}/assets/posts/${s.file}" alt="${esc(s.alt)}" width="${s.w}" height="${s.h}" loading="lazy" decoding="async"></div>` +
        `<figcaption><span>${esc(s.cap)}</span></figcaption></figure>`)
      i++; continue
    }
    if (l.startsWith('## ')) { out.push(`<h2>${inline(l.slice(3))}</h2>`); i++; continue }
    if (l.startsWith('> ')) {
      const q = []; while (i < lines.length && lines[i].startsWith('> ')) q.push(lines[i++].slice(2))
      out.push(`<blockquote><p>${inline(q.join(' '))}</p></blockquote>`); continue
    }
    if (/^- /.test(l)) {
      const items = []
      while (i < lines.length && lines[i].trim()) {
        if (/^- /.test(lines[i])) items.push(lines[i].slice(2)); else items[items.length - 1] += ' ' + lines[i].trim()
        i++
      }
      out.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`); continue
    }
    const p = []
    while (i < lines.length && lines[i].trim() && !/^(## |- |> |```|::fig |::motion |::shot )/.test(lines[i])) p.push(lines[i++])
    out.push(`<p>${inline(p.join(' '))}</p>`)
  }
  if (!figs) throw new Error(`${slug}: every article needs at least one figure`)
  return out.join('\n')
}

function loadPost(slug) {
  const raw = fs.readFileSync(path.join(HERE, 'posts', `${slug}.md`), 'utf8')
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const meta = Object.fromEntries(m[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]))
  const words = m[2].replace(/::(fig|motion|shot) .*/g, '').split(/\s+/).length
  return { slug, ...meta, body: render(m[2], slug), minutes: Math.max(1, Math.round(words / 220)) }
}
const POSTS = ORDER.map(loadPost)
const NEWEST = [...POSTS].reverse()

// ── page shell ──────────────────────────────────────────────────────────────────────
const FONTS = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=JetBrains+Mono:wght@400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..650;1,8..60,400&display=swap'
const page = ({ title, desc, url, depth, body, type = 'website', ld = '', bare = false, head = '', image = `${SITE}/og.png` }) => {
  const b = depth ? '../'.repeat(depth) : './'
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${esc(ME.name)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#f9eff2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1f0914" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="me" href="https://github.com/rilambang"><link rel="me" href="https://x.com/rilambang">
<link rel="alternate" type="application/rss+xml" title="Writing" href="${SITE}/feed.xml">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%237a1c3a'/><circle cx='16' cy='16' r='7' fill='%23ffd9e2'/></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${b}assets/style.css">
${head}${ld}</head>
<body${bare ? ' class="wrapped-page"' : ''}>
${bare ? '' : `<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="top__name" href="${b}">${esc(ME.name)}</a>
<nav aria-label="Main"><a href="${b}#work">Work</a><a href="${b}blog/">Writing</a><a href="${b}#path">Path</a><a href="${b}#contact">Contact</a></nav></header>`}
${body}
<script src="${b}assets/site.js" defer></script>${bare ? `
<script src="${b}${WRAPPED_JS}" defer></script>` : ''}
</body>
</html>
`
}

// ── home ────────────────────────────────────────────────────────────────────────────
// The name field of an answer sheet: one column per letter, A to Z down, the right one filled.
function nameSheet(name) {
  const cols = name.length, px = 26, py = 17, top = 62, w = cols * px + 62, h = top + 26 * py + 34
  let s = `<svg class="sheet" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" class="sheet__paper"/>`
  s += `<text x="24" y="26" class="sheet__t">NAMA</text>`
  for (let r = 0; r < 26; r++) s += `<rect x="${w - 17}" y="${top + r * py - 3}" width="9" height="5" class="sheet__mark"/>`
  ;[...name].forEach((ch, c) => {
    const cx = 30 + c * px, hit = ch.charCodeAt(0) - 65
    s += `<text x="${cx}" y="50" text-anchor="middle" class="sheet__w">${ch}</text>`
    for (let r = 0; r < 26; r++) {
      const cy = top + r * py
      s += `<circle cx="${cx}" cy="${cy}" r="6.4" class="sheet__b"/><text x="${cx}" y="${cy + 2.6}" text-anchor="middle" class="sheet__l">${String.fromCharCode(65 + r)}</text>`
      if (r === hit) s += `<circle cx="${cx}" cy="${cy}" r="6.6" class="sheet__f" style="--t:${(0.5 + c * 0.32).toFixed(2)}s"/>`
    }
  })
  return s + '</svg>'
}

const work = (w) => `<article class="work"><div class="work__text"><h3>${esc(w.name)}</h3>
<p class="work__meta">${esc(w.year)}, ${esc(w.role)}</p><p>${esc(w.line)}</p>
<p class="work__tags">${w.tags.map(esc).join(', ')}</p><a href="${esc(w.store)}" target="_blank" rel="noreferrer">See ${w.also ? esc(w.name.split(" and ")[0]) + " " : "it "}on the App Store</a>${w.also ? ` <a href="${esc(w.also.store)}" target="_blank" rel="noreferrer">See ${esc(w.also.name)} on the App Store</a>` : ""}</div>
<div class="work__shots">${w.shots.map((s, i) => `<img src="assets/shots/${s}" alt="${esc(w.also && i >= 2 ? w.also.name : w.name.split(" and ")[0])} screenshot ${(i % 2) + 1}" width="360" height="640" loading="lazy" decoding="async">`).join('')}</div></article>`

const home = page({
  title: `${ME.name}, iOS engineer`,
  desc: `${ME.name}, iOS engineer in Jakarta. Nine years of mobile: React Native, then UIKit and SwiftUI across Telkom's flagship apps. Leads iOS for PIJAR.`,
  url: `${SITE}/`, depth: 0,
  ld: `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Person', name: ME.name, alternateName: ['Ilham Rilambang'], jobTitle: 'iOS Engineer',
    worksFor: { '@type': 'Organization', name: 'Telkom Indonesia' }, url: SITE + '/', image: `${SITE}/og.png`,
    address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
    sameAs: ME.links.map((l) => l.url), knowsAbout: ['Swift', 'SwiftUI', 'UIKit', 'Clean Architecture', 'iOS'],
  })}</script>\n`,
  body: `<main id="main">
<section class="hero">
<div class="hero__text">
<h1>Nine years of mobile. Now I lead iOS.</h1>
<p class="hero__lede">I started in React Native in 2017, led a platform team, then went native: UIKit, then SwiftUI, across Telkom's flagship apps. Today I lead iOS for PIJAR, an exam app for schools. One habit throughout: ship it, and leave the team able to ship without me.</p>
<p class="hero__now">Right now: ${esc(ME.now)}</p>
<p class="hero__links"><a class="hero__mail" href="mailto:${esc(ME.email)}">${esc(ME.email)}</a>${ME.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`).join('')}</p>
</div>
${nameSheet('RILAMBANG')}
</section>

<section class="facts" aria-label="At a glance"><dl>${FACTS.map((f) => `<div><dt>${esc(f.figure)}</dt><dd>${esc(f.label)}</dd></div>`).join('')}</dl></section>

<section class="wrap-teaser" aria-label="Wrapped by year">
<a class="wrap-teaser__card" href="wrapped/">
<p class="wrap-teaser__kicker">Wrapped</p>
<strong>My years in work, wrapped.</strong>
<span>${WRAPPED.commits.toLocaleString('en-US')} commits in 2026, plus 2022 to 2025 — stories you tap through.</span>
<em>Open 2026 →</em>
</a>
<p class="wrap-teaser__years"><span>By year</span>${[...WRAPPED_YEARS].reverse().map((y) => `<a href="wrapped/${y === 2026 ? '' : y + '/'}"${y === 2026 ? ' aria-current="page"' : ''}>${y}</a>`).join('')}</p></section>

<section class="block" id="work"><h2>Work</h2>${WORK.map(work).join('')}</section>

<section class="block" id="writing"><h2>Writing</h2>
<p class="block__lede">Notes from shipping iOS: what broke, what I changed, and what I would do again. Every one has a drawing that moves.</p>
<ul class="posts">${NEWEST.slice(0, 5).map((p) => `<li><a href="blog/${p.slug}.html"><strong>${esc(p.title)}</strong><span>${esc(p.summary)}</span></a></li>`).join('')}</ul>
<p><a class="more" href="blog/">All ${POSTS.length} pieces</a></p></section>

<section class="block" id="path"><h2>Path</h2>
<ol class="roles">${ROLES.map((r) => `<li><span>${esc(r.span)}</span><strong>${esc(r.role)}</strong><em>${esc(r.where)}</em></li>`).join('')}</ol>
<div class="also"><div><h3>Also shipped</h3><ul>${ALSO.map((a) => `<li><a href="${esc(a.url)}" target="_blank" rel="noreferrer">${esc(a.name)}</a></li>`).join('')}</ul></div>
<div><h3>Open source</h3><ul>${REPOS.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.name)}</a> <em>${esc(r.lang)}</em></li>`).join('')}</ul></div></div></section>

<section class="contact" id="contact"><h2>${esc(CONTACT.heading)}</h2><p>${esc(CONTACT.body)}</p>
<a class="contact__mail" href="mailto:${esc(ME.email)}">${esc(ME.email)}</a></section>
</main>
<footer class="foot"><span>${esc(ME.name)}, ${esc(ME.where)}. ${CERTS.map((c) => `<a href="${esc(c.url)}" target="_blank" rel="noreferrer">${esc(c.name)}</a>`).join(', ')}.</span>
<span>${ME.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`).join(', ')}</span></footer>`,
})

// ── blog ────────────────────────────────────────────────────────────────────────────
const index = page({
  title: `Writing, ${ME.name}`,
  desc: 'Notes on the craft of iOS: platform rules, modularisation, build health, migration, review practice and the agent workflow I run.',
  url: `${SITE}/blog/`, depth: 1,
  body: `<main id="main" class="index"><h1>Writing</h1>
<p class="index__lede">${POSTS.length} pieces on iOS, newest first. No client names, no internal details and no unpublished numbers: everything here can be checked against a public source. Each one has at least one drawing that plays as you reach it.</p>
<ol class="list">${NEWEST.map((p) => `<li><a href="${p.slug}.html"><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p><span>${esc(p.tag)}, ${p.minutes} min read</span></a></li>`).join('')}</ol></main>`,
})

const article = (p, i) => {
  const prev = POSTS[i - 1], next = POSTS[i + 1]
  const src = (sources[p.slug] || []).map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(t)}</a></li>`).join('')
  return page({
    // the bare title: Medium's importer takes <title> as the story title
    title: p.title, desc: p.summary, url: `${SITE}/blog/${p.slug}.html`, depth: 1, type: 'article',
    body: `<div class="progress" aria-hidden="true"></div><main id="main"><article class="post">
<header class="post__head"><p class="post__tag">${esc(p.tag)}</p><h1>${esc(p.title)}</h1><p class="post__sum">${esc(p.summary)}</p><p class="post__meta">${p.minutes} min read</p></header>
${p.body}
${src ? `<section class="sources"><h2>Sources</h2><ul>${src}</ul></section>` : ''}
<p class="post__foot">Written from experience shipping iOS apps. No client names, no internal details, no unpublished numbers.</p>
</article>
<nav class="pager" aria-label="More writing">${prev ? `<a href="${prev.slug}.html"><span>Earlier</span>${esc(prev.title)}</a>` : '<i></i>'}${next ? `<a href="${next.slug}.html"><span>Later</span>${esc(next.title)}</a>` : '<i></i>'}</nav>
</main>`,
  })
}

// ── TechFlops Publisher: the upload tool's public home + privacy policy (YouTube API audit) ──
const TF_CHANNEL = 'https://www.youtube.com/channel/UCr0ttzMCQVMZeVwgtndyXdQ'
const techflopsHome = page({
  title: 'TechFlops Publisher',
  desc: 'The private upload tool behind the TechFlops YouTube channel.',
  url: `${SITE}/techflops/`, depth: 1,
  body: `<main id="main"><article class="post">
<header class="post__head"><p class="post__tag">TechFlops</p><h1>TechFlops Publisher</h1><p class="post__sum">The private upload tool behind the <a href="${TF_CHANNEL}" target="_blank" rel="noreferrer">TechFlops channel on YouTube</a>.</p></header>
<p><a href="${TF_CHANNEL}" target="_blank" rel="noreferrer">TechFlops</a> is my YouTube and Instagram channel of animated explainers about how everyday technology works.</p>
<p>TechFlops Publisher is a small command-line script I run on my own computer to upload my finished videos to my own channel. It uses YouTube API Services and the Instagram Graph API, and the <a href="privacy.html">privacy policy</a> lists exactly what it can access. It is not offered to anyone else.</p>
<ul><li><a href="${TF_CHANNEL}" target="_blank" rel="noreferrer">TechFlops on YouTube</a></li><li><a href="privacy.html">Privacy Policy</a></li><li><a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">YouTube Terms of Service</a></li></ul>
</article></main>`,
})
const techflopsPrivacy = page({
  title: 'TechFlops Publisher: Privacy Policy',
  desc: 'How TechFlops Publisher uses YouTube API Services and what data it keeps.',
  url: `${SITE}/techflops/privacy.html`, depth: 1,
  body: `<main id="main"><article class="post">
<header class="post__head"><p class="post__tag">TechFlops</p><h1>Privacy Policy</h1><p class="post__sum">TechFlops Publisher, last updated 2 December 2026.</p></header>
<p>TechFlops Publisher is a private command-line tool used only by ${esc(ME.name)}, owner of the <a href="${TF_CHANNEL}" target="_blank" rel="noreferrer">TechFlops YouTube channel</a>, to upload his own videos to his own YouTube channel and Instagram account. It is not offered to, or used by, anyone else.</p>
<h2>YouTube API Services</h2>
<p>TechFlops Publisher uses YouTube API Services. By using it you agree to be bound by the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">YouTube Terms of Service</a>. Google's handling of data is described in the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a>.</p>
<h2>What data is accessed</h2>
<p>The tool asks for these permissions, all on the owner's own Google account. It never accesses another user's account.</p>
<ul><li><code>youtube.upload</code>: to upload the video files, titles, descriptions, tags and thumbnails the owner chooses to the owner's own channel.</li><li><code>youtube.force-ssl</code>: to attach English captions to those videos and to check that the signed-in channel is TechFlops.</li><li><code>yt-analytics.readonly</code> and <code>youtube.readonly</code>: for a separate read-only report the owner runs, which reads his own videos' views, watch time, likes and new subscribers.</li></ul>
<p>It does not read, collect or store any other YouTube data.</p>
<h2>What data is stored, and where</h2>
<p>The only data stored is the OAuth tokens for the owner's own Google account and the owner's own channel report, kept in local files on the owner's computer. Nothing is sent to any server other than Google's (and Meta's, for Instagram uploads). Nothing is shared with or sold to third parties.</p>
<h2>Retention and deletion</h2>
<p>The tokens and reports are kept only while the tool is in use and can be deleted at any time by removing the local files. Access can also be revoked at any time on the <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noreferrer">Google security settings page</a>, after which the tool holds no data.</p>
<h2>Cookies and tracking</h2>
<p>The tool has no website component and uses no cookies, analytics or tracking.</p>
<h2>Contact</h2>
<p>Questions about this policy: <a href="mailto:rilambang@gmail.com">rilambang@gmail.com</a>.</p>
</article></main>`,
})

// ── Wrapped: a Wrapped-style story deck per year from git history ──────────────────
const wrappedHead = (b) => `<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="${b}${WRAPPED_CSS}">`
const wrapped = page({
  title: '2026, wrapped — Muhammad Ilham Rilambang',
  desc: `My 2026 in work, wrapped: ${WRAPPED.commits.toLocaleString('en-US')} commits, ${WRAPPED.projects} projects, ${WRAPPED.posts} posts and one very focused October.`,
  url: `${SITE}/wrapped/`, depth: 1, type: 'article', bare: true,
  image: `${SITE}/assets/wrapped/og.png`,
  head: wrappedHead('../'),
  body: wrappedBody(),
})
const wrappedPast = Object.fromEntries(Object.values(WRAPPED_PAST).map((Y) => [Y.year, page({
  title: `${Y.year}, wrapped — Muhammad Ilham Rilambang`,
  desc: `My ${Y.year} in work, wrapped: ${Y.commits.toLocaleString('en-US')} commits, ${Y.projects} ${Y.projects === 1 ? 'project' : 'projects'} and ${Y.activeDays} active ${Y.activeDays === 1 ? 'day' : 'days'}.`,
  url: `${SITE}/wrapped/${Y.year}/`, depth: 2, type: 'article', bare: true,
  image: `${SITE}/assets/wrapped/og-${Y.year}.png`,
  head: wrappedHead('../../'),
  body: wrappedPastBody(Y.year, '../../'),
})]))

// ── write ───────────────────────────────────────────────────────────────────────────
fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'blog'), { recursive: true })
fs.mkdirSync(path.join(OUT, 'wrapped'), { recursive: true })
fs.cpSync(path.join(HERE, 'assets'), path.join(OUT, 'assets'), { recursive: true })
fs.copyFileSync(path.join(HERE, 'assets', 'og.png'), path.join(OUT, 'og.png'))
fs.writeFileSync(path.join(OUT, 'index.html'), home)
fs.mkdirSync(path.join(OUT, 'techflops'), { recursive: true })
fs.writeFileSync(path.join(OUT, 'techflops', 'index.html'), techflopsHome)
fs.writeFileSync(path.join(OUT, 'techflops', 'privacy.html'), techflopsPrivacy)
fs.writeFileSync(path.join(OUT, 'blog', 'index.html'), index)
POSTS.forEach((p, i) => fs.writeFileSync(path.join(OUT, 'blog', `${p.slug}.html`), article(p, i)))
fs.writeFileSync(path.join(OUT, 'wrapped', 'index.html'), wrapped)
for (const Y of Object.values(WRAPPED_PAST)) {
  fs.mkdirSync(path.join(OUT, 'wrapped', String(Y.year)), { recursive: true })
  fs.writeFileSync(path.join(OUT, 'wrapped', String(Y.year), 'index.html'), wrappedPast[Y.year])
}
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
  [`${SITE}/`, `${SITE}/blog/`, `${SITE}/wrapped/`, ...Object.values(WRAPPED_PAST).map((Y) => `${SITE}/wrapped/${Y.year}/`), `${SITE}/techflops/`, `${SITE}/techflops/privacy.html`, ...POSTS.map((p) => `${SITE}/blog/${p.slug}.html`)].map((u) => `<url><loc>${u}</loc></url>`).join('') + '</urlset>\n')
fs.writeFileSync(path.join(OUT, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(ME.name)}: Writing</title><link>${SITE}/blog/</link><description>Notes on the craft of iOS.</description>` +
  NEWEST.map((p) => `<item><title>${esc(p.title)}</title><link>${SITE}/blog/${p.slug}.html</link><guid>${SITE}/blog/${p.slug}.html</guid><description>${esc(p.summary)}</description></item>`).join('') + '</channel></rss>\n')
console.log(`${POSTS.length} articles, ${POSTS.reduce((n, p) => n + (p.body.match(/class="fig"/g) || []).length, 0)} figures -> docs/`)
