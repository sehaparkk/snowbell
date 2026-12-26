'use strict'
function wreath(x, y, r) {
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * tau,
      b = x + Math.cos(a) * r,
      d = y + Math.sin(a) * r
    oval(b, d, 2, 2, '#112c36')
    rect(b - 1, d - 1, 2, 2, i % 2 ? '#24815b' : '#3fa960')
  }
  for (let i = 0; i < 6; i++)
    rect(x + Math.cos((i * tau) / 6) * r - 1, y + Math.sin((i * tau) / 6) * r, 2, 2, '#ff3840')
  for (const j of [-1, 1]) {
    oval(x + 3 * j, y - r, 2, 2, '#d02b37')
    line(x, y - r, x + 2 * j, y - r + 4, '#fe483b')
  }
  rect(x - 1, y - r - 1, 3, 3, '#ffb849')
}
function timber(x, y, w, h, base = wood) {
  rect(x, y, w, h, ink)
  rect(x + 1, y + 1, w - 2, h - 2, base[1])
  rect(x + 1, y + 1, w - 2, 1, base[3])
  rect(x + 1, y + 1, 1, h - 2, base[2])
  for (let j = 0; j < (w + h) / 5; j++) {
    const u = roll(1, w - 2),
      v = roll(1, h - 2)
    rect(x + u, y + v, Math.min(w - u - 1, roll(1, 4)), 1, base[2])
  }
}
function windowPane(x, y, w, h, lit, shutters = false) {
  if (shutters) {
    for (const d of [-1, 1]) {
      const i = x + (w / 2 + 5) * d - 3
      timber(i, y, 7, h)
      for (let j = 3; j < h - 2; j += 3) rect(i + 1, y + j, 5, 2, '#29616a')
    }
  }
  timber(x - w / 2 - 3, y - 3, w + 6, h + 6)
  gradient(
    x - w / 2,
    y,
    w,
    h,
    lit ? ['#eb6a30', '#ffaf37', '#fff899', '#ff981e'] : ['#221d42', '#333160', '#544165'],
  )
  if (lit) {
    for (let i = 0; i < w; i += 3) rect(x - w / 2 + i, y, 1, h, '#fff3b54a')
    for (const d of [-1, 1]) {
      for (let j = 0; j < h; j++) {
        const v = round(2 + 4 * Math.abs(j / h - 0.68))
        rect(x + (d < 0 ? -w * 0.5 : w * 0.5 - v), y + j, v, 1, '#dc452785')
      }
    }
    // Plants, candles and crockery on the sill.
    rect(x - w / 2 + 2, y + h - 4, 3, 4, '#ac4c32')
    rect(x + w / 2 - 7, y + h - 5, 2, 5, '#fff7b7')
    dot(x + w / 2 - 6, y + h - 6, white)
  }
  rect(x - 1, y, 2, h, wood[0])
  rect(x - w / 2, y + round(h * 0.43), w, 2, wood[1])
  if (w > 23) for (const i of [-1, 1]) rect(x - 1 + (i * w) / 4, y, 2, h, wood[1])
  timber(x - w / 2 - 5, y + h + 1, w + 10, 5)
  rect(x - w / 2 - 4, y + h, w + 8, 2, frost[3])
  if (lit) {
    glow(x, y + h / 2, w + 12, '#ff6921', 0.38)
    glow(x, y + h / 2, w * 0.84, '#ffb026', 0.23)
  }
}
function roof(x, y, width, h, teal) {
  const base = teal ? ['#192042', '#203052', '#294870', '#356991', '#5881aa'] : wood
  const half = width / 2
  poly(ink, x - half, y, x - half + 29, y - h, x + half - 29, y - h, x + half, y)
  for (let i = 0; i < h; i++) {
    const v = round((29 * (h - i)) / h)
    rect(x - half + v, y - h + i, width - v * 2, 1, i % 6 === 0 ? base[1] : base[2])
    if (i % 6 === 1) rect(x - half + v, y - h + i, width - v * 2, 1, base[3])
    if (i % 6 === 3)
      for (let j = -half + v + 5; j < half - v; j += 9) rect(x + j, y - h + i, 1, 3, base[1])
  }
  for (let i = -half; i <= half; i++) {
    const depth = Math.min(
      h - 2,
      round(9 + 8 * Math.sin(i * 0.07) + 6 * Math.cos(i * 0.26) + 2 * Math.sin(i * 0.61)) + 8,
    )
    const top = Math.max(0, round(((abs(i) - half + 30) * h) / 30))
    const b = Math.max(top + 2, depth)
    rect(x + i, y - h + top - 4, 1, b - top + 4, frost[0])
    rect(x + i, y - h + top - 5, 1, b - top + 3, frost[1])
    rect(x + i, y - h + top - 5, 1, b - top + 1, frost[2])
    rect(x + i, y - h + top - 5, 1, roll(2, 4), frost[3])
    if (i % 13 === 0) rect(x + i, y - h + b - 4, 1, 5, frost[2])
  }
  timber(x - half - 1, y - 1, width + 2, 7)
  for (let i = -half; i < half; i++) {
    const d = round(2 * Math.cos(i * 0.3) + 2 * Math.sin(i * 0.14) + 3)
    rect(x + i, y - 4, 1, Math.max(1, d + roll(-1, 1)), frost[1])
    rect(x + i, y - 6, 1, Math.max(2, d + 2), frost[2])
    rect(x + i, y - 6, 1, 2, frost[3])
    if (rng() < 0.09) rect(x + i, y + 1, 1, roll(3, 7), frost[2])
  }
}
function gable(x, y, w, h, lit, right) {
  const face = right
    ? ['#452d3f', '#915446', '#ba6c4a', '#dc9562']
    : ['#462337', '#863043', '#ae4141', '#d26047']
  for (let j = 0; j < h; j++) {
    const a = round(((w * j) / h) * 0.5)
    rect(x - a, y - h + j, 2 * a + 1, 1, face[j % 5 === 0 ? 1 : j % 5 === 1 ? 3 : 2])
  }
  timber(x - 3, y - h + 6, 7, h - 5)
  for (const dir of [-1, 1]) {
    line(x, y - h - 2, x + w * 0.5 * dir, y, ink, 6)
    line(x - 1, y - h - 3, x + w * 0.5 * dir - 1, y - 1, wood[1], 6)
    line(x - 1, y - h - 3, x + w * 0.5 * dir - 1, y - 1, wood[3], 2)
    for (let j = 0; j <= w * 0.5 + 3; j++) {
      const a = x + j * dir,
        b = y - h + round((j * h) / (w * 0.5))
      rect(a, b - 6, 1, roll(6, 8), frost[0])
      rect(a, b - 8, 1, roll(7, 9), frost[2])
      rect(a, b - 8, 1, roll(3, 5), frost[3])
      if (j % 6 === 4) lampDot(a, b + 5, choose(bulbs))
    }
  }
  oval(x, y - h - 6, 5, 3, frost[3])
  windowPane(x, y - 29, 16, 17, lit)
  rect(x - 12, y - 9, 25, 3, wood[0])
  rect(x - 13, y - 11, 27, 3, frost[3])
}
function door(x, y, lit, right) {
  timber(x - 14, y - 43, 28, 45)
  rect(x - 11, y - 41, 22, 40, right ? '#134354' : '#772137')
  for (let i = -10; i <= 7; i += 5) rect(x + i, y - 40, 4, 37, right ? '#26707a' : '#ab393b')
  rect(x - 8, y - 37, 16, 16, wood[0])
  rect(x - 7, y - 36, 14, 14, lit ? '#ffc044' : '#372040')
  rect(x - 1, y - 36, 2, 14, wood[1])
  rect(x - 7, y - 30, 14, 2, wood[1])
  wreath(x, y - 26, 6)
  rect(x + 7, y - 14, 3, 3, brass[3])
  timber(x - 16, y - 3, 32, 5)
  timber(x - 18, y + 2, 36, 5)
  rect(x - 18, y + 2, 36, 1, frost[3])
}
function sign(x, y, text) {
  const w = text.length * 6 + 11
  timber(x - w / 2 - 1, y - 2, w + 2, 17)
  rect(x - w / 2 + 1, y, w - 2, 13, '#51273a')
  rect(x - w / 2 + 2, y, w - 4, 1, '#efa453')
  rect(x - w / 2 + 2, y + 12, w - 4, 1, '#aa5036')
  label(x + 1, y + 3, text, '#ffdf89')
}
function cottage(right, lit) {
  return cache(
    180,
    166,
    () => {
      const x = 90,
        y = 150,
        chimney = right ? 124 : 48
      // Chimney with brickwork and snow cap.
      rect(chimney - 8, 24, 17, 58, ink)
      for (let j = 0; j < 11; j++)
        for (let i = 0; i < 2; i++) rect(chimney - 7 + 8 * i, 25 + j * 5, 7, 4, choose(wood.slice(1, 4)))
      timber(chimney - 11, 21, 23, 8)
      mound(chimney, 22, 13)
      shadow(x, y + 2, 76, 8)
      const siding = right
        ? ['#20203e', '#3d3045', '#685064', '#805760']
        : ['#391b3d', '#753240', '#98413f', '#b85640']
      rect(x - 66, y - 60, 132, 63, ink)
      for (let i = 0; i < 12; i++) {
        rect(x - 64, y - 60 + i * 5, 128, 4, siding[2])
        rect(x - 64, y - 60 + i * 5, 128, 1, siding[3])
        for (let j = 0; j < 6; j++) rect(x + roll(-60, 53), y - 60 + i * 5 + 1, roll(1, 8), 1, siding[1])
      }
      for (let i = -64; i < 63; i += 9)
        rect(x + i, y - 5, 8, 6, choose(['#50415a', '#846176', '#76546a']))
      for (const i of [-64, -19, 19, 64]) timber(x + i - 3, y - 62, 7, 62)
      roof(x, 89, 152, right ? 42 : 37, right)
      const mid = right ? x + 23 : x
      gable(mid, 86, right ? 84 : 70, right ? 51 : 49, lit, right)
      for (let j = 0; j < 3; j++) string(x - 75 + 50 * j, 94, 50, 4, 6, true)
      if (right) {
        sign(x - 31, 99, 'INN')
        windowPane(x - 34, y - 32, 35, 21, lit)
        windowPane(x + 48, y - 33, 16, 21, lit)
        door(x + 16, y, lit, true)
        wreath(x + 57, 78, 7)
      } else {
        sign(x, 90, 'BAKERY')
        door(x, y, lit, false)
        for (const i of [-41, 41]) {
          windowPane(x + i, y - 32, 29, 21, lit)
          for (let j = -3; j <= 3; j++) {
            const a = x + i + j * 6 - 3
            rect(a, 107, 6, 8, abs(j) % 2 ? '#e23939' : '#ffe5b0')
            oval(a + 2, 115, 3, 2, abs(j) % 2 ? '#a72234' : '#e4ae8c')
          }
          rect(x + i - 21, 106, 42, 2, frost[3])
        }
      }
      for (const dx of [-65, 65, -42, 42]) mound(x + dx, y + 2, 12)
      for (let i = 0; i < 13; i++) {
        const j = roll(0, 1) ? -1 : 1
        oval(x + j * roll(24, 64), y + 1, roll(3, 7), 2, frost[2])
      }
    },
    right ? 58 : 991,
  )
}
function streetlamp(x, y) {
  shadow(x, y, 8, 3)
  rect(x - 3, y - 36, 6, 36, dark)
  rect(x - 1, y - 35, 2, 32, '#805064')
  for (const a of [0, 3, 29]) {
    rect(x - 4, y - 4 - a, 9, 4, ink)
    rect(x - 3, y - 4 - a, 7, 1, wood[3])
  }
  rect(x - 7, y - 49, 15, 16, dark)
  rect(x - 5, y - 48, 11, 12, '#ffae39')
  rect(x - 3, y - 47, 7, 10, cream)
  rect(x - 1, y - 48, 2, 12, '#b06538')
  poly(dark, x - 10, y - 49, x, y - 58, x + 10, y - 49)
  rect(x - 10, y - 50, 21, 2, dark)
  oval(x, y - 55, 6, 2, frost[3])
  rect(x - 1, y - 60, 3, 4, ink)
  glow(x, y - 42, 29, '#ff9334', 0.59)
  glow(x, y - 42, 12, '#ffb729', 0.63)
  glow(x, y, 24, '#ffae52', 0.32, 0.26)
  wreath(x, y - 27, 4)
}
