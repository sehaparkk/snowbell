'use strict'
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
const sound = new Audio('audio/bonfire.mp3')
const song = new Audio('audio/snowbell.mp3')
sound.loop = song.loop = true
sound.volume = 0.46
song.volume = 0.34
let unlocked = false,
  music = false,
  muted = false,
  paused = false
function play() {
  const on = unlocked && !muted && !paused && !document.hidden
  for (const item of [sound, song]) {
    if (on && (item === sound || music)) item.play().catch(() => {})
    else item.pause()
  }
}
const houses = [false, true].map((right) => [cottage(right, false), cottage(right, true)])
let clock = 0,
  heat = 0,
  happy = 0,
  shake = 0,
  hat = 0,
  flight = 0,
  nextStar = 19
const lit = [1, 1]
let toastStart = -20
let W,
  H,
  topY,
  home,
  spread,
  fireX,
  radioX,
  manX,
  snow,
  air,
  back,
  green,
  front,
  treeArt,
  perchX,
  houseScale,
  moonX,
  moonY
let shots = [],
  falling = [],
  lastSpark = 0,
  lastSmoke = 0
const stars = Array.from({ length: 58 }, () => [roll(-430, 430), roll(-100, 87), rng() * tau])
function fit() {
  const aspect = innerWidth / innerHeight
  H = round(limit(475 / aspect, 288, 462))
  W = round((H * aspect) / 2) * 2
  screenCanvas.width = W
  screenCanvas.height = H
  ctx.imageSmoothingEnabled = false
  topY = -round((H - 288) * 0.57)
  home = limit(round(W * (W < 330 ? 0.36 : 0.33)), 84, 169)
  houseScale = limit(W / 392, 0.66, 1)
  spread = limit(round(W * 0.173), 57, 89)
  perchX = limit(round(W * 0.26), 71, 135)
  moonX = limit(round(W * 0.165), 38, 104)
  moonY = round(37 + topY * 0.39)
  fireX = W < 300 ? -17 : -42
  radioX = W < 300 ? 43 : 62
  manX = W < 300 ? 69 : 100
  snow = new Snow(W)
  air = new Weather(W, H, topY)
  for (let i = 0; i < 32; i++) {
    air.puff(
      i % 2 ? home + 34 * houseScale : -home - 42 * houseScale,
      179 - 132 * houseScale - i * 1.4,
      false,
    )
    const p = air.smoke[i]
    p.t = i / 7
    p.x += p.t * 3 + Math.sin(i * 0.24) * 4
  }
  // Each canvas holds a different depth plane of the village.
  back = cache(
    W,
    H,
    () =>
      move(W / 2, -topY, () => {
        const c = round(W / 2)
        rect(-c, topY, W, H, '#141e4b')
        for (let i = -768; i < c; i += 1536) image(skyArt, i, -100)
        if (c > 768) image(skyArt, -2304, -100)
        moon(moonX, moonY)
        image(townBack, -800, 42)
        image(road, -1000, 150)
        if (c > 1000) {
          image(road, 1000, 150)
          image(road, -3000, 150)
        }
        footpath(-home, 1, 15)
        footpath(home + round(houseScale * 16), -1, 13)
        for (let i = 0; i < W / 24; i++) {
          const x = roll(-c, c)
          pine(x, roll(151, 168), roll(45, 84))
        }
        for (const d of [-1, 1]) {
          pine(d * (home + 70), 179, roll(94, 128))
          pine(d * (home - 81), 173, roll(78, 104))
          pine(d * (home - 105), 178, roll(62, 79))
          pine(d * round(c * 0.98), 190, 105)
        }
        fence(-c, 173, W)
        for (let i = 0; i < W / 7; i++) mound(roll(-c, c), roll(176, 180), roll(5, 16))
        for (const d of [-1, 1]) {
          const gap = home - round(55 * houseScale)
          string(Math.min(d * 15, d * gap), 80, gap - 15, W < 320 ? 26 : 19, 7)
          string(d === 1 ? home + 63 : -c - 35, 85, Math.max(0, c - home - 28), 13, 6)
        }
      }),
    34,
  )
  treeArt = cache(142, 159, () => pine(71, 149, 126, true), 1224)
  green = cache(
    W,
    H,
    () =>
      move(W / 2, -topY, () => {
        for (const d of [-1, 1]) {
          const x = d * (home + round(houseScale * 63))
          pine(x, 189, 48)
          mound(x, 190, 18)
          streetlamp(d * spread, 191)
          mound(d * spread, 193, 9)
        }
        shadow(0, 182, 59, 8)
        gift(4, 187, 17, 15, '#d93048', '#ffbc4d')
        gift(-19, 190, 16, 13, '#31a382', '#ffdf6a')
        gift(-36, 186, 14, 17, '#b92c50', '#ffcd4f')
        gift(24, 190, 13, 12, '#ff9738', '#d22e40')
        gift(39, 186, 18, 16, '#9a3765', '#ffa776')
        pit(fireX, 228)
        if (W >= 300) {
          pine(-home - 78, 210, 75)
          mound(-home - 78, 210, 16)
          pine(home + 76, 208, 79)
          mound(home + 76, 208, 16)
        }
        for (let i = 0; i < 16; i++) mound(roll(-W / 2, W / 2), roll(247, 260), roll(6, 17))
      }),
    412,
  )
  front = cache(
    W,
    H,
    () =>
      move(W / 2, -topY, () => {
        const c = W / 2
        for (let x = -c; x < c; x++) {
          const edge = round(272 + 3 * Math.sin(0.067 * x) + 5 * Math.cos(0.021 * x))
          rect(x, edge, 1, 109, '#687fc2')
          rect(x, edge, 1, roll(4, 7), frost[2])
          rect(x, edge, 1, 2, frost[3])
          for (let j = 0; j < 3; j++)
            rect(x, edge + roll(8, 78), roll(1, 7), 1, choose(['#42588d', '#889fde', '#acc4ea']))
        }
        for (const d of [-1, 1]) {
          const x = d === -1 ? -c : 49
          fence(x, 267, c - 49)
          if (c > 155) {
            string(x, 256, c - 49, 9, 10, true)
            pine(d * (c - 39), 293, 66)
            pine(d * (c - 8), 280, 104)
            pine(d * (c - 79), 302, 54)
          } else pine(d * (c - 7), 284, 55)
          for (let i = 0; i < 33; i++) mound(d * roll(28, c + 9), roll(277, 339), roll(9, 26))
        }
      }),
    152,
  )
}
function comet(x, y) {
  shots.push({ x, y, life: 1 })
}
function frame(dt) {
  clock += dt
  heat = Math.max(0, heat - dt * 0.15)
  happy = Math.max(0, happy - dt)
  shake = Math.max(0, shake - dt)
  hat = Math.max(0, hat - dt)
  flight = Math.max(0, flight - dt)
  if (clock > nextStar) {
    comet(-W * 0.29, topY + 20)
    nextStar = clock + roll(25, 47)
  }
  air.drift(dt, clock)
  if (clock - lastSpark > 0.066 - heat * 0.042) {
    air.spark(fireX, 226)
    lastSpark = clock
  }
  if (clock - lastSmoke > 0.24) {
    for (let i = 0; i < 2; i++)
      if (lit[i])
        air.puff(i ? home + 34 * houseScale : -home - 42 * houseScale, 179 - 132 * houseScale, false)
    air.puff(fireX, 199, true)
    lastSmoke = clock
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  image(back, 0, 0)
  ctx.translate(W / 2, -topY)
  for (const [x, y, p] of stars) {
    const a = Math.sin(clock * 1.6 + p)
    if (a > 0.64) {
      ctx.globalAlpha = (a - 0.64) * 2.7
      twinkle(x, y, a > 0.9 ? 2 : 1)
    }
  }
  ctx.globalAlpha = 1
  skyVisitor(clock)
  for (const s of shots) {
    s.life -= dt
    const u = 1 - s.life
    const x = s.x + u * 92,
      y = s.y + u * 32
    for (let i = 0; i < 34; i++) {
      ctx.globalAlpha = (1 - i / 34) * s.life
      dot(x - i, y - i * 0.35, cream)
    }
    ctx.globalAlpha = 1
    twinkle(x, y, 2)
    glow(x, y, 6, '#ffc267')
  }
  shots = shots.filter((s) => s.life > 0)
  air.paint(false)
  air.billow()
  for (let i = 0; i < 2; i++) {
    const x = i ? home : -home
    ctx.save()
    ctx.translate(x, 179)
    ctx.scale(houseScale, houseScale)
    image(houses[i][lit[i]], -90, -150)
    if (lit[i]) windowLife(i ? -34 : 41, -31, clock, i)
    ctx.restore()
    if (lit[i]) {
      const a = 0.36 + 0.06 * Math.sin(clock * 5 + i) + 0.035 * Math.sin(clock * 9)
      glow(x, 183, 76, '#ff9340', a, 0.42)
      houseLight(x + (i ? 16 : 0) * houseScale, 183, a * 0.92)
      glow(x + (i ? 16 : 0), 184, 20, '#ff9b37', a, 0.6)
      glow(x - 36, 159, 27, '#ff8134', a * 0.5)
    }
  }
  const wiggle = round(Math.sin(clock * 32) * shake * 4)
  image(treeArt, -71 + wiggle, 35)
  for (let i = 0; i < 22; i++) {
    const p = Math.sin(clock * 3 + i * 8.7)
    if (p < 0.75) continue
    const a = i / 22,
      r = 7 + 40 * a,
      x = round(Math.sin(i * 7) * r) + wiggle,
      y = 77 + a * 94
    twinkle(x, y, 1)
    glow(x, y, 7, bulbs[i % 6], 0.6)
  }
  treeCatch(2, 127, clock)
  glow(0, 59, 20, '#ffce41', 0.36 + 0.13 * Math.sin(clock * 3))
  snow.draw(dt)
  image(green, -W / 2, topY)
  child(fireX - 40, 232, clock, toastStart)
  cat(fireX + 33, 229, clock, happy)
  fire(fireX, 226, clock, heat, air.wind)
  snowman(manX, 215, clock, hat)
  if (hat > 0)
    for (let i = 0; i < 4; i++) {
      const a = clock * 4 + i * 1.57
      twinkle(manX + Math.sin(a) * 14, 165 + Math.cos(a) * 3, 1, cream)
    }
  radio(radioX, 229, music && !muted, clock)
  for (const f of falling) {
    f.vy += 95 * dt
    f.x += dt * f.vx
    f.y += dt * f.vy
    rect(f.x, f.y, f.r, f.r, white)
  }
  falling = falling.filter((p) => p.y < p.end)
  image(front, -W / 2, topY)
  robin(perchX, 253, clock, flight)
  air.paint(true)
}
function dust(x, y, width) {
  for (let i = 0; i < 95; i++) {
    falling.push({
      x: x + roll(-width, width),
      y: y + roll(-14, 14),
      vx: roll(-23, 23),
      vy: roll(-23, 12),
      end: y + roll(33, 89),
      r: roll(1, 3),
    })
  }
}
function hit(x, y) {
  if (Math.hypot(x - moonX, y - moonY) < 16) return 'moon'
  if (abs(x - perchX + 9) < 21 && abs(y - 248) < 10) return 'bird'
  if (Math.hypot(x - radioX, y - 222) < 17) return 'radio'
  if (abs(x - fireX - 35) < 13 && abs(y - 221) < 14) return 'cat'
  if (Math.hypot(x - fireX, y - 211) < 27) return 'fire'
  if (abs(x - fireX + 40) < 13 && abs(y - 216) < 20) return 'camper'
  if (abs(x - manX) < 17 && abs(y - 195) < 24) return 'snowman'
  if (y < 190 && y > 44 && abs(x) < 12 + Math.max(0, y - 50) * 0.35) return 'pine'
  if (abs(abs(x) - home) < 73 * houseScale && y < 182 && y > 179 - 114 * houseScale) return 'cottage'
  if (y > 177 && y < 266) return 'ground'
  return 'sky'
}
function action(x, y) {
  switch (hit(x, y)) {
    case 'bird':
      flight = 5
      break
    case 'camper':
      toastStart = clock
      break
    case 'moon':
      muted = !muted
      play()
      comet(x - 45, y - 17)
      break
    case 'radio':
      music = !music
      muted = false
      play()
      break
    case 'fire':
      heat = 1
      for (let j = 0; j < 32; j++) air.spark(fireX, 218, true)
      break
    case 'cat':
      happy = 2.2
      break
    case 'pine':
      shake = 0.83
      dust(0, 109, 41)
      break
    case 'snowman':
      hat = 2
      dust(manX, 176, 10)
      break
    case 'cottage':
      lit[Number(x > 0)] ^= 1
      break
    case 'ground':
      snow.press(x, y, 0, 0, true)
      break
    default:
      comet(x, y)
  }
}
function coords(e) {
  return { x: (e.clientX * W) / innerWidth - W / 2, y: (e.clientY * H) / innerHeight + topY }
}
let drag = null
screenCanvas.onpointerdown = (e) => {
  if (drag || e.button !== 0) return
  screenCanvas.setPointerCapture(e.pointerId)
  const at = coords(e)
  if (!unlocked) {
    unlocked = true
    if (hit(at.x, at.y) !== 'moon') play()
  }
  drag = { ...at, distance: 0, id: e.pointerId }
}
screenCanvas.onpointermove = (e) => {
  const { x, y } = coords(e)
  if (!drag) {
    const what = hit(x, y)
    screenCanvas.style.cursor = what === 'sky' ? 'default' : what === 'ground' ? 'grab' : 'pointer'
    return
  }
  if (drag.id !== e.pointerId) return
  const dx = x - drag.x,
    dy = y - drag.y,
    d = Math.hypot(dx, dy)
  drag.distance += d
  if (drag.distance > 2) {
    screenCanvas.style.cursor = 'grabbing'
    const n = Math.max(1, Math.ceil(d / 3))
    for (let i = 1; i <= n; i++) {
      const px = drag.x + (i * dx) / n,
        py = drag.y + (i * dy) / n
      if (hit(px, py) === 'ground') snow.press(px, py, dx / n, dy / n)
      air.push(px, py, dx / n, dy / n)
    }
  }
  drag.x = x
  drag.y = y
}
screenCanvas.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return
  if (drag.distance <= 2) action(drag.x, drag.y)
  if (paused) frame(0)
  drag = null
  screenCanvas.style.cursor = 'default'
}
screenCanvas.onpointercancel = screenCanvas.onlostpointercapture = () => {
  drag = null
}

