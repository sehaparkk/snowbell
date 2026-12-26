'use strict'
// Distant layers move more slowly than the square.
const skyArt = cache(
  1536,
  300,
  () => {
    gradient(0, 0, 1536, 248, [
      '#080e34',
      '#101746',
      '#1d275d',
      '#373b81',
      '#68589e',
      '#c47aa8',
      '#ffa28b',
    ])
    for (let i = 0; i < 1600; i++) {
      const x = roll(0, 1536),
        y = roll(0, 220)
      if (i % 27 === 0) {
        twinkle(x, y, 1, '#fce5af')
        glow(x, y, 5, '#ffcb7c', 0.28)
      } else dot(x, y, choose(['#aba6e2', '#6869ae', '#ffefd2', '#b0d3fe', '#686aaf']))
    }
    for (let i = 0; i < 120; i++) {
      const x = roll(-80, 1536),
        y = roll(137, 215)
      const c = choose(['#ffadd530', '#ec9bbc2d', '#53488844'])
      for (let j = 0; j < 6; j++) rect(x + roll(-20, 20), y + roll(-4, 4), roll(14, 64), roll(1, 3), c)
    }
    // Craggy peaks and the reflected rosy light of the horizon.
    for (let k = 0; k < 2; k++) {
      for (let x = -50; x < 1590;) {
        const y = roll(155, 202) + k * 22,
          w = roll(41, 105),
          d = roll(8, 19)
        const base = k ? '#484880' : '#77619d',
          shadow = k ? '#393d71' : '#564e8a'
        poly(base, x - w, y + 70, x, y, x + w, y + 70, x + w, 280, x - w, 280)
        poly(
          shadow,
          x,
          y,
          x + w,
          y + 70,
          x + w,
          270,
          x - 6,
          y + 62,
          x + 4,
          y + 36,
          x - 5,
          y + 31,
          x + 1,
          y + 18,
        )
        poly(
          k ? '#7971aa' : '#dc91b3',
          x,
          y,
          x + round((w * d) / 70),
          y + d,
          x + 1,
          y + d - 6,
          x - 8,
          y + d + 4,
          x - 7,
          y + d - 5,
          x - round((w * (d + 6)) / 70),
          y + d + 6,
        )
        x += roll(38, 88)
      }
    }
    for (let n = 0; n < 3; n++) {
      for (let x = 0; x < 1536; x++) {
        const base = 222 + n * 14 + 12 * Math.sin(x * 0.016 + n * 4) + 5 * Math.sin(0.053 * x)
        const col = ['#3c4076', '#313868', '#272d59'][n]
        rect(x, base, 1, 300 - base, col)
        if (x % 4 === 0) {
          const h = roll(8, 32)
          poly(col, x - 6, round(base) + 2, x, round(base) - h, x + 6, round(base) + 2)
        }
      }
    }
  },
  852,
)
function moon(x, y) {
  glow(x, y, 43, '#ffda8d', 0.26)
  for (let j = -12; j <= 12; j++) {
    const a = Math.sqrt(12.4 ** 2 - j * j)
    for (let i = -round(a); i <= round(a); i++) {
      if ((i - 5) ** 2 + (j + 4) ** 2 < 11.3 ** 2) continue
      dot(x + i, y + j, i * i + j * j > 120 ? '#ffd08c' : '#fff5c6')
    }
  }
  twinkle(x + 8, y - 6, 2, cream)
  twinkle(x + 15, y + 4, 1, cream)
}
function farCabin(x, y) {
  const w = roll(16, 32),
    h = roll(13, 27)
  rect(x, y - h, w, h, '#43325c')
  rect(x + 4, y - h - 9, 4, 10, '#44325f')
  poly('#686da1', x - 3, y - h + 1, x + 5, y - h - 9, x + w - 5, y - h - 9, x + w + 3, y - h + 1)
  line(x + 4, y - h - 9, x + w - 6, y - h - 9, '#d4caee', 2)
  line(x - 3, y - h, x + 4, y - h - 9, '#b1bae2', 2)
  for (let i = 3; i < w - 3; i += 6)
    for (let j = 5; j < h - 2; j += 8) {
      if (rng() > 0.21) {
        rect(x + i, y - h + j, 3, 4, '#fd9361')
        rect(x + i, y - h + j, 2, 2, '#ffda87')
        glow(x + i, y - h + j, 8, '#ff8844', 0.26)
      }
    }
}
const townBack = cache(
  1600,
  170,
  () => {
    for (let i = 0; i < 118; i++) farCabin(roll(0, 1599), roll(75, 134))
    for (let i = 0; i < 5; i++) {
      const x = 150 + 300 * i
      rect(x - 9, 51, 18, 55, '#49305a')
      poly('#27254d', x - 13, 56, x, 19, x + 13, 56)
      line(x - 13, 56, x, 19, '#a09ada', 2)
      oval(x, 21, 1, 2, cream)
      rect(x - 4, 60, 9, 11, '#ff9a5c')
      rect(x - 2, 60, 4, 9, cream)
      glow(x, 65, 14, '#ffb055')
    }
    for (let i = 0; i < 64; i++) {
      const x = roll(0, 1600),
        h = roll(22, 57)
      for (let k = 0; k < 3; k++) {
        const y = 125 - h + round(k * h * 0.23)
        poly('#1b274a', x - 7 - k * 3, y + round(h * 0.54), x, y, x + 7 + k * 3, y + round(h * 0.54))
        line(x - 5 - k * 2, y + round(h * 0.42), x, y, '#676ca7', 2)
      }
    }
    rect(0, 129, 1600, 41, '#3e5388')
  },
  167,
)
const road = cache(
  2000,
  270,
  () => {
    gradient(0, 0, 2000, 185, ['#788bcc', '#b8cdf3', '#a4bcf0', '#7189cf', '#435896'])
    for (let i = 0; i < 800; i++) {
      const x = roll(0, 2000),
        y = roll(0, 193)
      oval(x, y, roll(3, 31), roll(1, 3), choose(['#e5faff25', '#6576bb26', '#5577c021', '#dcf8ff3d']))
    }
    // Irregular blue shadows, trodden snow and little patches of cobblestone.
    for (let i = 0; i < 3000; i++) {
      const x = roll(0, 2000),
        y = roll(4, 203)
      rect(x, y, roll(1, 5), 1, choose(['#516aaa75', '#effaff99', '#39599c66']))
    }
    for (let i = 0; i < 130; i++) {
      const x = roll(0, 2000),
        y = roll(46, 95)
      for (let j = 0; j < roll(2, 9); j++) {
        const a = x + roll(-3, 3) * 6,
          b = y + roll(-2, 2) * 4
        const w = roll(3, 8)
        rect(a, b, w, 2, '#778aca8c')
        rect(a + 1, b + 2, w - 1, 1, '#e1effd')
      }
    }
  },
  23,
)

