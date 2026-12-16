import { business } from '@/lib/business'

// The two contact sheets each hold four photographs in reading order.
// Each spread pairs a full-page portrait with related prints on the facing page.
export const chapters = [
  {
    photo: 0,
    prints: [],
    en: {
      name: 'The wedding',
      title: ['It began', 'with a laugh.'],
      caption: ['He whispered as they exchanged', 'garlands. She still won’t tell us', 'what he said.'],
      alt: 'A bride and groom laughing under a canopy of jasmine.',
    },
    ta: {
      name: 'திருமணம்',
      title: ['ஒரு சிரிப்பில்', 'தொடங்கியது.'],
      caption: ['மாலை மாற்றும்போது அவர் ஏதோ', 'கிசுகிசுத்தார். என்னவென்று அவள்', 'இன்றும் எங்களிடம் சொல்லவில்லை.'],
      alt: 'மல்லிகைப் பூப்பந்தலின் கீழ் சிரிக்கும் மணமக்கள்.',
    },
  },
  {
    photo: 2,
    prints: [1, 3],
    en: {
      name: 'Their little boy',
      title: ['A laugh', 'like Appa’s.'],
      caption: ['Before he was born, her bangles', 'made him kick. Now they', 'make him laugh.'],
      alt: 'Amma cradles her newborn son. Two prints show her valaikappu and his ear piercing ceremony.',
    },
    ta: {
      name: 'செல்ல மகன்',
      title: ['அப்பாவைப் போல்', 'ஒரு சிரிப்பு.'],
      caption: ['வளையல் சத்தம் கேட்டால்', 'வயிற்றில் உதைத்தவன்,', 'இப்போது சிரிக்கிறான்.'],
      alt: 'அம்மாவின் மடியில் பச்சிளம் மகன். அருகே வளைகாப்பு, காதணி விழா படங்கள்.',
    },
  },
  {
    photo: 5,
    prints: [4],
    en: {
      name: 'Their son’s wedding',
      title: ['His turn', 'to whisper.'],
      caption: ['The boy with the gold stud', 'leans in. His bride laughs.'],
      alt: 'The son with his mother at graduation, then laughing with his bride in wedding garlands.',
    },
    ta: {
      name: 'மகனின் திருமணம்',
      title: ['இப்போது', 'அவன் முறை.'],
      caption: ['தங்கத் தோடு போட்ட சிறுவன் இன்று', 'மணமகளிடம் கிசுகிசுக்கிறான்.', 'அவளும் சிரிக்கிறாள்.'],
      alt: 'பட்டமளிப்பு விழாவில் அம்மாவுடன் மகன். திருமணத்தில் மணமகளுடன் அதே சிரிப்பு.',
    },
  },
  {
    photo: 7,
    prints: [6],
    en: {
      name: 'Shashti Poorthi',
      title: ['At sixty,', 'the same laugh.'],
      caption: ['His parents exchange garlands', 'again. This time, their granddaughter', 'showers them with petals.'],
      alt: 'The young couple cradle their daughter. A few years later, she scatters petals at her grandparents’ wedding renewal.',
    },
    ta: {
      name: 'அறுபதாம் கல்யாணம்',
      title: ['அறுபதிலும்', 'அதே சிரிப்பு.'],
      caption: ['அப்பாவும் அம்மாவும் மீண்டும்', 'மாலை மாற்றுகிறார்கள்.', 'இந்த முறை மலர் தூவுவது பேத்தி.'],
      alt: 'மகனும் மருமகளும் கைகளில் ஏந்திய குழந்தை, இன்று தாத்தா பாட்டியின் அறுபதாம் கல்யாணத்தில் மலர் தூவுகிறாள்.',
    },
  },
] as const

export const pageWidth = 800
export const pageHeight = 1000
type Context = CanvasRenderingContext2D
const w = pageWidth
const h = pageHeight
const gold = '#d5b77c'
const serif = '"Cormorant Garamond", Georgia, serif'

function paper() {
  const page = document.createElement('canvas')
  page.width = w
  page.height = h
  return page.getContext('2d')!
}

function label(ctx: Context, value: string, x: number, y: number, size: number, spacing: number) {
  ctx.save()
  const tamil = /[஀-௿]/.test(value)
  ctx.font = tamil ? `500 ${size + 3}px "Noto Sans Tamil", Manrope` : `500 ${size}px Manrope, sans-serif`
  ctx.letterSpacing = (tamil ? 0 : spacing) + 'px'
  ctx.fillText(value.toUpperCase(), x, y)
  ctx.restore()
}

