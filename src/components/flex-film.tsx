import { useLocale } from '@/lib/locale'
import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { business } from '@/lib/business'
import { useStorySound } from './story-sound'

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const fps = 24

// Stretch the fast first second of the feed across the opening fifth of the
// scroll. The source settles on the finished portrait at 8.25 seconds.
function printFrame(progress: number) {
  const travel = clamp(progress / 0.94)
  const seconds = 8.25 * travel - 4.6 * travel * (1 - travel) ** 3
  return Math.round(seconds * fps)
}

function fade(from: number, to: number, progress: number) {
  const t = clamp((progress - from) / (to - from))
  return t * t * (3 - 2 * t)
}

export function FlexFilm() {
  const { t } = useLocale()
  const enquiry = encodeURIComponent(
    t(
      'Hello Thangam Flex, I’d like a quote for a flex banner.',
      'வணக்கம் தங்கம் ஃப்ளெக்ஸ், ஒரு பேனர் அச்சிடுவதற்கான கட்டணம் அறிய விரும்புகிறேன்.',
    ),
  )
  const sound = useStorySound()
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const section = track.current!
    const scene = stage.current!
    const film = video.current!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    let raf = 0
    let previous = 0
    let progress = 0
    let target = 0
    let requested = 0
    let sent = -1
    let near = false
    let failed = false
    let onStage = false

    function leaveStage() {
      onStage = false
      sound.stop('press', 0.12)
      sound.stadium(false)
    }

    // Let a seek finish before sending the most recent position to the decoder.
    function seek() {
      if (film.readyState < 1 || film.seeking || sent === requested) return
      sent = requested
      film.currentTime = (requested + 0.5) / fps
    }

    function draw() {
      // The last printed frame becomes the physical poster. Let the studio
      // disappear before the floods come up, then hold the finished view.
      const time = (name: string, start: number, end: number) =>
        scene.style.setProperty(name, String(fade(start, end, progress)))
      scene.style.setProperty('--intro', String(1 - fade(0.01, 0.1, progress)))
      time('--paper', 0.51, 0.56)
      time('--exit', 0.56, 0.66)
      time('--lift', 0.57, 0.83)
      time('--lights', 0.62, 0.79)
      time('--outro', 0.79, 0.9)
      time('--celebrate', 0.71, 1)
      scene.toggleAttribute('data-quote', progress >= 0.84)
      requested = printFrame(progress / 0.53)
      seek()
    }

    function animate(now: number) {
      const delta = previous ? Math.min(now - previous, 64) : 16
      previous = now
      const oldFrame = requested
      progress += (target - progress) * (1 - Math.exp(-delta / 78))
      if (Math.abs(target - progress) < 0.0005) progress = target
      draw()
      if (onStage) {
        // Let the motor follow the film, including in reverse. The gap
        // between the light thresholds prevents repeated applause on jitter.
        if (requested !== oldFrame) sound.print(requested - oldFrame)
        if (progress >= 0.69) sound.stadium(true)
        else if (progress < 0.6) sound.stadium(false)
      }
      raf = progress === target ? 0 : requestAnimationFrame(animate)
      if (!raf) previous = 0
    }

    function measure() {
      if (!near) return
      const bounds = section.getBoundingClientRect()
      const range = bounds.height - scene.offsetHeight
      section.toggleAttribute('data-in-view', bounds.top < window.innerHeight && bounds.bottom > 0)
      if (range <= 0 || failed || reduce.matches || saveData) return
      const centre = window.innerHeight / 2
      if (bounds.top < centre && bounds.bottom > centre) onStage = true
      else if (onStage) leaveStage()
      target = clamp(-bounds.top / range)
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
        // Arrive at the correct end even after a large anchor or keyboard jump.
        if (progress !== target) {
          progress = target
          draw()
        }
      } else if (!raf && target !== progress) {
        raf = requestAnimationFrame(animate)
      }
    }

    function configure() {
      const still = reduce.matches || saveData || failed
      section.toggleAttribute('data-still', Boolean(still))
      if (still) {
        leaveStage()
        cancelAnimationFrame(raf)
        raf = previous = 0
      } else if (near) {
        if (!film.hasAttribute('src')) {
          film.src = '/films/flex-bridal.mp4'
          film.load()
        }
        if (section.getBoundingClientRect().bottom < 0) progress = 1
        draw()
      }
      measure()
    }

    function showStill() {
      failed = true
      configure()
    }

    const proximity = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting
        if (near) configure()
        else {
          leaveStage()
          section.removeAttribute('data-in-view')
        }
      },
      { rootMargin: '1200px 0px' },
    )
    const resize = new ResizeObserver(measure)
    resize.observe(scene)
    resize.observe(section)
    proximity.observe(section)
    film.addEventListener('loadedmetadata', seek)
    film.addEventListener('seeked', seek)
    film.addEventListener('error', showStill)
    window.addEventListener('scroll', measure, { passive: true })
    reduce.addEventListener('change', configure)
    configure()
    return () => {
      leaveStage()
      cancelAnimationFrame(raf)
      proximity.disconnect()
      resize.disconnect()
      film.removeEventListener('loadedmetadata', seek)
      film.removeEventListener('seeked', seek)
      film.removeEventListener('error', showStill)
      window.removeEventListener('scroll', measure)
      reduce.removeEventListener('change', configure)
    }
  }, [sound])

  function showQuote() {
    // Tab navigation can reach the link before its visual reveal.
    const section = track.current!
    const remaining = section.getBoundingClientRect().bottom - stage.current!.offsetHeight
    if (remaining > 0 && !section.hasAttribute('data-still') && !stage.current!.hasAttribute('data-quote')) {
      window.scrollBy({ top: remaining, behavior: 'instant' })
    }
  }

  return (
    <section ref={track} id="flex" className="flex-film" aria-labelledby="flex-title">
      <div ref={stage} className="flex-stage">
        <div className="flex-print">
          <video
            ref={video}
            muted
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            preload="auto"
            poster="/films/flex-bridal-start.jpg"
            aria-hidden="true"
          />
        </div>
        <div className="flex-ground" aria-hidden="true">
          <img src="/story/turf.webp" width="1672" height="941" alt="" loading="lazy" />
          <span className="beam beam-left" />
          <span className="beam beam-right" />
        </div>
        <div
          className="flex-billboard"
          role="img"
          aria-label={t(
            'The freshly printed bridal portrait takes centre stage under the floodlights on a stadium pitch.',
            'மைதானத்தின் ஒளிவிளக்குகளில் ஜொலிக்கும் மணப்பெண்ணின் பிரம்மாண்ட பேனர்.',
          )}
        >
          <div className="flex-poster" />
        </div>
        <div className="page-width flex-intro">
          <div>
            <p className="eyebrow">{t('From the album to the big stage', 'ஆல்பத்திலிருந்து மைதானத்துக்கு')}</p>
            <h2 id="flex-title" className="section-title">
              {t('Thangam ', 'தங்கம் ')}
              <em>{t('Flex.', 'ஃப்ளெக்ஸ்.')}</em>
            </h2>
          </div>
          <span aria-hidden="true">
            {t('Scroll to print', 'அச்சிடக் கீழே நகர்த்துங்கள்')} <ArrowDown size={19} strokeWidth={1.25} />
          </span>
        </div>
        <div className="page-width flex-outro">
          <p className="section-title">
            {t('Your star.', 'உங்கள் நட்சத்திரம்.')} <em>{t('In lights.', 'ஒளிவெள்ளத்தில்.')}</em>
          </p>
          <div>
            <p className="section-copy">
              {t(
                'Imagine her walking in and seeing the whole ground lit up for her. One photograph, printed larger than life.',
                'அவள் உள்ளே வருகிறாள். மைதானம் முழுக்க ஒளிவெள்ளம். நடுவில் அவளது படம் பிரம்மாண்டமான ஃப்ளெக்ஸ் பேனரில்!',
              )}
            </p>
            <a
              className="text-link text-gold"
              onFocus={showQuote}
              href={business.whatsapp ? `${business.whatsapp}?text=${enquiry}` : '#contact'}
              target={business.whatsapp ? '_blank' : undefined}
              rel="noreferrer"
            >
              {t('Plan a surprise banner', 'பேனர் பற்றி விசாரிக்க')} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
