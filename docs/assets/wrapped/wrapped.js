// Wrapped — tap/swipe/keyboard story deck, count-ups, autoplay and the
// canvas share card. Theme colours come from the --wp-* tokens on #wr.
// No dependencies, no network calls, no analytics.
(() => {
  const root = document.getElementById('wr')
  if (!root) return
  const css = getComputedStyle(root)
  const cssVar = (name, fallback) => css.getPropertyValue(name).trim() || fallback
  const hexRgba = (hex, a) => {
    const h = hex.replace('#', '')
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
    const v = parseInt(full, 16)
    return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`
  }
  const T = {
    pencil: cssVar('--wp-pencil', '#fcf0f3'),
    lead: cssVar('--wp-lead', '#d6b9c1'),
    ink: cssVar('--wp-ink', '#ff8aa3'),
    bg0: cssVar('--wp-bg-0', '#12050a'),
    bg1: cssVar('--wp-bg-1', '#3b0e20'),
    bg2: cssVar('--wp-bg-2', '#1a0a10'),
    bg3: cssVar('--wp-bg-3', '#0a0306'),
    glow2: cssVar('--wp-glow-2', '#7a1c3a'),
    card: cssVar('--wp-card', 'rgba(255, 255, 255, 0.06)'),
    pill: cssVar('--wp-pill', 'rgba(255, 255, 255, 0.08)'),
    rule: cssVar('--wp-rule', 'rgba(255, 255, 255, 0.14)'),
    edge: cssVar('--wp-edge', 'rgba(255, 255, 255, 0.16)'),
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const slides = [...root.querySelectorAll('.wr-slide')]
  const segs = [...root.querySelectorAll('.wr__seg')]
  const stage = root.querySelector('.wr__stage')
  const pauseBtn = document.getElementById('wr-pause')
  const curEl = document.getElementById('wr-cur')
  const statsEl = document.getElementById('wr-stats')
  const stats = statsEl ? JSON.parse(statsEl.textContent) : null
  const last = slides.length - 1
  const n = (x) => Math.round(x).toLocaleString('en-US')

  let cur = 0
  let elapsed = 0
  let lastTs = 0
  let paused = false
  const playing = !calm
  const seen = new Set()

  function paintProgress() {
    segs.forEach((seg, k) => {
      const bar = seg.firstElementChild
      seg.classList.toggle('is-done', k < cur)
      seg.classList.toggle('is-current', k === cur)
      if (k < cur) { bar.style.transform = 'scaleX(1)'; bar.style.background = '' }
      else if (k === cur) {
        const d = +slides[cur].dataset.dur || 0
        const p = playing && d > 0 && !calm ? Math.min(1, elapsed / d) : 1
        bar.style.transform = `scaleX(${p})`
        bar.style.background = 'var(--wp-ink)'
      } else { bar.style.transform = 'scaleX(0)'; bar.style.background = '' }
    })
  }

  function animateCounts(slide) {
    const els = [...slide.querySelectorAll('[data-count]')]
    if (!els.length) return
    if (calm) { els.forEach((el) => { el.textContent = n(+el.dataset.count) }); return }
    const start = performance.now()
    const dur = 1050
    els.forEach((el) => { el.textContent = '0' })
    const frame = (now) => {
      const t = Math.min(1, (now - start) / dur)
      const e = 1 - Math.pow(1 - t, 4)
      els.forEach((el) => { el.textContent = n(+el.dataset.count * e) })
      if (t < 1) requestAnimationFrame(frame)
      else els.forEach((el) => { el.textContent = n(+el.dataset.count) })
    }
    requestAnimationFrame(frame)
  }

  function syncPause() {
    if (!pauseBtn) return
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false')
    pauseBtn.setAttribute('aria-label', paused ? 'Resume autoplay' : 'Pause autoplay')
  }

  function show(index) {
    const next = Math.max(0, Math.min(last, index))
    cur = next
    elapsed = 0
    slides.forEach((s, k) => {
      const on = k === cur
      s.classList.toggle('is-active', on)
      s.setAttribute('aria-hidden', on ? 'false' : 'true')
      if ('inert' in s) s.inert = !on
    })
    root.classList.toggle('is-last', cur === last)
    if (curEl) curEl.textContent = String(cur + 1)
    if (!seen.has(cur)) { seen.add(cur); animateCounts(slides[cur]) }
    paintProgress()
    try { history.replaceState(null, '', cur === 0 ? location.pathname + location.search : '#' + (cur + 1)) } catch {}
  }

  function slideFromHash() {
    const m = String(location.hash).match(/^#(\d+)$/)
    if (!m) return 0
    const i = +m[1] - 1
    return i >= 0 && i <= last ? i : 0
  }
  const shareUrl = () => location.href.split('#')[0]

  function tick(ts) {
    if (!lastTs) lastTs = ts
    const dt = Math.min(120, ts - lastTs)
    lastTs = ts
    if (playing && !paused && cur < last) {
      const d = +slides[cur].dataset.dur || 0
      if (d > 0) {
        elapsed += dt
        if (elapsed >= d) show(cur + 1)
        else paintProgress()
      }
    }
    requestAnimationFrame(tick)
  }

  // navigation: progress segments, arrows, keys, tap sides, swipe
  segs.forEach((seg) => seg.addEventListener('click', () => show(+seg.dataset.goto)))
  root.querySelectorAll('.wr__arrow').forEach((btn) => btn.addEventListener('click', () => show(cur + (+btn.dataset.dir))))
  if (pauseBtn) pauseBtn.addEventListener('click', () => { paused = !paused; syncPause() })

  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const tag = e.target && e.target.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); show(cur + 1) }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1) }
    else if (e.key === ' ' || e.key === 'Spacebar') {
      if (e.target && e.target.closest && e.target.closest('button, a')) return
      e.preventDefault(); show(cur + 1)
    } else if (e.key === 'Home') { e.preventDefault(); show(0) }
    else if (e.key === 'End') { e.preventDefault(); show(last) }
  })

  const interactive = 'button, a, input, textarea, select, canvas, .wr__no-nav'
  let down = null
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (e.target.closest && e.target.closest(interactive)) return
    down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId }
  })
  stage.addEventListener('pointerup', (e) => {
    if (!down || e.pointerId !== down.id) return
    const dx = e.clientX - down.x, dy = e.clientY - down.y, dt = performance.now() - down.t
    down = null
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3 && dt < 700) {
      show(cur + (dx < 0 ? 1 : -1))
      return
    }
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 500) {
      if (e.target.closest && e.target.closest(interactive)) return
      if (window.getSelection && String(window.getSelection()).length) return
      const rect = root.getBoundingClientRect()
      show(cur + (e.clientX - rect.left < rect.width / 2 ? -1 : 1))
    }
  })
  stage.addEventListener('pointercancel', () => { down = null })

  // ── share card ────────────────────────────────────────────────────────────
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r)
    else {
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r)
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r)
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath()
    }
  }

  const DISP = '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
  const MONO = '"JetBrains Mono", ui-monospace, monospace'

  function cardFit(ctx, text, weight, size, maxW, min = 24) {
    let fs = size
    while (fs > min) {
      ctx.font = `${weight} ${fs}px ${DISP}`
      if (ctx.measureText(text).width <= maxW) break
      fs -= 2
    }
    ctx.font = `${weight} ${fs}px ${DISP}`
    return fs
  }

  function paintCardBase(ctx, W, H, s) {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = T.bg0; ctx.fillRect(0, 0, W, H)
    let g = ctx.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, T.bg1); g.addColorStop(0.46, T.bg2); g.addColorStop(1, T.bg3)
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    const orb = (x, y, r, c1, c2) => {
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r)
      rg.addColorStop(0, c1); rg.addColorStop(1, c2)
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H)
    }
    orb(920, 260, 650, hexRgba(T.ink, 0.4), hexRgba(T.ink, 0))
    orb(130, 1680, 720, hexRgba(T.glow2, 0.8), hexRgba(T.glow2, 0))

    rr(ctx, 56, 56, W - 112, H - 112, 56)
    g = ctx.createLinearGradient(56, 56, W - 56, H - 56)
    g.addColorStop(0, 'rgba(255,255,255,0.12)'); g.addColorStop(0.5, 'rgba(255,255,255,0.035)'); g.addColorStop(1, 'rgba(255,255,255,0.07)')
    ctx.fillStyle = g; ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke()

    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    ctx.fillStyle = T.ink
    ctx.font = `600 30px ${DISP}`
    ctx.textAlign = 'right'
    ctx.fillText(`${s.year} WRAPPED`, W - 128, 168)
    ctx.textAlign = 'left'
  }

  function paintCardFooter(ctx, W, s) {
    ctx.strokeStyle = T.edge; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(128, 1730); ctx.lineTo(W - 128, 1730); ctx.stroke()
    ctx.fillStyle = T.lead; ctx.font = `500 26px ${DISP}`
    ctx.textAlign = 'left'
    ctx.fillText(s.dateLabel, 128, 1782)
    if (s.url) {
      ctx.textAlign = 'right'
      cardFit(ctx, s.url, 500, 26, 440)
      ctx.fillText(s.url, W - 128, 1782)
    }
    ctx.textAlign = 'left'
  }

  function drawCard(canvas, s) {
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = canvas.width, H = canvas.height
    const MONTHS = s.months
    const maxMonth = Math.max(...MONTHS)
    const fitSize = (text, weight, size, maxW) => {
      let fs = size
      while (fs > 30) {
        ctx.font = `${weight} ${fs}px ${DISP}`
        if (ctx.measureText(text).width <= maxW) break
        fs -= 2
      }
      ctx.font = `${weight} ${fs}px ${DISP}`
    }

    paintCardBase(ctx, W, H, s)

    ctx.fillStyle = T.pencil
    ctx.font = `700 62px ${DISP}`
    ctx.fillText('Muhammad Ilham', 128, 274)
    ctx.fillText('Rilambang', 128, 342)

    ctx.font = `800 228px ${DISP}`
    let g = ctx.createLinearGradient(120, 420, 760, 700)
    g.addColorStop(0, '#ffffff'); g.addColorStop(1, T.ink)
    ctx.fillStyle = g
    ctx.fillText(n(s.commits), 120, 626)
    ctx.fillStyle = T.ink
    ctx.font = `600 50px ${DISP}`
    ctx.fillText(`commits in ${s.year}`, 128, 700)

    ctx.strokeStyle = T.edge; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(128, 730); ctx.lineTo(W - 128, 730); ctx.stroke()

    const stat = (x, y, value, label) => {
      ctx.fillStyle = T.pencil; ctx.font = `800 84px ${DISP}`
      ctx.fillText(value, x, y)
      ctx.fillStyle = T.lead; ctx.font = `500 30px ${DISP}`
      ctx.fillText(label, x, y + 44)
    }
    stat(128, 868, n(s.activeDays), 'active days')
    stat(590, 868, n(s.streak), 'day streak')
    stat(128, 1034, n(s.projects), s.projects === 1 ? 'project' : 'projects')
    stat(590, 1034, n(s.fourth.value), s.fourth.label)

    // month sparkline
    const bx = 128, bw = W - 256, gap = 16, barW = (bw - gap * 11) / 12, baseY = 1253, maxH = 90
    for (let i = 0; i < 12; i++) {
      const h = Math.max(4, (MONTHS[i] / maxMonth) * maxH)
      ctx.fillStyle = i === s.topMonthIndex ? T.ink : 'rgba(255,255,255,0.32)'
      rr(ctx, bx + i * (barW + gap), baseY - h, barW, h, 5)
      ctx.fill()
    }

    ctx.fillStyle = T.ink; ctx.font = `600 28px ${DISP}`
    ctx.fillText('TOP PROJECT', 128, 1353)
    ctx.fillStyle = T.pencil
    fitSize(s.topProject, 700, 62, W - 256)
    ctx.fillText(s.topProject, 128, 1423)
    ctx.fillStyle = T.lead; ctx.font = `500 32px ${DISP}`
    ctx.fillText(`${n(s.topProjectCommits)} commits · ${s.topProjectShare}% of the year`, 128, 1477)

    ctx.fillStyle = T.ink; ctx.font = `600 28px ${DISP}`
    ctx.fillText('TOP LANGUAGE', 128, 1581)
    ctx.fillStyle = T.pencil
    fitSize(`${s.topLanguage} · ${n(s.topLanguageCommits)} commits`, 700, 54, W - 256)
    ctx.fillText(`${s.topLanguage} · ${n(s.topLanguageCommits)} commits`, 128, 1643)

    paintCardFooter(ctx, W, s)
  }

  function drawSlideCard(canvas, slide, s) {
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = canvas.width, H = canvas.height
    const x0 = 128, maxW = W - 256

    const rawText = (el) => {
      if (!el) return ''
      const clone = el.cloneNode(true)
      clone.querySelectorAll('br').forEach((br) => br.replaceWith('\n'))
      return clone.textContent.split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n')
    }
    const valueText = (el) => {
      if (!el) return ''
      if (el.dataset && el.dataset.count != null && el.dataset.count !== '') return n(+el.dataset.count)
      return rawText(el)
    }
    const wrapLines = (str, width) => {
      const out = []
      for (const para of String(str).split('\n')) {
        const words = para.split(' ').filter(Boolean)
        let line = ''
        for (const word of words) {
          const test = line ? `${line} ${word}` : word
          if (!line || ctx.measureText(test).width <= width) line = test
          else { out.push(line); line = word }
        }
        if (line) out.push(line)
      }
      return out
    }
    const setFont = (weight, size, fam = DISP) => { ctx.font = `${weight} ${size}px ${fam}` }

    const paintContent = (startY) => {
      let y = startY
      for (const el of [...slide.children]) {
        if (!el || el.nodeType !== 1) continue
        const cl = el.classList
        if (cl.contains('wr-ghost') || cl.contains('wr-tap') || cl.contains('wr-share') || cl.contains('wr-hours__axis')) continue
        if (cl.contains('wr-kicker')) {
          setFont(600, 27)
          ctx.fillStyle = T.ink; ctx.textAlign = 'left'
          const base = y + 27
          ctx.fillText(rawText(el), x0, base)
          y = base + 52
        } else if (cl.contains('wr-title')) {
          const xl = cl.contains('wr-title--xl'), sm = cl.contains('wr-title--sm')
          let ts = xl ? 186 : sm ? 62 : 68
          let lines = rawText(el).split('\n')
          if (xl) {
            setFont(700, ts)
            const widest = Math.max(...lines.map((line) => ctx.measureText(line).width))
            if (widest > maxW) { ts = Math.max(84, Math.floor(ts * maxW / widest)); setFont(700, ts) }
          } else {
            setFont(700, ts)
            lines = lines.flatMap((line) => wrapLines(line, maxW))
          }
          setFont(700, ts)
          ctx.fillStyle = T.pencil; ctx.textAlign = 'left'
          const lh = ts * 1.09
          let base = y + ts * 0.82
          for (const line of lines) { ctx.fillText(line, x0, base); base += lh }
          y = base - lh + 50
        } else if (cl.contains('wr-big')) {
          const text = valueText(el)
          const max = cl.contains('wr-big--count') ? 286 : cl.contains('wr-big--word') ? 210 : 240
          const size = cardFit(ctx, text, 800, max, maxW, 92)
          setFont(800, size)
          const base = y + size * 0.82
          const g = ctx.createLinearGradient(x0, base - size * 0.8, x0 + Math.min(maxW, size * 2), base)
          g.addColorStop(0, '#ffffff'); g.addColorStop(1, T.ink)
          ctx.fillStyle = g; ctx.textAlign = 'left'
          ctx.fillText(text, x0 - 6, base)
          y = base + 48
        } else if (cl.contains('wr-sub')) {
          const size = cl.contains('wr-sub--small') ? 29 : 31
          const lh = Math.round(size * 1.48)
          setFont(500, size)
          ctx.fillStyle = T.lead; ctx.textAlign = 'left'
          const lines = wrapLines(rawText(el), maxW)
          let base = y + size
          for (const line of lines) { ctx.fillText(line, x0, base); base += lh }
          y = base - lh + 42
        } else if (cl.contains('wr-pills')) {
          const items = [...el.querySelectorAll('span')].map(rawText).filter(Boolean)
          if (items.length) {
            setFont(600, 24)
            const h = 54, gx = 12, gy = 12
            let px = x0, py = y
            for (const item of items) {
              const w = ctx.measureText(item).width + 40
              if (px > x0 && px + w > x0 + maxW) { px = x0; py += h + gy }
              rr(ctx, px, py, w, h, 999)
              ctx.fillStyle = T.pill; ctx.fill()
              ctx.strokeStyle = T.edge; ctx.lineWidth = 2; ctx.stroke()
              ctx.fillStyle = T.pencil; ctx.textAlign = 'left'
              ctx.fillText(item, px + 20, py + 34)
              px += w + gx
            }
            y = py + h + 38
          }
        } else if (cl.contains('wr-stats')) {
          const tiles = [...el.children].map((d) => ({
            value: valueText(d.querySelector('strong')),
            label: rawText(d.querySelector('span')),
          }))
          if (tiles.length) {
            const gap = 18, th = 158, tw = (maxW - gap * (tiles.length - 1)) / tiles.length
            tiles.forEach((t, i) => {
              const tx = x0 + i * (tw + gap)
              rr(ctx, tx, y, tw, th, 24)
              ctx.fillStyle = T.card; ctx.fill()
              ctx.strokeStyle = T.rule; ctx.lineWidth = 2; ctx.stroke()
              const vs = cardFit(ctx, t.value, 800, 58, tw - 28, 24)
              setFont(800, vs)
              ctx.fillStyle = T.pencil; ctx.textAlign = 'center'
              ctx.fillText(t.value, tx + tw / 2, y + 74)
              const ls = t.label.length > 17 ? 20 : 23
              setFont(500, ls)
              ctx.fillStyle = T.lead
              const lines = wrapLines(t.label, tw - 24).slice(0, 2)
              let lb = y + 112
              for (const line of lines) { ctx.fillText(line, tx + tw / 2, lb); lb += ls + 5 }
            })
            ctx.textAlign = 'left'
            y += th + 40
          }
        } else if (cl.contains('wr-dots')) {
          const count = el.querySelectorAll('.wr-dot').length
          if (count) {
            const cols = Math.min(10, count), size = 38, gap = 14
            for (let i = 0; i < count; i++) {
              const cx = x0 + (i % cols) * (size + gap) + size / 2
              const cy = y + Math.floor(i / cols) * (size + gap) + size / 2
              ctx.beginPath(); ctx.arc(cx, cy, size / 2, 0, Math.PI * 2)
              ctx.fillStyle = T.ink; ctx.globalAlpha = 0.88; ctx.fill(); ctx.globalAlpha = 1
            }
            y += Math.ceil(count / cols) * (size + gap) - gap + 42
          }
        } else if (cl.contains('wr-rank')) {
          const rows = [...el.querySelectorAll('.wr-rank__row')].map((row) => ({
            n: rawText(row.querySelector('.wr-rank__n')),
            name: rawText(row.querySelector('.wr-rank__name')),
            val: rawText(row.querySelector('.wr-rank__val')),
          }))
          if (rows.length) {
            const maxVal = Math.max(1, ...rows.map((r) => +String(r.val).replace(/[^\d]/g, '') || 0))
            const rowH = 96
            rows.forEach((row, i) => {
              const ry = y + i * rowH, first = i === 0
              const val = +String(row.val).replace(/[^\d]/g, '') || 0
              ctx.textAlign = 'left'
              setFont(600, 22, MONO)
              ctx.fillStyle = T.lead; ctx.fillText(row.n, x0, ry + 32)
              setFont(first ? 700 : 600, first ? 34 : 30)
              ctx.fillStyle = T.pencil; ctx.fillText(row.name, x0 + 52, ry + 33)
              ctx.textAlign = 'right'
              setFont(600, first ? 28 : 25)
              ctx.fillStyle = T.lead; ctx.fillText(row.val, W - 128, ry + 33)
              const tx = x0 + 52, tw = maxW - 52, th = first ? 12 : 9, ty = ry + 54
              rr(ctx, tx, ty, tw, th, 999); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill()
              rr(ctx, tx, ty, Math.max(8, tw * val / maxVal), th, 999)
              ctx.fillStyle = first ? T.ink : 'rgba(255,255,255,0.5)'; ctx.fill()
            })
            ctx.textAlign = 'left'
            y += rows.length * rowH + 22
          }
        } else if (cl.contains('wr-chart')) {
          const months = s.months || []
          if (months.length === 12) {
            const maxM = Math.max(1, ...months), top = s.topMonthIndex ?? months.indexOf(maxM)
            const gap = 18, cw = (maxW - gap * 11) / 12, barMax = 170, baseY = y + 34 + barMax
            const labels = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
            months.forEach((v, i) => {
              const h = Math.max(6, v / maxM * barMax), cx = x0 + i * (cw + gap), isTop = i === top
              rr(ctx, cx, baseY - h, cw, h, 6)
              ctx.fillStyle = isTop ? T.ink : 'rgba(255,255,255,0.32)'; ctx.fill()
              ctx.textAlign = 'center'
              if (isTop) {
                setFont(700, 24); ctx.fillStyle = T.ink
                ctx.fillText(n(v), cx + cw / 2, baseY - h - 14)
              }
              setFont(isTop ? 700 : 500, 22)
              ctx.fillStyle = isTop ? T.ink : T.lead
              ctx.fillText(labels[i], cx + cw / 2, baseY + 32)
            })
            ctx.textAlign = 'left'
            y = baseY + 32 + 42
          }
        } else if (cl.contains('wr-langs')) {
          const rows = [...el.querySelectorAll('.wr-lang')].map((row) => ({
            name: rawText(row.querySelector('.wr-lang__name')),
            val: rawText(row.querySelector('.wr-lang__val')),
          }))
          if (rows.length) {
            const maxVal = Math.max(1, ...rows.map((r) => +String(r.val).replace(/[^\d]/g, '') || 0))
            const rowH = 78
            rows.forEach((row, i) => {
              const ry = y + i * rowH, first = i === 0
              const val = +String(row.val).replace(/[^\d]/g, '') || 0
              setFont(600, first ? 32 : 28)
              ctx.fillStyle = T.pencil; ctx.textAlign = 'left'
              ctx.fillText(row.name, x0, ry + 31)
              const tx = x0 + 200, tw = W - 128 - 90 - tx
              rr(ctx, tx, ry + 18, tw, 12, 999); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill()
              rr(ctx, tx, ry + 18, Math.max(8, tw * val / maxVal), 12, 999)
              ctx.fillStyle = first ? T.ink : 'rgba(255,255,255,0.5)'; ctx.fill()
              setFont(600, 26); ctx.fillStyle = T.lead; ctx.textAlign = 'right'
              ctx.fillText(row.val, W - 128, ry + 31)
            })
            ctx.textAlign = 'left'
            y += rows.length * rowH + 20
          }
        } else if (cl.contains('wr-cards')) {
          const cards = [...el.querySelectorAll('.wr-card')].map((card) => ({
            wide: card.classList.contains('wr-card--wide'),
            tag: rawText(card.querySelector('.wr-card__tag')),
            value: valueText(card.querySelector('strong')),
            meta: rawText(card.querySelector('.wr-card__meta')),
            meta2: rawText(card.querySelector('.wr-card__big .wr-card__meta')),
            desc: rawText(card.querySelector('p')),
          }))
          const normal = cards.filter((c) => !c.wide), wide = cards.filter((c) => c.wide)
          if (normal.length) {
            const gap = 20, cw = (maxW - gap) / 2, ch = 250
            normal.forEach((card, i) => {
              if (i && i % 2 === 0) y += ch + gap
              const cx = x0 + (i % 2) * (cw + gap)
              rr(ctx, cx, y, cw, ch, 28)
              ctx.fillStyle = T.card; ctx.fill()
              ctx.strokeStyle = T.rule; ctx.lineWidth = 2; ctx.stroke()
              setFont(600, 20); ctx.fillStyle = T.ink; ctx.textAlign = 'left'
              ctx.fillText(card.tag.toUpperCase(), cx + 28, y + 48)
              setFont(800, 64); ctx.fillStyle = T.pencil
              ctx.fillText(card.value, cx + 28, y + 128)
              setFont(500, 22); ctx.fillStyle = T.lead
              ctx.fillText(card.meta, cx + 28, y + 166)
              setFont(400, 23); ctx.fillStyle = T.lead
              const lines = wrapLines(card.desc, cw - 56).slice(0, 2)
              let lb = y + 204
              for (const line of lines) { ctx.fillText(line, cx + 28, lb); lb += 31 }
            })
            y += Math.ceil(normal.length / 2) * ch + Math.max(0, Math.ceil(normal.length / 2) - 1) * gap + 20
          }
          if (wide.length) {
            const wh = 158
            wide.forEach((card, i) => {
              const wy = y + i * (wh + 20)
              rr(ctx, x0, wy, maxW, wh, 28)
              ctx.fillStyle = T.card; ctx.fill()
              ctx.strokeStyle = T.rule; ctx.lineWidth = 2; ctx.stroke()
              setFont(600, 22); ctx.fillStyle = T.ink; ctx.textAlign = 'left'
              ctx.fillText(card.tag.toUpperCase(), x0 + 32, wy + 58)
              setFont(400, 23); ctx.fillStyle = T.lead
              ctx.fillText(card.meta, x0 + 32, wy + 96)
              setFont(600, 22); ctx.fillStyle = T.lead; ctx.textAlign = 'right'
              ctx.fillText(card.meta2, x0 + maxW - 32, wy + 96)
              const mw = ctx.measureText(card.meta2).width
              setFont(700, 58); ctx.fillStyle = T.pencil
              ctx.fillText(card.value, x0 + maxW - 32 - mw - 14, wy + 100)
            })
            ctx.textAlign = 'left'
            y += wide.length * wh + (wide.length - 1) * 20 + 40
          }
        } else if (cl.contains('wr-hours')) {
          const hours = s.hours || []
          if (hours.length === 24) {
            const top = new Set(s.topHours || []), maxH = Math.max(1, ...hours)
            const gap = 5, cw = (maxW - gap * 23) / 24, barMax = 170, baseY = y + barMax + 12
            hours.forEach((v, i) => {
              const h = Math.max(4, v / maxH * barMax), cx = x0 + i * (cw + gap)
              rr(ctx, cx, baseY - h, cw, h, 4)
              ctx.fillStyle = top.has(i) ? T.ink : 'rgba(255,255,255,0.3)'; ctx.fill()
            })
            const labels = ['00', '06', '12', '17', '23']
            setFont(500, 20, MONO); ctx.fillStyle = T.lead
            labels.forEach((label, i) => {
              ctx.textAlign = i === 0 ? 'left' : i === labels.length - 1 ? 'right' : 'center'
              ctx.fillText(label, x0 + maxW * i / (labels.length - 1), baseY + 36)
            })
            ctx.textAlign = 'left'
            y = baseY + 36 + 36
          }
        } else if (cl.contains('wr-link')) {
          const text = rawText(el)
          if (text) {
            setFont(600, 28); ctx.fillStyle = T.ink; ctx.textAlign = 'left'
            ctx.fillText(text, x0, y + 28)
            y += 28 + 38
          }
        } else if (cl.contains('wr-note')) {
          const text = rawText(el)
          if (text) {
            const size = 24, lh = 35
            setFont(500, size); ctx.fillStyle = T.lead; ctx.textAlign = 'left'
            const lines = wrapLines(text, maxW)
            let base = y + size
            for (const line of lines) { ctx.fillText(line, x0, base); base += lh }
            y = base - lh + 34
          }
        }
      }
      return y
    }

    paintCardBase(ctx, W, H, s)
    const cover = slide.classList.contains('wr-slide--cover')
    if (cover) {
      ctx.save()
      ctx.fillStyle = 'rgba(255,255,255,0.045)'
      ctx.textAlign = 'right'
      setFont(800, 360)
      ctx.fillText(String(s.year), W - 64, 760)
      ctx.restore()
    }
    let startY = cover ? 760 : 210
    if (!cover) {
      const end = paintContent(210)
      const offset = Math.max(0, Math.floor((1680 - end) / 2))
      paintCardBase(ctx, W, H, s)
      startY = 210 + offset
    }
    ctx.textBaseline = 'alphabetic'
    paintContent(startY)
    paintCardFooter(ctx, W, s)
  }

  const statusEls = [...new Set(root.querySelectorAll('#wr-status, [data-wr-status]'))]
  const toastEl = root.querySelector('.wr__toast')
  let flashTimer = 0
  function flash(msg) {
    if (cur === last) statusEls.forEach((el) => { el.textContent = msg })
    if (toastEl) {
      toastEl.textContent = msg
      toastEl.classList.add('is-on')
      clearTimeout(flashTimer)
      flashTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2200)
    }
  }

  const currentSlideUrl = () => shareUrl() + (cur ? '#' + (cur + 1) : '')

  async function copyLink(url = shareUrl()) {
    try { await navigator.clipboard.writeText(url); flash('Link copied.'); return } catch {}
    const ta = document.createElement('textarea')
    ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select()
    try { document.execCommand('copy'); flash('Link copied.') } catch { flash('Copy the page URL from the address bar.') }
    ta.remove()
  }

  const fontsReady = () => (document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve())

  function makeSlideCanvas() {
    if (!stats) return null
    const canvas = document.createElement('canvas')
    canvas.width = 1080; canvas.height = 1920
    try {
      if (cur === last) drawCard(canvas, stats)
      else drawSlideCard(canvas, slides[cur], stats)
    } catch { return null }
    return canvas
  }

  function slideFileInfo() {
    const year = stats ? stats.year : 2026
    if (cur === last && stats) {
      return {
        filename: `ilham-${year}-wrapped.png`,
        text: `My ${year} in work, wrapped: ${n(stats.commits)} commits, ${stats.projects} ${stats.projects === 1 ? 'project' : 'projects'}, ${stats.activeDays} active days.`,
      }
    }
    const label = (slides[cur].getAttribute('aria-label') || '').split(': ').slice(1).join(': ') || 'slide'
    return {
      filename: `ilham-${year}-wrapped-${String(cur + 1).padStart(2, '0')}.png`,
      text: `My ${year} in work, wrapped: ${label}.`,
    }
  }

  async function downloadCard() {
    await fontsReady()
    const canvas = makeSlideCanvas()
    if (!canvas) { flash('Could not make the card — try Share.'); return }
    const { filename } = slideFileInfo()
    const save = (blob) => {
      if (!blob) { flash('Could not make the card — try Share.'); return }
      const a = document.createElement('a')
      const u = URL.createObjectURL(blob)
      a.href = u; a.download = filename
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(u), 2000)
      flash(cur === last ? 'Share card downloaded.' : 'Slide saved as PNG.')
    }
    if (canvas.toBlob) canvas.toBlob(save, 'image/png')
    else flash('Could not make the card — try Share.')
  }

  async function shareCard() {
    await fontsReady()
    const canvas = makeSlideCanvas()
    const url = currentSlideUrl()
    const year = stats ? stats.year : 2026
    const info = slideFileInfo()
    try {
      if (canvas && navigator.canShare) {
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'))
        if (blob) {
          const file = new File([blob], info.filename, { type: 'image/png' })
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: `${year} Wrapped`, text: info.text })
            flash('Shared.'); return
          }
        }
      }
      if (navigator.share) { await navigator.share({ title: `${year} Wrapped`, text: info.text, url }); flash('Shared.'); return }
      await copyLink(url)
    } catch (err) {
      if (err && err.name === 'AbortError') return
      await copyLink(url)
    }
  }

  const dlBtn = document.getElementById('wr-download')
  const shBtn = document.getElementById('wr-share')
  const cpBtn = document.getElementById('wr-copy')
  if (dlBtn) dlBtn.addEventListener('click', downloadCard)
  if (shBtn) shBtn.addEventListener('click', shareCard)
  if (cpBtn) cpBtn.addEventListener('click', () => copyLink(shareUrl()))
  root.querySelectorAll('[data-wr-save]').forEach((btn) => btn.addEventListener('click', downloadCard))
  root.querySelectorAll('[data-wr-share]').forEach((btn) => btn.addEventListener('click', shareCard))

  const canvas = document.getElementById('wr-canvas')
  if (canvas && stats) {
    const draw = () => { try { drawCard(canvas, stats) } catch {} }
    draw()
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('800 228px "Bricolage Grotesque"'),
        document.fonts.load('700 62px "Bricolage Grotesque"'),
        document.fonts.load('600 50px "Bricolage Grotesque"'),
        document.fonts.load('500 30px "Bricolage Grotesque"'),
      ]).then(() => document.fonts.ready).then(draw).catch(() => {})
    }
  }

  // start
  root.classList.toggle('is-manual', calm)
  if (calm && pauseBtn) pauseBtn.hidden = true
  syncPause()
  show(slideFromHash())
  addEventListener('hashchange', () => {
    const h = slideFromHash()
    if (h !== cur) show(h)
  })
  requestAnimationFrame(tick)
})()
