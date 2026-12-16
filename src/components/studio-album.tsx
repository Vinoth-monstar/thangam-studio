import { useLocale } from '@/lib/locale'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, RotateCcw, X } from 'lucide-react'
import { chapters, makeArtwork } from './album-artwork'
import { renderBook } from './album-renderer'
import { useStorySound } from './story-sound'

const clamp = (n: number, max = 1) => Math.max(0, Math.min(n, max))
const smooth = (n: number) => n * n * (3 - 2 * n)
const last = chapters.length
// Once the stage sticks, a small scroll opens the cover. Each following
// chapter has its own reading interval before the next turn.
const threshold = 0.1

export function StudioAlbum({ children }: { children: (open: () => void) => ReactNode }) {
  const { ta, t } = useLocale()
  const language = ta ? 'ta' : 'en'
  const sound = useStorySound()
  const [chapter, setChapter] = useState(0)
  const [visibleChapter, setVisibleChapter] = useState(1)
  const runway = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const dock = useRef<HTMLDivElement>(null)
  const book = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const openButton = useRef<HTMLButtonElement>(null)
  const reader = useRef<HTMLDivElement>(null)
  const navigate = useRef<(page: number) => void>(() => {})

  useEffect(() => {
    const container = runway.current!
    const stage = scene.current!
    const pivot = book.current!
    const surface = canvas.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let start = 0
    let step = 0
    let width = 0
    let measuredWidth = 0
    let reading = false
    let dx = 0
    let dy = 0
    let zoom = 1
    let frame = 0
    let position = 0
    let target = 0
    let visible = 1
    let origin = 0
    let started = 0
    let duration = 0
    let scrollGoal: number | null = null
    let drag: { x: number; y: number; start: number; id: number; moved: boolean } | null = null
    const { art, dispose } = makeArtwork(paint, ta)

    function paint() {
      const nearest = Math.max(1, Math.round(position))
      if (nearest !== visible) {
        visible = nearest
        setVisibleChapter(visible)
      }
      const opening = clamp(position)
      const closed = 1 - smooth(clamp(opening * 1.15))
      const rise = Math.sin(Math.PI * opening)
      const movement = Math.sin(Math.PI * (position % 1))
      // Keep the fore edge centred over the cover's resting place as the
      // camera pulls in. Once open, the binding sits on the optical centre.
      pivot.style.transform = `translate(-50%, -50%) translate3d(${dx * closed}px, ${dy * closed + rise * width * 0.045}px, 0)
        rotateX(${closed * 17 + rise * 9 + 3}deg) rotateY(${closed * 9 - rise * 6}deg)
        rotateZ(${-10 * closed - 0.8 - movement * 0.5}deg) scale(${1 + closed * (zoom - 1) - 0.022 * movement})`
      stage.style.setProperty('--intro', String(1 - smooth(clamp(opening * 3.4))))
      stage.style.setProperty('--reader', String(smooth(clamp((opening - 0.62) / 0.38))))
      pivot.classList.toggle('is-closed', position === 0)
      stage.classList.toggle('is-reading', position > 0.8)
      renderBook(surface, art, position)
    }

    // A leaf makes one sound when it lifts, however it was moved. Repainting
    // on resize or when a photograph loads never counts as a turn.
    function move(next: number) {
      const forward = next > position
      const edge = forward ? Math.floor(next - 0.18) : Math.ceil(next + 0.18)
      if (forward ? position < edge + 0.18 : position > edge - 0.18) {
        if (stage.hasAttribute('data-visible')) sound.turn(forward ? edge : edge - 1, forward)
      }
      position = next
      paint()
    }

    function animate(now: number) {
      const time = clamp((now - started) / duration)
      move(time === 1 ? target : origin + (target - origin) * smooth(time))
      frame = time < 1 ? requestAnimationFrame(animate) : 0
    }

    function go(page: number, instant = false) {
      if (!instant && target === page && (frame || position === page)) return
      cancelAnimationFrame(frame)
      frame = 0
      target = page
      setChapter(page)
      if (instant || motion.matches || position === target) {
        if (!instant && motion.matches && position !== target)
          sound.turn(Math.min(position, target), target > position)
        position = target
        paint()
        return
      }
      origin = position
      started = performance.now()
      const turnTime = Math.min(origin, target) < 1 ? 920 : 620
      duration = Math.min(1100, turnTime * Math.sqrt(Math.abs(target - origin)))
      frame = requestAnimationFrame(animate)
    }

    function scrollPage() {
      return clamp(Math.floor((window.scrollY - start) / step + 1 - threshold), last)
    }

    function measure() {
      // A rotated phone changes the scroll distance per page. Preserve the
      // selected spread only while the reader is pinned, never below the book.
      const keepPage = reading && target > 0 && measuredWidth !== stage.offsetWidth
      measuredWidth = stage.offsetWidth
      const rect = stage.getBoundingClientRect()
      const slot = dock.current!.getBoundingClientRect()
      start =
        container.getBoundingClientRect().top + window.scrollY + Math.max(0, rect.height - window.innerHeight)
      step = (container.offsetHeight - stage.offsetHeight) / last
      width = pivot.offsetWidth
      zoom = Math.min(slot.height / pivot.offsetHeight, (slot.width * 2) / width)
      dx = slot.left + slot.width / 2 - (rect.left + rect.width / 2) - (width * zoom) / 4
      dy = slot.top + slot.height / 2 - (rect.top + pivot.offsetTop)
      const ratio = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1), 1800 / width)
      surface.width = Math.round(width * 1.3 * ratio)
      surface.height = Math.round(pivot.offsetHeight * 1.7 * ratio)
      scrollGoal = null
      if (keepPage && step) window.scrollTo({ top: chapterOffset(target), behavior: 'instant' })
      reading = step > 0 && window.scrollY >= start && window.scrollY <= start + step * last
      go(step ? scrollPage() : target, true)
      pivot.classList.add('is-ready')
    }

    function onScroll() {
      if (drag || !step || stage.offsetWidth !== measuredWidth) return
      reading = window.scrollY >= start && window.scrollY <= start + step * last
      if (scrollGoal !== null) {
        if (Math.abs(window.scrollY - scrollGoal) > 2) return
        scrollGoal = null
      }
      const offscreen = window.scrollY > start + step * last + stage.offsetHeight
      if (!offscreen || target !== last || frame) go(scrollPage(), offscreen)
    }

    function interruptScroll() {
      scrollGoal = null
    }

    function chapterOffset(page: number) {
      return page ? start + step * (page - 0.5 + threshold) : 0
    }

    function select(page: number) {
      // The final forward turn rewinds the album. Ordinary page scrolling
      // always continues to Flex, so replay never traps the visitor.
      const replay = page > last
      const next = replay ? 1 : clamp(page, last)
      const restoreFocus = container.contains(document.activeElement) || document.activeElement === document.body
      go(next)
      if (step) {
        scrollGoal = chapterOffset(next)
        window.scrollTo({
          top: scrollGoal,
          behavior: replay || motion.matches || Math.abs(page - position) > 1.5 ? 'instant' : 'smooth',
        })
      }
      if (restoreFocus)
        requestAnimationFrame(() => {
          if (!container.isConnected || next !== target) return
          if (!next) openButton.current?.focus({ preventScroll: true })
          else if (
            !reader.current?.contains(document.activeElement) ||
            document.activeElement?.matches(':disabled')
          ) {
            reader.current?.focus({ preventScroll: true })
          }
        })
    }
    navigate.current = select

    function onDown(event: PointerEvent) {
      if (event.button !== 0 || !event.isPrimary) return
      cancelAnimationFrame(frame)
      frame = 0
      drag = { x: event.clientX, y: event.clientY, start: position, id: event.pointerId, moved: false }
      pivot.setPointerCapture(event.pointerId)
    }

    function onMove(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return
      const distance = drag.x - event.clientX
      if (!drag.moved && Math.abs(distance) < 6) return
      drag.moved = true
      if (motion.matches) return
      const span = drag.start < 1 ? width * zoom * 0.52 : width * 0.67
      move(clamp(drag.start + Math.max(-1, Math.min(1, distance / span)), last))
    }

    function onUp(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return
      const startDrag = drag
      drag = null
      if (
        event.type === 'pointercancel' ||
        Math.abs(event.clientY - startDrag.y) > Math.abs(event.clientX - startDrag.x) + 10
      ) {
        go(step ? scrollPage() : target)
        return
      }
      const distance = startDrag.x - event.clientX
      if (startDrag.moved) {
        const direction = Math.abs(distance) > Math.min(64, width * 0.13) ? Math.sign(distance) : 0
        select(Math.round(startDrag.start) + direction)
      } else {
        const forward = target === 0 || event.clientX > stage.getBoundingClientRect().left + stage.offsetWidth / 2
        select(target + (forward ? 1 : -1))
      }
    }

    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Escape') return
      if (event.target !== document.body && !container.contains(event.target as Node)) return
      const bounds = stage.getBoundingClientRect()
      if (bounds.bottom < window.innerHeight / 2 || bounds.top > window.innerHeight / 2) return
      if (event.key === 'ArrowLeft') select(target - 1)
      else if (event.key === 'ArrowRight') select(target + 1)
      else if (event.key === 'Escape' && target) select(0)
      else return
      event.preventDefault()
    }

    measure()
    const visibility = new IntersectionObserver(
      ([entry]) => {
        stage.toggleAttribute('data-visible', entry.isIntersecting)
        if (!entry.isIntersecting) sound.stop('album', 0.08)
      },
      { threshold: 0.25 },
    )
    visibility.observe(stage)
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    observer.observe(dock.current!)
    motion.addEventListener('change', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', interruptScroll, { passive: true })
    window.addEventListener('pointerdown', interruptScroll, true)
    window.addEventListener('keydown', interruptScroll, true)
    window.addEventListener('keydown', onKey)
    pivot.addEventListener('pointerdown', onDown)
    pivot.addEventListener('pointermove', onMove)
    pivot.addEventListener('pointerup', onUp)
    pivot.addEventListener('pointercancel', onUp)
    return () => {
      cancelAnimationFrame(frame)
      dispose()
      visibility.disconnect()
      observer.disconnect()
      motion.removeEventListener('change', measure)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', interruptScroll)
      window.removeEventListener('pointerdown', interruptScroll, true)
      window.removeEventListener('keydown', interruptScroll, true)
      window.removeEventListener('keydown', onKey)
      pivot.removeEventListener('pointerdown', onDown)
      pivot.removeEventListener('pointermove', onMove)
      pivot.removeEventListener('pointerup', onUp)
      pivot.removeEventListener('pointercancel', onUp)
    }
  }, [sound, ta])

  const current = chapters[visibleChapter - 1]![language]
  return (
    <section
      className="album-journey"
      style={{ '--chapters': last } as CSSProperties}
      ref={runway}
      aria-label={t('The Thangam family album', 'தங்கம் குடும்ப ஆல்பம்')}
    >
      <div className="premium-hero" ref={scene}>
        <div className="page-width premium-hero-grid" inert={Boolean(chapter)}>
          {children(() => navigate.current(1))}
          <div className="album-intro">
            <div ref={dock} className="album-dock" />
            <button
              type="button"
              ref={openButton}
              onClick={() => navigate.current(1)}
              className="album-open-button"
              aria-controls="album-spread"
            >
              <BookOpen size={16} strokeWidth={1.35} /> {t('Turn the first page', 'முதல் பக்கத்தைத் திறக்க')}{' '}
              <ArrowRight size={16} strokeWidth={1.35} />
            </button>
            <span className="album-scroll-hint">
              {t(`or scroll through all ${last} chapters`, `${last} அத்தியாயங்களையும் காண கீழே நகர்த்துங்கள்`)}
            </span>
          </div>
        </div>
        <div className="album-book is-closed" ref={book} aria-hidden="true">
          <div className="album-flight">
            <canvas ref={canvas} />
            <div className="album-glint" />
          </div>
        </div>
        <div
          className="album-reader"
          id="album-spread"
          role="group"
          aria-label={t('Album navigation', 'ஆல்பத்தைப் புரட்ட')}
          ref={reader}
          tabIndex={-1}
          inert={!chapter}
        >
          <div className="album-reader-top page-width">
            <span>
              {t('Thangam', 'தங்கம்')} <i /> {t('A family story', 'ஒரு குடும்பக் கதை')}
            </span>
            <button
              type="button"
              onClick={() => navigate.current(0)}
              aria-label={t('Close the album', 'ஆல்பத்தை மூடுக')}
            >
              {t('Close', 'மூடுக')} <X size={16} strokeWidth={1.4} />
            </button>
          </div>
          <p key={current.name} className="album-quote" aria-hidden="true">
            {current.caption.join(' ')}
          </p>
          <div className="album-reader-bottom">
            <div className="album-controls">
              {/* A scroll can start another turn before the click lands.
                  Navigate relative to the spread the reader can actually see. */}
              <button
                type="button"
                onClick={() => navigate.current(visibleChapter - 1)}
                className="album-direction"
                aria-label={
                  visibleChapter === 1
                    ? t('Return to album cover', 'அட்டைக்குத் திரும்ப')
                    : t('Previous album chapter', 'முந்தைய பக்கம்')
                }
              >
                <ArrowLeft size={20} strokeWidth={1.3} />
              </button>
              <div className="album-current" aria-live="polite" aria-atomic="true">
                <div key={visibleChapter}>
                  <span>
                    0{visibleChapter} &nbsp; / &nbsp; 0{last}
                  </span>
                  <p>{current.name}</p>
                  <span className="sr-only">
                    {current.title.join(' ')} {current.caption.join(' ')} {current.alt}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate.current(visibleChapter + 1)}
                className="album-direction"
                aria-label={
                  visibleChapter === last
                    ? t('Replay from the wedding', 'திருமணத்திலிருந்து மீண்டும் பார்க்க')
                    : t('Next album chapter', 'அடுத்த பக்கம்')
                }
              >
                {visibleChapter === last ? (
                  <RotateCcw size={19} strokeWidth={1.4} />
                ) : (
                  <ArrowRight size={20} strokeWidth={1.3} />
                )}
              </button>
            </div>
            <div className="album-index" aria-label={t('Choose a chapter', 'பக்கத்தைத் தேர்ந்தெடுக்க')} role="group">
              {chapters.map((item, i) => (
                <button
                  type="button"
                  key={item.photo}
                  aria-label={item[language].name}
                  title={item[language].name}
                  aria-current={visibleChapter === i + 1 ? 'step' : undefined}
                  onClick={() => navigate.current(i + 1)}
                />
              ))}
            </div>
            <a href="#flex" className="album-skip">
              {t('Explore Thangam Flex', 'தங்கம் ஃப்ளெக்ஸ்')} <ArrowDown size={13} />
            </a>
          </div>
          <span className="album-credit">{t('Story illustrated with AI', 'AI உதவியுடன் உருவான படங்கள்')}</span>
        </div>
      </div>
    </section>
  )
}
