// All art is drawn at native pixel resolution. Cache the static pieces on small canvases.
'use strict'
const screenCanvas = document.getElementById('scene')
const ctx = screenCanvas.getContext('2d', { alpha: false })
let pen = ctx
const ink = '#201c42',
  dark = '#151a3d',
  cream = '#fff5bf',
  white = '#fffdf3'
const frost = ['#5669aa', '#879ede', '#b8d6fd', '#e5f6ff', '#fffcf4']
const wood = ['#361f38', '#613043', '#8f4541', '#bd6342', '#e79350']
const brass = ['#753344', '#c05a34', '#f69839', '#ffd85a', '#fff8b0']
const bulbs = ['#ff474b', '#ffdf58', '#71f4e2', '#ff7aab', '#ffe376', '#8eff91']
const tau = Math.PI * 2,
  round = Math.round,
  abs = Math.abs
function limit(x, a, b) {
  return Math.max(a, Math.min(x, b))
}
function random(s) {
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) | 0
    return (s >>> 0) / 4294967296
  }
}
let rng = random(88)
const roll = (a, b) => a + Math.floor(rng() * (b + 1 - a))
const choose = (arr) => arr[Math.floor(rng() * arr.length)]
function cache(w, h, render, seed = 5) {
  const old = pen,
    oldRand = rng
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  pen = c.getContext('2d')
  pen.imageSmoothingEnabled = false
  rng = random(seed)
  render()
  rng = oldRand
  pen = old
  return c
}
function rect(x, y, w, h, c) {
  pen.fillStyle = c
  pen.fillRect(round(x), round(y), round(w), round(h))
}
const dot = (x, y, c) => rect(x, y, 1, 1, c)
const image = (img, x, y) => pen.drawImage(img, round(x), round(y))
function move(x, y, fn) {
  pen.save()
  pen.translate(round(x), round(y))
  fn()
  pen.restore()
}
function line(x, y, u, v, col, width = 1) {
  const n = Math.ceil(Math.max(abs(u - x), abs(v - y))) || 1
  for (let i = 0; i <= n; i++) rect(x + ((u - x) * i) / n, y + ((v - y) * i) / n, width, width, col)
}
function oval(x, y, w, h, c) {
  for (let j = -h; j <= h; j++) {
    const r = round(w * Math.sqrt(1 - (j * j) / (h + 0.35) ** 2))
    rect(x - r, y + j, 2 * r + 1, 1, c)
  }
}
function poly(color, ...pts) {
  const ys = pts.filter((_, i) => i % 2)
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
    const hits = []
    for (let i = 0; i < pts.length; i += 2) {
      const j = (i + 2) % pts.length
      if (pts[i + 1] <= y !== pts[j + 1] <= y) {
        hits.push(round(pts[i] + ((y - pts[i + 1]) * (pts[j] - pts[i])) / (pts[j + 1] - pts[i + 1])))
      }
    }
    hits.sort((a, b) => a - b)
    for (let i = 0; i + 1 < hits.length; i += 2) rect(hits[i], y, hits[i + 1] - hits[i] + 1, 1, color)
  }
}
function glow(x, y, r, c, opacity = 0.45, stretch = 1) {
  pen.save()
  pen.translate(round(x), round(y))
  pen.scale(1, stretch)
  const g = pen.createRadialGradient(0, 0, 0, 0, 0, r)
  g.addColorStop(0, c)
  g.addColorStop(0.28, c + 'a0')
  g.addColorStop(0.66, c + '30')
  g.addColorStop(1, c + '00')
  pen.globalCompositeOperation = 'lighter'
  pen.globalAlpha *= opacity
  pen.fillStyle = g
  pen.fillRect(-r, -r, r * 2, r * 2)
  pen.restore()
}
function twinkle(x, y, r, c = cream) {
  rect(x - r, y, 1 + 2 * r, 1, c)
  rect(x, y - r, 1, 1 + 2 * r, c)
  if (r >= 3) rect(x - 1, y - 1, 3, 3, c)
}
function gradient(x, y, w, h, stops) {
  const g = pen.createLinearGradient(x, y, x, y + h)
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c))
  rect(x, y, w, h, g)
}
function lampDot(x, y, c = cream, size = 2) {
  rect(x - 1, y - 1, size + 2, size + 2, '#432136')
  rect(x, y, size, size, c)
  dot(x, y, white)
  glow(x + 1, y + 1, 9, c, 0.52)
}
function string(x, y, w, d, sep = 6, green = false) {
  for (let i = 0; i <= w; i++) {
    const v = round(y + Math.sin((i * Math.PI) / w) * d)
    if (green) {
      oval(x + i, v, 2, roll(2, 4), '#132d3d')
      rect(x + i, v - 2, 1, roll(1, 4), choose(['#176150', '#287356', '#339269']))
      if (i % 4 === 0) dot(x + i, v - 3, '#71c086')
    } else rect(x + i, v, 1, 1, ink)
    if (i % sep === 1) {
      rect(x + i, v, 1, 3, ink)
      lampDot(x + i - 1, v + 2, bulbs[Math.floor(i / sep) % bulbs.length])
    }
  }
}
function sprite(x, y, rows, key) {
  for (const [j, row] of rows.entries())
    for (let i = 0; i < row.length; i++) {
      if (key[row[i]]) dot(x + i, y + j, key[row[i]])
    }
}
const letters = {
  A: '01110/10001/10001/11111/10001/10001/10001',
  B: '11110/10001/10001/11110/10001/10001/11110',
  C: '01111/10000/10000/10000/10000/10000/01111',
  D: '11110/10001/10001/10001/10001/10001/11110',
  E: '11111/10000/10000/11110/10000/10000/11111',
  F: '11111/10000/10000/11110/10000/10000/10000',
  H: '10001/10001/10001/11111/10001/10001/10001',
  I: '11111/00100/00100/00100/00100/00100/11111',
  K: '10001/10010/10100/11000/10100/10010/10001',
  L: '10000/10000/10000/10000/10000/10000/11111',
  M: '10001/11011/10101/10101/10001/10001/10001',
  N: '10001/11001/11001/10101/10011/10011/10001',
  O: '01110/10001/10001/10001/10001/10001/01110',
  P: '11110/10001/10001/11110/10000/10000/10000',
  R: '11110/10001/10001/11110/10100/10010/10001',
  S: '01111/10000/10000/01110/00001/00001/11110',
  T: '11111/00100/00100/00100/00100/00100/00100',
  U: '10001/10001/10001/10001/10001/10001/01110',
  Y: '10001/10001/01010/00100/00100/00100/00100',
}
function label(x, y, text, c) {
  for (let i = 0; i < text.length; i++) {
    const letter = letters[text[i]]
    if (letter) sprite(x + i * 6 - text.length * 3, y, letter.split('/'), { 1: c })
  }
}
