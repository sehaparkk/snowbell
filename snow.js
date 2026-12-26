'use strict'
// A shallow height field stores compressed snow and the ridges pushed up beside it.
class Snow {
  constructor(width) {
    this.width = width
    this.height = 170
    this.field = new Float32Array(width * this.height)
    this.sheet = cache(width, this.height, () => {})
    this.pixels = this.sheet.getContext('2d')
    this.map = this.pixels.createImageData(width, this.height)
    this.moving = false
    this.spray = []
    this.elapsed = 0
  }
  press(px, py, dx, dy, tap = false) {
    const w = this.width
    const x = round(px + w * 0.5),
      y = round(py - 175)
    const length = Math.hypot(dx, dy) || 1
    if (y < 0) return
    this.moving = true
    const radius = tap ? 10 : 7
    for (let j = -radius; j <= radius; j++) {
      for (let i = -radius; i <= radius; i++) {
        if (x + i < 1 || x + i >= w - 1 || y + j < 1 || y + j >= this.height - 1) continue
        const d = Math.hypot(i, j)
        if (d >= radius) continue
        const k = x + i + (y + j) * w
        const a = this.field[k]
        const displaced = Math.max(0, Math.min(a + 3.8, (1 - d / radius) * (tap ? 7 : 2.6)))
        if (!displaced) continue
        this.field[k] -= displaced
        const nx = tap ? i / d : (-dy / length) * Math.sign(j * dx - i * dy)
        const ny = tap ? j / d : (dx / length) * Math.sign(j * dx - i * dy)
        const sx = x + round((nx || 0) * (radius + roll(0, 3)) + dx * 0.36)
        const sy = y + round((ny || 0) * (radius + roll(0, 3)) + dy * 0.36)
        if (sx > 0 && sx < w - 1 && sy > 0 && sy < this.height - 1) {
          const b = sx + sy * w
          this.field[b] = Math.min(5.4, this.field[b] + displaced * 0.7)
        }
      }
    }
    for (let i = 0; i < (tap ? 23 : 5); i++) {
      const speed = roll(12, 52)
      this.spray.push({
        x: px + roll(-3, 3),
        y: py,
        vx: roll(-48, 48) + dx * 3,
        vy: -speed - dy * 2,
        land: py + roll(-2, 9),
        size: roll(1, 2),
      })
    }
    if (this.spray.length > 450) this.spray.splice(0, 100)
  }
  fall(dt) {
    this.elapsed += dt
    if (!this.moving || this.elapsed < 0.045) return
    const dt2 = this.elapsed
    this.elapsed = 0
    const w = this.width,
      field = this.field,
      data = this.map.data
    this.moving = false
    for (let k = w; k < field.length - w; k++) {
      const z = field[k],
        p = k * 4
      if (abs(z) < 0.035) {
        field[k] = data[p + 3] = 0
        continue
      }
      this.moving = true
      const slope = field[k + w] - field[k - w]
      const shade = limit(round(3 + slope * 0.9 + z * 0.6), 0, 6)
      data[p] = [65, 83, 111, 147, 191, 221, 249][shade]
      data[p + 1] = [86, 109, 133, 165, 206, 231, 251][shade]
      data[p + 2] = [150, 177, 202, 228, 248, 255, 255][shade]
      data[p + 3] = limit(abs(z) * 74 + abs(slope) * 37, 0, 232)
      const diffusion = (field[k + 1] + field[k - 1] + field[k + w] + field[k - w]) * 0.25 - z
      field[k] = (z + diffusion * dt2 * 0.7) * Math.exp(-dt2 * 0.048)
    }
    this.pixels.putImageData(this.map, 0, 0)
  }
  draw(dt) {
    this.fall(dt)
    image(this.sheet, -this.width * 0.5, 175)
    for (let j = this.spray.length - 1; j >= 0; j--) {
      const p = this.spray[j]
      p.vy += 138 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      rect(p.x, p.y, p.size, p.size, white)
      if (p.y >= p.land && p.vy > 0) this.spray.splice(j, 1)
    }
  }
}
class Weather {
  constructor(w, h, top) {
    this.w = w
    this.h = h
    this.top = top
    this.flakes = Array.from({ length: Math.floor((w * h) / 348) }, (_, i) => ({
      x: roll(-w * 0.5, w * 0.5),
      y: roll(top, top + h),
      size: i % 18 === 0 ? 3 : i % 4 === 0 ? 2 : 1,
      vy: roll(6, 23),
      phase: rng() * tau,
      vx: 0,
      lift: 0,
      opacity: 0.34 + rng() * 0.61,
    }))
    this.embers = []
    this.smoke = []
    // The same moving air affects sparks, chimney smoke and falling snow.
    this.wind = 0
  }
  push(x, y, dx, dy) {
    this.wind = limit(this.wind + dx * 0.25, -16, 16)
    for (const particles of [this.flakes, this.embers, this.smoke])
      for (const p of particles) {
        const d = Math.hypot(p.x - x, p.y - y)
        if (d < 65) {
          const force = (1 - d / 65) * 2
          p.vx = limit(p.vx + force * dx, -173, 173)
          p.lift = limit(p.lift + force * dy, -126, 126)
        }
      }
  }
  puff(x, y, hot) {
    this.smoke.push({ x, y, vx: roll(-4, 4), lift: 0, vy: roll(6, 11), t: 0, phase: rng() * 6, hot })
  }
  spark(x, y, strong = false) {
    this.embers.push({
      x: x + roll(-8, 8),
      y: y - roll(8, 23),
      vx: roll(-13, 13) * (strong ? 2 : 1),
      vy: roll(17, 42) * (strong ? 1.6 : 1),
      lift: 0,
      life: rng() * 1.5 + 0.5,
      phase: rng() * tau,
    })
  }
  drift(dt, t) {
    this.wind *= Math.exp(-dt * 2)
    for (const f of this.flakes) {
      f.x += dt * (Math.sin(t * 0.62 + f.phase) * 6 + 2 + f.vx + this.wind)
      f.y += dt * (f.vy + f.size * 3 + f.lift)
      f.vx *= Math.exp(-dt * 1.45)
      f.lift *= Math.exp(-dt * 1.65)
      if (f.y > this.h + this.top) f.y = this.top
      if (f.y < this.top - 4) f.y = this.top
      if (f.x > this.w * 0.5) f.x = -this.w * 0.5
      if (f.x < -this.w * 0.5) f.x = this.w * 0.5
    }
    for (const cloud of [this.smoke, this.embers]) {
      for (let i = cloud.length - 1; i >= 0; i--) {
        const p = cloud[i]
        p.vx *= Math.exp(-dt * 0.8)
        p.lift *= Math.exp(-dt)
        p.x += dt * (p.vx + this.wind + Math.sin(t * 1.7 + p.phase) * 4 + 3)
        p.y += dt * (-p.vy + p.lift)
        if (cloud === this.smoke) {
          p.t += dt
          if (p.t > 5) cloud.splice(i, 1)
        } else {
          p.life -= dt
          if (p.life < 0) cloud.splice(i, 1)
        }
      }
    }
  }
  billow() {
    for (const p of this.smoke) {
      const r = round(2 + p.t * 1.85)
      pen.globalAlpha = Math.max(0, (1 - p.t / 5) * (p.hot ? 0.074 : 0.18))
      oval(p.x, p.y, r, r, p.hot ? '#e7b6ac' : '#ddd9f8')
      oval(p.x - 2, p.y + 2, r - 1, r - 1, p.hot ? '#cfabaf' : '#d6c3e1')
    }
    pen.globalAlpha = 1
  }
  paint(front) {
    for (const f of this.flakes) {
      if (f.size > 1 !== front) continue
      pen.globalAlpha = f.opacity
      if (f.size === 3) twinkle(f.x, f.y, 1, '#ffffff')
      else rect(f.x, f.y, f.size, f.size, '#effaff')
    }
    pen.globalAlpha = 1
    if (front)
      for (const p of this.embers) {
        rect(p.x, p.y, 1, p.life > 0.8 ? 2 : 1, p.life > 0.66 ? '#ffff79' : '#ff8137')
        glow(p.x, p.y, 4, '#ff7924', 0.51)
      }
  }
}
