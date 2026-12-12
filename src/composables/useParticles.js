export function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function drawHeart(ctx, x, y, size) {
  ctx.beginPath()
  ctx.moveTo(x, y + size * 0.35)
  ctx.bezierCurveTo(x - size, y - size * 0.35, x - size * 0.55, y - size, x, y - size * 0.4)
  ctx.bezierCurveTo(x + size * 0.55, y - size, x + size, y - size * 0.35, x, y + size * 0.35)
  ctx.fill()
}

/**
 * 轻量 Canvas 粒子引擎：雪花 + 入场爆发 + 打卡心形。
 * 使用对象数组与单条 RAF 循环，页面隐藏时自动暂停。
 */
export function createParticleEngine(snowCanvas, fxCanvas) {
  const snowCtx = snowCanvas.getContext('2d')
  const fxCtx = fxCanvas.getContext('2d')
  const reduce = prefersReducedMotion()

  let width = 0
  let height = 0
  let dpr = 1
  let snow = []
  let fx = []
  let raf = null
  let lastTime = 0
  let running = false

  const isMobile = () => window.innerWidth < 768

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = window.innerWidth
    height = window.innerHeight
    for (const canvas of [snowCanvas, fxCanvas]) {
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    initSnow()
    if (reduce) drawStaticSnow()
  }

  function initSnow() {
    const count = isMobile() ? 45 : 90
    snow = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vy: Math.random() * 0.8 + 0.25,
      sway: Math.random() * 0.5 + 0.1,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.25
    }))
  }

  function spawn(count, x, y, type) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const speed = type === 'spark'
        ? Math.random() * 4 + 1.5
        : Math.random() * 2 + 0.6
      fx.push({
        type,
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (type === 'heart' ? 1.2 : 0),
        life: 1,
        decay: type === 'spark' ? 0.012 : 0.018,
        size: type === 'heart' ? Math.random() * 4 + 4 : Math.random() * 2.5 + 1,
        color: type === 'heart'
          ? ['#ff6b81', '#ff8fa3', '#f5c451'][i % 3]
          : ['#f5c451', '#ef5350', '#ffffff'][i % 3]
      })
    }
  }

  function entrance() {
    if (reduce) return
    spawn(isMobile() ? 50 : 110, width / 2, height * 0.45, 'spark')
  }

  function hearts(x = width / 2, y = height * 0.5) {
    if (reduce) return
    spawn(isMobile() ? 12 : 22, x, y, 'heart')
  }

  function drawStaticSnow() {
    snowCtx.clearRect(0, 0, width, height)
    for (const s of snow) {
      snowCtx.globalAlpha = s.alpha
      snowCtx.fillStyle = '#ffffff'
      snowCtx.beginPath()
      snowCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      snowCtx.fill()
    }
    snowCtx.globalAlpha = 1
  }

  function tick(now) {
    if (!running) return
    const dt = Math.min((now - lastTime) / 16.67 || 1, 3)
    lastTime = now

    snowCtx.clearRect(0, 0, width, height)
    for (const s of snow) {
      s.y += s.vy * dt
      s.x += Math.sin(s.phase + s.y * 0.01) * s.sway * dt
      if (s.y > height + 4) {
        s.y = -4
        s.x = Math.random() * width
      }
      snowCtx.globalAlpha = s.alpha
      snowCtx.fillStyle = '#ffffff'
      snowCtx.beginPath()
      snowCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      snowCtx.fill()
    }
    snowCtx.globalAlpha = 1

    fxCtx.clearRect(0, 0, width, height)
    for (let i = fx.length - 1; i >= 0; i -= 1) {
      const p = fx[i]
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vx *= 0.99
      p.vy = p.type === 'heart'
        ? p.vy * 0.99 - 0.02 * dt
        : p.vy * 0.99 + 0.04 * dt
      p.life -= p.decay * dt
      if (p.life <= 0) {
        fx.splice(i, 1)
        continue
      }
      fxCtx.globalAlpha = Math.max(0, p.life)
      fxCtx.fillStyle = p.color
      if (p.type === 'heart') {
        drawHeart(fxCtx, p.x, p.y, p.size)
      } else {
        fxCtx.beginPath()
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        fxCtx.fill()
      }
    }
    fxCtx.globalAlpha = 1
    raf = requestAnimationFrame(tick)
  }

  function start() {
    if (reduce || running) return
    running = true
    lastTime = performance.now()
    resize()
    raf = requestAnimationFrame(tick)
  }

  function stop() {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = null
  }

  function onVisibility() {
    if (document.hidden) stop()
    else start()
  }

  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVisibility)

  function destroy() {
    stop()
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', onVisibility)
  }

  return { start, resize, entrance, hearts, destroy }
}
