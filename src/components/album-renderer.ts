import { chapters, pageHeight as h, pageWidth as w } from './album-artwork'
import type { Artwork } from './album-artwork'

type Context = CanvasRenderingContext2D

function board(ctx: Context, side: -1 | 1, thickness: number) {
  ctx.save()
  ctx.scale(side, 1)
  ctx.shadowColor = '#000c'
  ctx.shadowBlur = 48 * ctx.getTransform().d
  ctx.shadowOffsetY = 42 * ctx.getTransform().d
  ctx.fillStyle = '#161411'
  ctx.beginPath()
  ctx.roundRect(-1, -9, w + 17, h + thickness + 25, [0, 14, 14, 0])
  ctx.fill()
  ctx.shadowColor = 'transparent'
  ctx.strokeStyle = '#795e36'
  ctx.lineWidth = 2
  ctx.stroke()
  // Gilt edges of the leaves, visible under the hard boards.
  for (let y = thickness; y > 0; y -= 3) {
    ctx.fillStyle = y % 2 ? '#967447' : '#d1b683'
    ctx.beginPath()
    ctx.roundRect(-1, y, w + 1 + y * .34, h + 1, [0, 7, 7, 0])
    ctx.fill()
  }
  ctx.restore()
}

function castShadow(ctx: Context, x: number, z: number, lift: number) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(-w, 0, 2 * w, h)
  ctx.clip()
  const edge = x + z * .46
  const length = Math.max(w * .12, Math.abs(edge))
  const side = edge >= 0 ? 1 : -1
  const shade = ctx.createLinearGradient(0, 0, side * (length + z * .35), z * .06)
  shade.addColorStop(0, 'rgba(14,8,0,.2)')
  shade.addColorStop(.55, 'rgba(14,8,0,.48)')
  shade.addColorStop(.92 - .33 * lift, 'rgba(14,8,0,.38)')
  shade.addColorStop(1, 'rgba(14,8,0,0)')
  ctx.fillStyle = shade
  ctx.globalAlpha = Math.min(1, lift * 6)
  ctx.fillRect(0, 0, w * side, h)
  ctx.restore()
}

// Integrate the tangent of a flexible sheet from spine to fore edge. Each
// strip keeps its length in 3D. Perspective and the signed projected width
// determine its visible face, so the curl can show both sides at once.
function leaf(ctx: Context, front: HTMLCanvasElement, back: HTMLCanvasElement, t: number, hard: boolean) {
  const lift = Math.sin(t * Math.PI)
  const count = 180
  const step = w / count
  let x = 0
  let z = 0
  const points = [{ x: 0, top: 0, height: h }]
  for (let i = 0; i < count; i++) {
    const u = (i + .5) / count
    const bend = hard ? .025 : 1.17 * (2 * u - 1)
    const theta = Math.PI * t + lift * bend
    x += step * Math.cos(theta)
    z += step * Math.sin(theta)
    const scale = 3.65 * w / (3.65 * w - z)
    points.push({
      x: (x + .13 * z) * scale,
      top: h / 2 - (h / 2 + z * .105) * scale,
      height: h * scale,
    })
  }
  castShadow(ctx, x, z, lift)
  const overlap = .85 / ctx.getTransform().a
  const tip = points[count]!
  if (hard) {
    ctx.fillStyle = '#ae8b54'
    ctx.fillRect(tip.x - 8 * lift, tip.top, 16 * lift, tip.height)
  }
  for (let i = 0; i < count; i++) {
    const a = points[i]!
    const b = points[i + 1]!
    const dx = b.x - a.x
    if (Math.abs(dx) < .015) continue
    const reverse = dx < 0
    const left = reverse ? b : a
    const width = Math.abs(dx) + overlap
    const sx = (reverse ? count - 1 - i : i) * step
    const height = (a.height + b.height) / 2
    // Near a silhouette the tangent is vertical. Cap the shear there to
    // keep subpixel overlaps from extending beyond the edge of the sheet.
    const slope = (b.top - a.top + (b.height - a.height) / 2) / dx
    ctx.save()
    ctx.transform(1, Math.max(-1, Math.min(1, slope)), 0, 1, left.x, left.top + (left.height - height) / 2)
    ctx.drawImage(reverse ? back : front, sx, 0, step, h, 0, 0, width, height)
    const facing = Math.min(1, Math.abs(dx) / step)
    const shade = lift * (.35 * (1 - facing) + (reverse ? -.04 : .075))
    ctx.fillStyle = shade > 0 ? `rgba(15,7,0,${shade})` : `rgba(255,238,194,${-shade})`
    ctx.fillRect(0, 0, width, height)
    ctx.restore()
  }
}

export function renderBook(canvas: HTMLCanvasElement, art: Artwork, position: number) {
  const ctx = canvas.getContext('2d')!
  ctx.resetTransform()
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.translate(canvas.width / 2, canvas.height / 2)
  ctx.scale(canvas.width / (w * 2.6), canvas.height / (h * 1.7))
  ctx.translate(0, -h / 2)
  const current = Math.floor(position)
  const t = position - current
  const from = art.at(current - 1)
  const to = t ? art.at(current) : undefined
  const right = t && to ? to[1] : from?.[1]

  const turned = Math.round(position / chapters.length * 6) * 3
  board(ctx, 1, 27 - turned)
  if (from) {
    board(ctx, -1, 9 + turned)
    ctx.drawImage(from[0], -w, 0)
  }
  ctx.drawImage(right ?? art.cover, 0, 0)
  if (t && to) leaf(ctx, from?.[1] ?? art.cover, to[0], t, !from)
}
