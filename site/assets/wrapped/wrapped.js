// 2026 Wrapped — tap/swipe/keyboard story deck, count-ups, autoplay and the
// canvas share card. No dependencies, no network calls, no analytics.
(() => {
  const root = document.getElementById('wr')
  if (!root) return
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
  const scriptEl = document.currentScript || document.querySelector('script[src*="assets/wrapped/wrapped.js"]')
  const ICON_SRC = new URL('pijar-icon.jpg', scriptEl ? scriptEl.src : location.href).href
  let pijarIcon = null
  let iconPromise = null
  function loadPijarIcon() {
    if (pijarIcon) return Promise.resolve(pijarIcon)
    if (!iconPromise) {
      iconPromise = new Promise((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => { pijarIcon = img; resolve(img) }
        img.onerror = () => resolve(null)
        img.src = ICON_SRC
      })
    }
    return iconPromise
  }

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

  function drawCard(canvas, s, icon) {
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = canvas.width, H = canvas.height
    const disp = '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    const MONTHS = s.months
    const maxMonth = Math.max(...MONTHS)
    const fitSize = (text, weight, size, maxW) => {
      let fs = size
      while (fs > 30) {
        ctx.font = `${weight} ${fs}px ${disp}`
        if (ctx.measureText(text).width <= maxW) break
        fs -= 2
      }
      ctx.font = `${weight} ${fs}px ${disp}`
    }

    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#12050a'; ctx.fillRect(0, 0, W, H)
    let g = ctx.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, '#3b0e20'); g.addColorStop(0.46, '#1a0a10'); g.addColorStop(1, '#0a0306')
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    const orb = (x, y, r, c1, c2) => {
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r)
      rg.addColorStop(0, c1); rg.addColorStop(1, c2)
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H)
    }
    orb(920, 260, 650, 'rgba(255,138,163,0.4)', 'rgba(255,138,163,0)')
    orb(130, 1680, 720, 'rgba(122,28,58,0.8)', 'rgba(122,28,58,0)')

    rr(ctx, 56, 56, W - 112, H - 112, 56)
    g = ctx.createLinearGradient(56, 56, W - 56, H - 56)
    g.addColorStop(0, 'rgba(255,255,255,0.12)'); g.addColorStop(0.5, 'rgba(255,255,255,0.035)'); g.addColorStop(1, 'rgba(255,255,255,0.07)')
    ctx.fillStyle = g; ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke()

    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    ctx.fillStyle = '#ff8aa3'
    ctx.font = `600 30px ${disp}`
    ctx.textAlign = 'right'
    ctx.fillText(`${s.year} WRAPPED`, W - 128, 168)
    ctx.textAlign = 'left'

    ctx.fillStyle = '#fcf0f3'
    ctx.font = `700 62px ${disp}`
    ctx.fillText('Muhammad Ilham', 128, 274)
    ctx.fillText('Rilambang', 128, 342)

    ctx.font = `800 228px ${disp}`
    g = ctx.createLinearGradient(120, 420, 760, 700)
    g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ff8aa3')
    ctx.fillStyle = g
    ctx.fillText(n(s.commits), 120, 626)
    ctx.fillStyle = '#ff8aa3'
    ctx.font = `600 50px ${disp}`
    ctx.fillText(`commits in ${s.year}`, 128, 700)

    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(128, 730); ctx.lineTo(W - 128, 730); ctx.stroke()

    if (s.milestone) {
      const m = s.milestone
      rr(ctx, 128, 750, W - 256, 118, 26)
      ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill()
      ctx.strokeStyle = 'rgba(255,138,163,0.5)'; ctx.lineWidth = 2; ctx.stroke()
      ctx.fillStyle = '#ff8aa3'; ctx.font = `800 64px ${disp}`
      ctx.fillText(`#${m.rank}`, 156, 830)
      ctx.fillStyle = '#fcf0f3'; ctx.font = `700 36px ${disp}`
      ctx.fillText('in Education', 266, 791)
      ctx.fillStyle = '#d6b9c1'; ctx.font = `500 23px ${disp}`
      ctx.fillText('Indonesia App Store · iPhone', 266, 823)
      ctx.font = `500 21px ${disp}`
      ctx.fillText(m.dateShort, 266, 851)
      if (icon) {
        const size = 88, r = 20
        const ix = 128 + (W - 256) - 28 - size, iy = 750 + (118 - size) / 2
        ctx.save()
        rr(ctx, 128, 750, W - 256, 118, 26); ctx.clip()
        ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 4
        rr(ctx, ix, iy, size, size, r)
        ctx.fillStyle = '#0c79ff'; ctx.fill()
        ctx.restore()
        ctx.save()
        rr(ctx, ix, iy, size, size, r); ctx.clip()
        ctx.drawImage(icon, ix, iy, size, size)
        ctx.restore()
        rr(ctx, ix, iy, size, size, r)
        ctx.strokeStyle = 'rgba(255,255,255,0.34)'; ctx.lineWidth = 1.5; ctx.stroke()
      }
    }

    const stat = (x, y, value, label) => {
      ctx.fillStyle = '#fcf0f3'; ctx.font = `800 84px ${disp}`
      ctx.fillText(value, x, y)
      ctx.fillStyle = '#d6b9c1'; ctx.font = `500 30px ${disp}`
      ctx.fillText(label, x, y + 44)
    }
    stat(128, 952, n(s.activeDays), 'active days')
    stat(590, 952, n(s.streak), 'day streak')
    stat(128, 1118, n(s.projects), s.projects === 1 ? 'project' : 'projects')
    stat(590, 1118, n(s.fourth.value), s.fourth.label)

    // month sparkline
    const bx = 128, bw = W - 256, gap = 16, barW = (bw - gap * 11) / 12, baseY = 1332, maxH = 90
    for (let i = 0; i < 12; i++) {
      const h = Math.max(4, (MONTHS[i] / maxMonth) * maxH)
      ctx.fillStyle = i === s.topMonthIndex ? '#ff8aa3' : 'rgba(255,255,255,0.32)'
      rr(ctx, bx + i * (barW + gap), baseY - h, barW, h, 5)
      ctx.fill()
    }

    ctx.fillStyle = '#ff8aa3'; ctx.font = `600 28px ${disp}`
    ctx.fillText('TOP PROJECT', 128, 1428)
    ctx.fillStyle = '#fcf0f3'
    fitSize(s.topProject, 700, 62, W - 256)
    ctx.fillText(s.topProject, 128, 1498)
    ctx.fillStyle = '#d6b9c1'; ctx.font = `500 32px ${disp}`
    ctx.fillText(`${n(s.topProjectCommits)} commits · ${s.topProjectShare}% of the year`, 128, 1552)

    ctx.fillStyle = '#ff8aa3'; ctx.font = `600 28px ${disp}`
    ctx.fillText('TOP LANGUAGE', 128, 1626)
    ctx.fillStyle = '#fcf0f3'
    fitSize(`${s.topLanguage} · ${n(s.topLanguageCommits)} commits`, 700, 54, W - 256)
    ctx.fillText(`${s.topLanguage} · ${n(s.topLanguageCommits)} commits`, 128, 1688)

    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(128, 1730); ctx.lineTo(W - 128, 1730); ctx.stroke()
    ctx.fillStyle = '#d6b9c1'; ctx.font = `500 26px ${disp}`
    ctx.textAlign = 'left'
    ctx.fillText(s.dateLabel, 128, 1782)
  }

  const statusEl = document.getElementById('wr-status')
  function flash(msg) { if (statusEl) statusEl.textContent = msg }

  async function copyLink() {
    const url = shareUrl()
    try { await navigator.clipboard.writeText(url); flash('Link copied.'); return } catch {}
    const ta = document.createElement('textarea')
    ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select()
    try { document.execCommand('copy'); flash('Link copied.') } catch { flash('Copy the page URL from the address bar.') }
    ta.remove()
  }

  async function downloadCard() {
    const canvas = document.getElementById('wr-canvas')
    if (!canvas) return
    await loadPijarIcon()
    if (stats) drawCard(canvas, stats, pijarIcon)
    const save = (blob) => {
      if (!blob) { flash('Could not make the card — try Share.'); return }
      const a = document.createElement('a')
      const u = URL.createObjectURL(blob)
      a.href = u; a.download = `ilham-${stats ? stats.year : ''}-wrapped.png`
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(u), 2000)
      flash('Share card downloaded.')
    }
    if (canvas.toBlob) canvas.toBlob(save, 'image/png')
    else flash('Could not make the card — try Share.')
  }

  async function shareCard() {
    const canvas = document.getElementById('wr-canvas')
    const url = shareUrl()
    const year = stats ? stats.year : 2026
    const text = `My ${year} in work, wrapped: ${n(stats.commits)} commits, ${stats.projects} ${stats.projects === 1 ? 'project' : 'projects'}, ${stats.activeDays} active days.`
    await loadPijarIcon()
    if (canvas && stats) drawCard(canvas, stats, pijarIcon)
    try {
      if (canvas && navigator.canShare) {
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'))
        if (blob) {
          const file = new File([blob], `ilham-${year}-wrapped.png`, { type: 'image/png' })
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: `${year} Wrapped`, text })
            flash('Shared.'); return
          }
        }
      }
      if (navigator.share) { await navigator.share({ title: `${year} Wrapped`, text, url }); flash('Shared.'); return }
      await copyLink()
    } catch (err) {
      if (err && err.name === 'AbortError') return
      await copyLink()
    }
  }

  const dlBtn = document.getElementById('wr-download')
  const shBtn = document.getElementById('wr-share')
  const cpBtn = document.getElementById('wr-copy')
  if (dlBtn) dlBtn.addEventListener('click', downloadCard)
  if (shBtn) shBtn.addEventListener('click', shareCard)
  if (cpBtn) cpBtn.addEventListener('click', copyLink)

  const canvas = document.getElementById('wr-canvas')
  if (canvas && stats) {
    const draw = () => { try { drawCard(canvas, stats, pijarIcon) } catch {} }
    draw()
    loadPijarIcon().then(() => draw())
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
