'use strict'
function snowman(x, y, t, hat) {
  shadow(x, y, 17)
  for (const [h, w] of [
    [11, 12],
    [26, 9],
  ]) {
    oval(x, y - h, w, w, '#5366a6')
    oval(x, y - h - 1, w - 1, w - 1, '#adc7ef')
    oval(x - 2, y - h - 2, w - 3, w - 2, '#fff5de')
  }
  for (const j of [5, 10, 15]) rect(x - 3, y - j, 2, 2, ink)
  for (const dir of [-1, 1]) {
    line(x + 9 * dir, y - 15, x + 19 * dir, y - 21, wood[0], 2)
    line(x + 16 * dir, y - 20, x + 16 * dir, y - 24, wood[0])
  }
  rect(x - 9, y - 21, 17, 5, '#90243c')
  rect(x - 8, y - 21, 15, 3, '#ee3545')
  rect(x + 2, y - 18, 4, 10, '#c72c43')
  rect(x + 2, y - 11, 4, 2, '#ffc05a')
  rect(x - 8, y - 28, 2, 2, ink)
  rect(x, y - 28, 2, 2, ink)
  line(x - 6, y - 25, x - 13, y - 24, '#e66a22', 2)
  const lift = hat > 0 ? round(12 * Math.abs(Math.sin(hat * 3.14)) * hat * 0.48) : 0
  y -= lift
  rect(x - 6, y - 43, 14, 12, ink)
  rect(x - 5, y - 42, 3, 9, '#483454')
  rect(x - 6, y - 36, 14, 3, '#df3044')
  rect(x - 11, y - 33, 24, 3, ink)
  oval(x, y - 43, 7, 1, frost[3])
  rect(x + 5, y - 37, 4, 3, '#29815d')
  rect(x + 4, y - 36, 2, 2, '#ffb12d')
}
function log(x, y, w) {
  rect(x, y - 5, w, 11, wood[0])
  rect(x, y - 4, w, 8, wood[1])
  rect(x, y - 3, w, 3, wood[2])
  rect(x, y - 3, w, 1, wood[4])
  for (let i = 2; i < w - 7; i += 8) rect(x + i, y + 1, 4, 1, wood[0])
  oval(x + w, y, 4, 5, wood[0])
  oval(x + w, y, 3, 4, wood[4])
  oval(x + w, y, 1, 2, wood[2])
}
function pit(x, y) {
  shadow(x, y, 29, 7)
  oval(x, y - 2, 23, 7, '#492838')
  for (let j = 0; j < 16; j++) {
    const i = x + Math.cos((j * tau) / 16) * 22,
      k = y + Math.sin((j * tau) / 16) * 6 - 1
    oval(i, k, 5, 3, ink)
    oval(i, k - 1, 4, 2, j % 2 ? '#60506b' : '#775569')
    rect(i - 3, k - 3, 6, 1, '#f48a53')
  }
  oval(x, y - 3, 17, 4, '#e14323')
  for (let i = 0; i < 2; i++) {
    const d = i ? 1 : -1
    line(x - 14 * d, y - 9, x + 9 * d, y + 1, wood[0], 6)
    line(x - 14 * d, y - 8, x + 10 * d, y + 1, wood[2], 4)
    line(x - 14 * d, y - 9, x + 9 * d, y + 1, '#fa692c', 2)
    oval(x + d * 11, y + 3, 3, 3, '#4a2034')
    oval(x + d * 11, y + 3, 2, 2, '#df844c')
    dot(x + d * 11, y + 3, wood[1])
  }
}
// Separate flickering tongues with a shared white-hot core.
function fire(x, y, t, heat, wind) {
  const f = 1 + heat * 0.39
  const pulse = 1 + 0.08 * Math.sin(t * 11) + 0.08 * Math.sin(t * 15.3)
  glow(x, y - 4, 66 * f, '#ff7015', 0.32 * pulse, 0.56)
  glow(x, y - 19, 43 * f, '#ff4508', 0.39 * pulse, 1.17)
  for (let j = 0; j < 5; j++) {
    const a = [-10, 10, -5, 6, 0][j]
    const h = round(
      ([16, 14, 24, 20, 31][j] + 4 * Math.sin(t * 8 + j * 14) + 2 * Math.sin(t * 17 + j * 5)) * f,
    )
    for (let i = 0; i < h; i++) {
      const u = i / h
      const side = Math.sin(t * 9 - j - u * 7) * u * 3 + Math.sin(t * 4 + u * 6) * u * 4
      const pos = x + a * (1 - 0.41 * u) + side + wind * u * u
      const width = round((1 - u) * (6 + Math.sin(j + u * 13 - t * 10) * 2))
      rect(pos - width - 1, y - 2 - i, width * 2 + 3, 1, u < 0.6 ? '#ff6814' : '#ff4c16')
      if (u < 0.96) rect(pos - width, y - 2 - i, width * 2 + 1, 1, '#ffb421')
      if (u < 0.72) rect(pos - width * 0.66, y - 2 - i, width * 1.3 + 1, 1, '#ffef65')
      if (u < 0.42) rect(pos - width * 0.38, y - 2 - i, width * 0.76 + 1, 1, '#fffee0')
    }
  }
  glow(x, y - 12, 18, '#ffbd3c', 0.48)
}
function child(x, y, t, toastStart) {
  const nod = Math.sin(t * 2) > 0.4 ? 1 : 0
  log(x - 13, y - 5, 25)
  sprite(
    x - 10,
    y - 20,
    [
      '......ooooooo........',
      '....oottttttto.......',
      '...otttttttttto......',
      '...otttteettttoo.....',
      '..otteeeettttrro.....',
      '..otteeetttrrrro.....',
      '..ootttttrryyyoo.....',
      '...orrtttrrooo.......',
      '...oyyrrrroo.........',
      '...oooyyoo.ooooo.....',
      '......oo..obbbbbo....',
      '.....obbbboobbbbo....',
      '.....obbbbooooooo....',
      '.....oooooo..........',
    ],
    { o: ink, t: '#154353', e: '#2e7880', r: '#d73536', y: '#ffbf4e', b: '#613141' },
  )
  sprite(
    x - 10,
    y - 38 + nod,
    [
      '.....www............',
      '....wcwww...........',
      '....ccccw...........',
      '.....oocoo..........',
      '....orrrrroo........',
      '...orrhrrrrroo......',
      '..orrhrrrrrrrro.....',
      '..orrrrrrrrrrrro....',
      '.orrrrrrrrrrrrro....',
      '.owccccccccccccc....',
      '.ocwwwwwwwwwwwwco...',
      '.ooccccccccccccco...',
      '..obbbbbbbskssso....',
      '..obbbbbsssksssso...',
      '...obbbbsspptssso...',
      '...obbbbbsppssso....',
      '....oobbsssssso.....',
      '...oyyyyyyyyyyo.....',
      '..oygygygygygyo.....',
      '..oyyygggggggo......',
      '..oygoooooooo.......',
      '..ogyo..............',
      '.oygyo..............',
      '.oggo...............',
    ],
    {
      o: ink,
      w: white,
      c: '#f0ceab',
      r: '#d52c40',
      h: '#ff6b4d',
      b: '#482137',
      s: '#ffb371',
      p: '#ea6950',
      k: t % 5.8 > 0.18 ? ink : '#ffb371',
      g: '#cd522d',
      y: '#ffb428',
      t: '#e38e55',
    },
  )
  const u = t - toastStart < 4 ? t - toastStart + 10 : t % 16
  const lift = limit(Math.min(u - 10, 14 - u) * 1.2, 0, 1)
  const a = round(Math.sin(t * 1.4) * 2)
  const endX = x + round(29 - 16 * lift),
    endY = y - 18 + round(a - 10 * lift)
  line(x + 5, y - 15, endX, endY, wood[0])
  rect(x + 5, y - 16, 3, 3, '#c63839')
  rect(endX - 3, endY - 2, 5, 5, '#ef9c64')
  rect(endX - 3, endY - 2, 4, 3, u < 7 || u > 14 ? cream : '#ffcb7b')
  if (lift === 0) breath(x + 8, y - 23, t)
}
function cat(x, y, t, happy) {
  shadow(x, y, 10, 2)
  const p = round(Math.sin(t * 3))
  line(x + 4, y - 3, x + 10, y - 4 + p, ink, 3)
  line(x + 10, y - 4 + p, x + 12, y - 8 + p, ink, 2)
  if (happy > 0.25) line(x + 10, y - 5, x + 9, y - 14, ink, 2)
  rect(x - 5, y - 8, 11, 9, ink)
  rect(x - 4, y - 5, 5, 5, '#f0c1a2')
  rect(x - 5, y - 8, 10, 2, '#e04244')
  sprite(
    x - 8,
    y - 18 + p,
    [
      '.oo........oo.',
      '.obo......obo.',
      '.obbooooobbbbo',
      'obbbbbbbbbbbbo',
      'obboobbbboobbo',
      'obbybbbbbybbbo',
      'obbwwbbwwwbbbo',
      '.obbwwpwwbbbo.',
      '..oowwwwwooo..',
    ],
    {
      o: dark,
      b: '#352338',
      w: '#ffdaac',
      p: '#eb805d',
      y: happy > 0 || t % 7 < 0.25 ? dark : '#ffd464',
    },
  )
  if (happy > 0)
    sprite(
      x - 5,
      y - 32 + happy * 3,
      ['.rr.rr.', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'],
      { r: '#ec3552' },
    )
}
function radio(x, y, playing, t) {
  shadow(x, y, 13, 3)
  rect(x - 7, y - 18, 14, 5, ink)
  rect(x - 5, y - 16, 10, 3, '#8f7996')
  line(x + 5, y - 16, x + 13, y - 27, ink)
  dot(x + 13, y - 27, cream)
  timber(x - 11, y - 14, 23, 15)
  rect(x - 9, y - 12, 19, 10, '#aa523c')
  for (let i = 0; i < 4; i++) rect(x - 8, y - 11 + i * 2, 9, 1, ink)
  rect(x + 3, y - 11, 7, 2, playing ? '#8ffff1' : '#ffbf47')
  oval(x + 6, y - 6, 2, 2, ink)
  dot(x + 6, y - 7, cream)
  if (playing || t % 7 < 2) {
    const u = playing ? t % 2 : t % 7
    pen.save()
    pen.globalAlpha = Math.sin((u / 2) * Math.PI)
    sprite(
      x - 4 + Math.sin(u * 3) * 3,
      y - 27 - u * 8,
      ['..mmmmmm', '..m....m', '..m....m', '..m..mmm', 'mmm..mmm', 'mmm.....'],
      { m: playing ? '#ffde67' : ink },
    )
    pen.restore()
  }
}
