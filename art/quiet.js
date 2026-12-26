'use strict'
// Each vignette has a different length so the square doesn't loop as one clip.
function robin(x, y, t, flight) {
  const cycle = t % 18
  const step = limit((cycle - 5) * 3, 0, 3)
  const hop = round(Math.sin((step % 1) * Math.PI) * 4)
  let dx = round(step * 6),
    dy = -hop
  if (cycle > 14) dx = round((18 - cycle) * 4.5)
  const flying = flight > 0 || cycle > 14
  if (flight > 0) {
    const f = 1 - flight / 5
    dx += round(66 * Math.sin(f * tau))
    dy -= round(Math.sin(f * Math.PI) * (50 + Math.sin(f * 14) * 9))
  } else if (cycle > 14) {
    dy -= round(Math.sin(((cycle - 14) * Math.PI) / 4) * 15)
  }
  const flipped = flight > 0 ? flight < 3.75 && flight > 1.25 : cycle > 10
  const peck = !flying && cycle % 4 < 0.28
  move(x - dx, y + dy, () => {
    if (flipped) pen.scale(-1, 1)
    if (!flying) {
      rect(-2, -3, 1, 3, ink)
      rect(2, -3, 1, 3, ink)
    }
    sprite(
      -7,
      -11 + (peck ? 2 : 0),
      [
        '...ookkoo.......',
        '..okkkkkko......',
        '.okwwkkbbbo.....',
        'ggkwokbbbbo.....',
        '.orrrrcbbboo.ooo',
        '.orrraaccckookk.',
        '.orrawwcccckkk..',
        '..oawwwwwwboo...',
        '...ooooooo......',
      ],
      {
        o: ink,
        k: '#42304b',
        w: cream,
        g: '#f99039',
        b: '#954546',
        r: '#f14e32',
        a: '#fa8d39',
        c: '#ce7551',
      },
    )
    if (flying) {
      const wing = [-6, -3, 0, 4, 0, -3][Math.floor(t * 24) % 6]
      line(1, -7, 6, -7 + wing, ink, 3)
      line(1, -7, 5, -7 + wing, '#9d5360', 2)
    }
  })
}
function breath(x, y, t) {
  const u = t % 5.3
  if (u > 1.45) return
  pen.save()
  pen.globalAlpha = Math.sin((u / 1.45) * Math.PI) * 0.47
  oval(x + u * 5, y - u * 7, round(1 + 2 * u), round(1 + u), white)
  oval(x + u * 6, y - u * 9, round(1 + u), 1, white)
  pen.restore()
}
function footpath(x, dir, stop) {
  for (let i = 0; i < stop; i++) {
    const a = x + dir * (i * 5 + round(Math.sin(i * 0.48) * 7)) + (i % 2) * 3
    const b = 188 + i * 3 - (i % 2) * 2
    oval(a, b, 2, 1, '#7683bb86')
    rect(a - 1, b + 1, 3, 1, '#e0eeff9c')
    dot(a + dir * 2, b - 2, '#8393c4')
  }
}
// A warm curtain shadow crosses a single window, with mullions left in front.
function windowLife(x, y, t, right) {
  const p = (t + (right ? 21 : 0)) % (right ? 53 : 36)
  if (p > 12) return
  const dx = round(limit(p < 3 ? p * 4 : p < 8 ? 12 : 12 + (p - 8) * 5, 0, 32))
  pen.save()
  pen.beginPath()
  pen.rect(x - 13, y, 26, 18)
  pen.clip()
  pen.globalAlpha = 0.41
  const cx = x + (right ? 1 : -1) * (dx - 16)
  const cy = y + 6 + round(Math.sin(t * 4.5))
  oval(cx, cy, 3, 4, '#803343')
  oval(cx, y + 17, 6, 8, '#622840')
  if (!right) {
    for (let i = 0; i < 3; i++) oval(cx - 3 + i * 3, cy - 4, 2, 2, '#87353a')
  }
  pen.restore()
}
function houseLight(x, y, strength) {
  pen.save()
  pen.globalAlpha = strength
  poly('#ffb46268', x - 10, y, x + 10, y, x + 21, y + 20, x - 20, y + 20)
  poly('#ffebb869', x - 8, y, x - 2, y, x - 4, y + 16, x - 15, y + 16)
  poly('#ffebb869', x + 1, y, x + 8, y, x + 16, y + 16, x + 2, y + 16)
  pen.restore()
}
function treeCatch(x, y, t) {
  const step = Math.floor(t * 8) % 44
  if (step > 12) return
  for (let i = 0; i < 7; i++) {
    const a = x + i * 5 - 15,
      b = y + round(2.8 * Math.sin(i * 0.8))
    pen.globalAlpha = limit(1 - abs(i - step + 2) / 3, 0, 1) * 0.67
    glow(a, b, 6, '#ff9b56', 0.6)
    dot(a, b, cream)
  }
  pen.globalAlpha = 1
}
function skyVisitor(t) {
  // A tiny sleigh follows a shallow arc across the distant sky once every few minutes.
  const s = (t + 79) % 133
  if (s > 16) return
  const x = round((s / 16 - 0.5) * (W + 90))
  const y = round(topY + 21 + Math.sin(0.8 + s * 0.29) * 8 + (H - 288) * 0.16)
  move(x, y, () => {
    const color = '#252248'
    sprite(
      -11,
      -6,
      [
        '..ww............',
        '..rrw...........',
        '...rrr...k......',
        'kk.kkk..k.......',
        '.kkkkkkk........',
        '..kkkkkk........',
        '...k..k..k......',
        '..kkkkkkk.......',
      ],
      { w: '#f9c87a', r: '#b73d53', k: color },
    )
    line(-3, -2, 13, -4, color)
    for (const a of [2, 12]) {
      const h = round(Math.sin(t * 6 + a) * 1.3)
      rect(a, -5 + h, 6, 2, color)
      rect(a + 4, -7 + h, 2, 3, color)
      rect(a + 5, -7 + h, 3, 1, color)
      rect(a + 4, -9 + h, 1, 2, color)
      line(a + 1, -4 + h, a - 1, -2 + h, color)
      line(a + 4, -4 + h, a + 6, -2 + h, color)
      if (a === 12) {
        dot(a + 8, -7 + h, '#ff4838')
        glow(a + 8, -7 + h, 3, '#ff3635')
      }
    }
  })
}