function line(ctx: Context, x: number, y: number, x2: number, y2: number) {
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}

function medallion(ctx: Context, x: number, y: number, radius: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(radius / 100, radius / 100)
  ctx.lineWidth = 1.2
  for (let n = 0; n < 96; n++) {
    line(ctx, 0, 73, 0, n % 4 === 0 ? 100 : n % 2 === 0 ? 91 : 84)
    ctx.rotate(Math.PI / 48)
  }

  ctx.lineWidth = 2.4
  ctx.beginPath()
  ctx.arc(0, 0, 66, 0, Math.PI * 2)
  ctx.stroke()
  ctx.translate(1, -1.3)
  ctx.scale(0.061, 0.061)
  ctx.translate(-1024, -1024)
  const stamp = ctx.createLinearGradient(300, 100, 1750, 1800)
  stamp.addColorStop(0, '#bd985d')
  stamp.addColorStop(0.38, '#f2d99f')
  stamp.addColorStop(0.63, '#bf9859')
  stamp.addColorStop(1, '#e3c588')
  ctx.fillStyle = ctx.strokeStyle = stamp
  ctx.fill(
    new Path2D(
      'M449 379H598V714H1109V847C1177 799 1247 773 1324 773C1424 773 1515 816 1590 884L1583 714V393H1731V1658H1610L1597 1543C1516 1628 1410 1679 1307 1679C1244 1679 1182 1664 1124 1632L1150 1723C1030 1764 929 1785 820 1785C549 1785 419 1656 419 1360V859H122V725L426 714Z M598 859V1365C598 1559 695 1638 860 1638C937 1638 1019 1625 1081 1602C987 1526 937 1392 937 1227C937 1074 994 945 1094 859Z M1584 998C1515 932 1439 898 1357 898C1205 898 1089 1025 1089 1227C1089 1435 1196 1555 1336 1555C1428 1555 1512 1507 1584 1427Z',
    ),
    'evenodd',
  )
  const innerLetter = new Path2D(
    'M1504 1062L1474 1109C1439 1081 1393 1063 1350 1063C1299 1063 1269 1087 1269 1126C1269 1167 1311 1180 1376 1197C1464 1219 1524 1247 1524 1327C1524 1407 1460 1458 1366 1458C1297 1458 1231 1433 1185 1390L1214 1341C1259 1379 1314 1400 1366 1400C1429 1400 1461 1374 1461 1332C1461 1294 1431 1277 1354 1256C1264 1231 1207 1208 1207 1129C1207 1055 1266 1006 1356 1006C1413 1006 1464 1027 1504 1062Z',
  )
  ctx.fill(innerLetter)
  ctx.lineJoin = 'round'
  ctx.lineWidth = 18
  ctx.stroke(innerLetter)
  ctx.restore()
}

function grain(ctx: Context, amount: number) {
  // A tiled, seeded grain stays fixed to the stock while a page moves.
  const tile = document.createElement('canvas')
  tile.width = tile.height = 160
  const brush = tile.getContext('2d')!
  const pixels = brush.createImageData(160, 160)
  let seed = 1971
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = seed & 128 ? 255 : 0
    pixels.data[i + 3] = (seed >>> 24) * amount
  }
  brush.putImageData(pixels, 0, 0)
  ctx.fillStyle = ctx.createPattern(tile, 'repeat')!
  ctx.fillRect(0, 0, w, h)
}

function portrait(
  ctx: Context,
  sheet: HTMLImageElement,
  index: number,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const cellW = sheet.naturalWidth / 2
  const cellH = sheet.naturalHeight / 2
  const scale = Math.min((cellW - 6) / width, (cellH - 6) / height)
  const sx = cellW * ((index % 2) + 0.5) - (width * scale) / 2
  const sy = cellH * ((Math.floor(index / 2) % 2) + 0.5) - (height * scale) / 2
  ctx.drawImage(sheet, sx, sy, width * scale, height * scale, x, y, width, height)
}