const fullscreenButton = document.getElementById('fullscreen')
const root = document.documentElement
const enterFullscreen = root.requestFullscreen || root.webkitRequestFullscreen
const leaveFullscreen = document.exitFullscreen || document.webkitExitFullscreen

function syncFullscreen() {
  const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement)
  const label = active ? 'Exit fullscreen' : 'Enter fullscreen'
  fullscreenButton.classList.toggle('expanded', active)
  fullscreenButton.setAttribute('aria-label', label)
  fullscreenButton.title = label + ' (F)'
}

async function toggleFullscreen() {
  if (fullscreenButton.hidden) return
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) await leaveFullscreen.call(document)
    else await enterFullscreen.call(root)
  } catch {
    // A browser can deny the request or cancel it during a transition.
    syncFullscreen()
  }
}

if (enterFullscreen && leaveFullscreen && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled)) {
  syncFullscreen()
  fullscreenButton.hidden = false
  fullscreenButton.addEventListener('click', (event) => {
    if (event.detail) fullscreenButton.blur()
    toggleFullscreen()
  })
  document.addEventListener('fullscreenchange', syncFullscreen)
  document.addEventListener('webkitfullscreenchange', syncFullscreen)
}

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return
  switch (e.key.toLowerCase()) {
    case 'm':
      unlocked = true
      music = !music
      muted = false
      break
    case 's':
      unlocked = true
      muted = !muted
      break
    case ' ':
      if (e.target === fullscreenButton) return
      paused = !paused
      break
    case 'f':
      e.preventDefault()
      toggleFullscreen()
      return
    case 'b':
      action(fireX, 216)
      break
    case 't':
      action(0, 100)
      break
    case '1':
    case '2':
      lit[Number(e.key) - 1] ^= 1
      break
    default:
      return
  }
  e.preventDefault()
  play()
  if (paused) frame(0)
})
document.addEventListener('visibilitychange', play)
let resizeId
window.addEventListener('resize', () => {
  clearTimeout(resizeId)
  resizeId = setTimeout(() => {
    fit()
    frame(0)
  }, 130)
})
fit()
let last = performance.now()
function update(now) {
  if (now - last >= 1000 / (reduced ? 18 : 45)) {
    const dt = Math.min(0.08, (now - last) / 1000)
    if (!paused) frame(dt * (reduced ? 0.45 : 1))
    last = now
  }
  requestAnimationFrame(update)
}
frame(0)
requestAnimationFrame(update)