// Overlapping, lopsided skirts make snow sit on individual boughs.
function pine(x, y, h, decorated = false) {
  const n = decorated ? 6 : 5,
    scale = h / 120
  const greens = decorated
    ? ['#0e1934', '#0d3039', '#125143', '#177050', '#2e9362', '#62ac72']
    : ['#161b41', '#152442', '#1d3953', '#285162', '#337183', '#508c9e']
  rect(x - 4, y - 17, 9, 17, ink)
  rect(x - 2, y - 16, 4, 16, wood[2])
  for (let row = n - 1; row >= 0; row--) {
    const t = row / (n - 1),
      w = round((decorated ? 14 + 38 * t : 9 + t * 22) * scale)
    const top = y - h + round(t * h * 0.58)
    const depth = round((28 + 17 * t) * scale)
    const edge = top + depth
    const front = []
    for (let i = -w; i <= w; i++) {
      const u = abs(i) / w
      const v = round(top + depth * Math.pow(u, 0.79))
      const fringe = round((Math.sin(i * 0.56 + row) + Math.cos(i * 1.2)) * scale * 1.7)
      const bottom = edge + round((1 - u) * 5 * scale) + fringe
      front.push([i, v, bottom])
      rect(x + i, v, 1, bottom - v + 2, greens[0])
      rect(x + i, v, 1, bottom - v, greens[1])
      rect(x + i, v + 2, 1, Math.max(0, bottom - v - 5), greens[2])
    }
    const count = decorated ? 3 : 2
    for (let layer = 0; layer < count; layer++) {
      for (const [i, v, bottom] of front) {
        const b = round(v + (bottom - v) * (1 - layer / count))
        if (i % 3 === 0) {
          const d = roll(1, 4)
          line(x + i, b - 5, x + i + Math.sign(i) * d, b - roll(0, 2), greens[roll(2, 4)], 2)
        }
        if (rng() < 0.73) dot(x + i, b - roll(1, 6), choose(greens))
      }
    }
    for (const [i, v, bottom] of front) {
      const wave = Math.sin(i * 0.46 + row) * 2 + Math.sin(i * 0.97)
      const thick = round((decorated ? 2.6 : 6.6) * scale + wave + roll(-1, 1))
      if (thick < 1) continue
      rect(x + i, v - 1, 1, thick + 2, frost[0])
      rect(x + i, v - 1, 1, thick + 1, frost[1])
      rect(x + i, v - 1, 1, Math.max(1, thick - 1), i > 2 ? frost[2] : frost[3])
      if (i % 2 === 0 && bottom - v > 8) dot(x + i, bottom - 3, greens[4])
    }
    if (decorated) {
      const swags = row < 3 ? 1 : 2
      const sw = round(((w - 4) * 2) / swags)
      for (let j = 0; j < swags; j++) {
        const start = x - w + 4 + j * sw
        for (let i = 0; i <= sw; i++) {
          const a = start + i,
            b = edge - 7 + round(Math.sin((i / sw) * Math.PI) * 6)
          dot(a, b, '#e38337')
          if (i % 4 === 2) {
            rect(a, b, 2, 2, '#ffc137')
            dot(a, b, cream)
            glow(a, b, 7, '#ff9526', 0.72)
          }
        }
      }
      for (let j = 0; j <= 3 + row * 1.5; j++) {
        const i = round((j / (3 + row * 1.5) - 0.5) * w * 1.5)
        const b = edge - roll(6, 14) + round((abs(i) / w) * 5)
        const c = choose(['#e82548', '#fa3d43', '#ffc33f', '#ec305a', '#50ded2', '#ff742b'])
        oval(x + i, b, 2, 2, ink)
        rect(x + i - 1, b - 2, 3, 4, c)
        rect(x + i - 2, b - 1, 5, 2, c)
        dot(x + i - 1, b - 1, white)
        glow(x + i, b, 7, c, 0.46)
      }
    }
  }
  if (!decorated) return
  glow(x, y - h, 25, '#ffc440', 0.9)
  sprite(
    x - 9,
    y - h - 10,
    [
      '.........c.........',
      '.........w.........',
      '........cwc........',
      '........cwc........',
      '.......cwwwc.......',
      '.......cwwwc.......',
      'cccccwwwwwwwwwccccc',
      '.cwwwwwwwwwwwwwwwc.',
      '..cwwwwwwwwwwwwwc..',
      '...cwwwwwwwwwwwc...',
      '....cwwwwwwwwwc....',
      '.....cwwwwwwwc.....',
      '.....cwwwwwwwc.....',
      '....cwwwwwwwwwc....',
      '....cwwwcc.cwwc....',
      '....cwwc...cwwc....',
      '...cwc.......cwc...',
      '...cc.........cc...',
    ],
    { c: '#ffb324', w: '#fffda1' },
  )
  glow(x, y - h, 14, '#ffdc64', 0.65)
}
function shadow(x, y, w, h = 4) {
  oval(x, y, w, h, '#38448565')
}
function mound(x, y, w) {
  oval(x, y, w, 4, frost[1])
  oval(x, y - 2, w - 1, 4, frost[2])
  oval(x - 1, y - 4, w - 3, 2, frost[3])
}
function gift(x, y, w, h, c, ribbon) {
  shadow(x, y, w * 0.7, 2)
  rect(x - w / 2 - 1, y - h - 1, w + 2, h + 2, ink)
  rect(x - w / 2, y - h, w, h, c)
  rect(x - w / 2, y - 3, w, 3, '#4d184962')
  rect(x - w / 2 - 2, y - h, w + 4, 5, ink)
  rect(x - w / 2 - 1, y - h, w + 2, 3, c)
  rect(x - w / 2, y - h, w, 1, '#ffffff70')
  rect(x - 1, y - h, 3, h, ribbon)
  for (const d of [-1, 1]) {
    oval(x + d * 2, y - h - 2, 2, 1, ribbon)
    dot(x + d * 2, y - h - 2, c)
  }
}
function fence(x, y, w) {
  for (const z of [-10, -5]) {
    rect(x, y + z, w, 5, wood[0])
    rect(x, y + z, w, 2, wood[2])
    if (z === -10) {
      rect(x, y + z - 2, w, 2, frost[3])
      rect(x, y + z, w, 1, frost[1])
    }
  }
  for (let i = 0; i <= w; i += 14) {
    rect(x + i - 2, y - 15, 6, 18, ink)
    rect(x + i - 1, y - 14, 4, 15, wood[1])
    rect(x + i - 1, y - 13, 1, 13, wood[3])
    oval(x + i, y - 15, 4, 2, frost[2])
    oval(x + i, y - 16, 3, 1, frost[3])
    mound(x + i, y + 4, roll(5, 8))
  }
}