function cover(ta: boolean, first?: HTMLImageElement) {
  const ctx = paper()
  const leather = ctx.createRadialGradient(280, 180, 0, 310, 480, 710)
  leather.addColorStop(0, '#30302d')
  leather.addColorStop(0.6, '#191917')
  leather.addColorStop(1, '#0b0b0a')
  ctx.fillStyle = leather
  ctx.fillRect(0, 0, w, h)
  grain(ctx, 0.072)

  const spine = ctx.createLinearGradient(0, 0, 70, 0)
  for (const [stop, color] of [
    [0, '#000c'],
    [0.19, '#eee2c624'],
    [0.45, '#0005'],
    [0.71, '#000c'],
    [0.78, '#fbe2ab33'],
    [1, '#0000'],
  ] as const) {
    spine.addColorStop(stop, color)
  }
  ctx.fillStyle = spine
  ctx.fillRect(0, 0, 70, h)
  const foil = ctx.createLinearGradient(0, 100, 790, 860)
  for (const [stop, color] of [
    [0, '#96713b'],
    [0.26, '#efd395'],
    [0.42, '#b48b4d'],
    [0.61, '#ffe7ad'],
    [0.85, '#c7a46a'],
    [1, '#956928'],
  ] as const) {
    foil.addColorStop(stop, color)
  }
  ctx.strokeStyle = ctx.fillStyle = foil
  ctx.shadowColor = '#000'
  ctx.shadowOffsetY = 2
  ctx.shadowBlur = 2
  ctx.lineWidth = 2
  ctx.strokeRect(80, 38, 682, 924)
  ctx.lineWidth = 1
  ctx.strokeRect(90, 48, 662, 904)
  for (const x of [90, 752]) {
    for (const y of [48, 952]) {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(x === 90 ? 1 : -1, y === 48 ? 1 : -1)
      ctx.beginPath()
      ctx.arc(0, 0, 35, 0, Math.PI / 2)
      ctx.stroke()
      line(ctx, 0, 70, 70, 0)
      ctx.restore()
    }
  }
  ctx.textAlign = 'center'
  label(ctx, ta ? 'தங்கம்  ·  ' + business.since + ' முதல்' : 'Thangam   ·   Est. ' + business.since, 421, 126, 19, 5)
  if (first) {
    // An inset photograph under two oval lines of gold foil on the leather.
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(421, 372, 181, 207, 0, 0, Math.PI * 2)
    ctx.clip()
    portrait(ctx, first, 0, 240, 165, 362, 414)
    ctx.restore()
    for (const extra of [2, 9]) {
      ctx.beginPath()
      ctx.ellipse(421, 372, 181 + extra, 207 + extra, 0, 0, Math.PI * 2)
      ctx.lineWidth = extra === 2 ? 4 : 1.5
      ctx.stroke()
    }
  } else medallion(ctx, 421, 372, 145)
  ctx.font = ta ? '500 58px "Noto Serif Tamil"' : '500 86px ' + serif
  ctx.fillText(ta ? 'எங்கள் குடும்பம்' : 'Our family', 421, ta ? 680 : 695, 575)
  ctx.font = ta ? '400 47px "Noto Serif Tamil"' : 'italic 72px ' + serif
  ctx.fillText(ta ? 'புகைப்படங்களில்' : 'in photographs', 421, 768, 575)
  medallion(ctx, 421, 865, 61)
  return ctx.canvas
}

// A small, mounted print keeps the earlier moment on the same leaf as its caption.
function mountedPrint(ctx: Context, sheet: HTMLImageElement, photo: number, x: number, angle: number) {
  const width = 260
  const height = 300
  ctx.save()
  ctx.translate(x, 537)
  ctx.rotate(angle)
  ctx.shadowColor = '#1a0e0454'
  ctx.shadowOffsetY = 7
  ctx.shadowBlur = 16
  ctx.fillStyle = '#fff9ea'
  ctx.fillRect(-width / 2 - 10, -height / 2 - 10, width + 20, height + 20)
  ctx.shadowColor = 'transparent'
  portrait(ctx, sheet, photo, -width / 2, -height / 2, width, height)
  ctx.restore()
}

function page(index: number, left: boolean, ta: boolean, sheets: HTMLImageElement[]) {
  const ctx = paper()
  const { photo, prints, en, ta: tamil } = chapters[index]!
  const chapter = ta ? tamil : en
  const sheet = sheets[Math.floor(photo / 4)]
  const hasPhoto = left === (index % 2 === 1)
  const light = index !== chapters.length - 1
  ctx.fillStyle = light ? '#f1e6ce' : '#201d19'
  ctx.fillRect(0, 0, w, h)
  ctx.textAlign = 'center'
  const ink = light ? '#32291f' : '#efe5d1'
  const accent = light ? '#89612e' : gold
  if (hasPhoto && sheet) {
    portrait(ctx, sheet, photo, 0, 0, w, h)
  } else if (hasPhoto) {
    ctx.fillStyle = ctx.strokeStyle = accent
    medallion(ctx, 400, 500, 118)
  } else {
    grain(ctx, 0.034)
    ctx.fillStyle = ctx.strokeStyle = accent
    const hasPrints = prints.length > 0
    label(ctx, chapter.name, 400, hasPrints ? 80 : 108, 21, 4)
    const rule = hasPrints ? 121 : 161
    line(ctx, 342, rule, 458, rule)
    const baseline = hasPrints ? 225 : 362
    chapter.title.forEach((text, n) => {
      const italic = n === chapter.title.length - 1
      ctx.fillStyle = italic ? accent : ink
      ctx.font = ta ? '400 68px "Noto Serif Tamil"' : (italic ? 'italic ' : '') + '111px ' + serif
      ctx.fillText(text, 400, baseline + n * (hasPrints ? 102 : 110), 684)
    })
    prints.forEach((print, n) => {
      const source = sheets[Math.floor(print / 4)]
      if (!source) return
      const x = prints.length === 1 ? 400 : n ? 555 : 245
      mountedPrint(ctx, source, print, x, n ? 0.046 : -0.046)
    })
    ctx.fillStyle = ink
    ctx.font = ta ? '30px "Noto Sans Tamil", Manrope' : '32px Manrope, sans-serif'
    const leading = ta ? 52 : 46
    const middle = hasPrints ? 811 : 703
    chapter.caption.forEach((text, n) =>
      ctx.fillText(text, 400, middle + (n - (chapter.caption.length - 1) / 2) * leading, 678),
    )
    ctx.fillStyle = accent
    const footer = hasPrints ? 949 : 918
    line(ctx, 344, footer - 46, 456, footer - 46)
    if (index === chapters.length - 1)
      label(ctx, ta ? 'தங்கம்  ·  தலைமுறைகள் தோறும்' : 'Thangam   ·   For every generation', 400, footer, 18, 3)
    else label(ctx, (ta ? 'தங்கம்  /  0' : 'Thangam   /   0') + (index + 1), 400, footer, 18, 4)
  }
  // The gutter belongs to the printed page, so it follows the binding on the reverse.
  const shade = ctx.createLinearGradient(left ? w : 0, 0, left ? 0 : w, 0)
  shade.addColorStop(0, '#170c0266')
  shade.addColorStop(0.033, '#22140829')
  shade.addColorStop(0.12, '#fff8e818')
  shade.addColorStop(0.24, '#fff6dd00')
  shade.addColorStop(1, '#3416050c')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, w, h)
  return ctx.canvas
}

export function makeArtwork(repaint: () => void, ta: boolean) {
  const sheets: HTMLImageElement[] = []
  const spread = (index: number) => [page(index, true, ta, sheets), page(index, false, ta, sheets)] as const
  // Bound the memory used by full-size canvases on phones during a turn.
  const cache = new Map<number, ReturnType<typeof spread>>()
  const art = {
    cover: cover(ta),
    at(index: number) {
      if (index < 0 || index >= chapters.length) return
      if (!cache.has(index)) {
        if (cache.size >= 3) cache.delete(cache.keys().next().value!)
        cache.set(index, spread(index))
      }
      return cache.get(index)!
    },
  }
  let active = true
  function refresh() {
    if (!active) return
    art.cover = cover(ta, sheets[0])
    cache.clear()
    repaint()
  }
  for (const index of [0, 1]) {
    const image = new Image()
    image.onload = () => {
      if (!active) return
      sheets[index] = image
      refresh()
    }
    image.fetchPriority = index ? 'low' : 'high'
    image.src = '/story/family' + (index + 1) + '.webp'
  }
  Promise.allSettled([
    ...(ta
      ? [
          document.fonts.load('400 68px "Noto Serif Tamil"', 'தங்கம்'),
          document.fonts.load('400 30px "Noto Sans Tamil"', 'தங்கம்'),
        ]
      : ['500 98px', '400 109px', 'italic 400 109px'].map((font) =>
          document.fonts.load(font + ' "Cormorant Garamond"'),
        )),
    document.fonts.load('400 32px Manrope'),
  ]).then(refresh)
  return {
    art,
    dispose() {
      active = false
      cache.clear()
    },
  }
}

export type Artwork = ReturnType<typeof makeArtwork>['art']
