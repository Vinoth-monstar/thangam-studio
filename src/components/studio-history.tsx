import { useLocale } from '@/lib/locale'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { business } from '@/lib/business'
import { useStorySound } from './story-sound'

// The equipment is representative. The portraits follow one illustrated
// family rather than presenting the scenes as historical customer work.
const englishEras = [
  {
    year: business.since,
    format: '120 roll film',
    camera: 'Twin-lens reflex',
    model: 'Ricohflex VI',
    source: 'https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera/cameralist/flexVI.html',
    title: 'Stand still,',
    detail: 'please.',
    story:
      'The year Thangam opened in Mannargudi. Two newlyweds stand shoulder to shoulder, trying very hard to keep a straight face.',
    pose: 'The formal portrait',
    alt: 'A young Tamil couple stand to attention in a black-and-white studio portrait.',
  },
  {
    year: '1986',
    format: '35 mm film',
    camera: 'Film SLR',
    model: 'Canon AE-1',
    source: 'https://global.canon/en/c-museum/product/film93.html',
    title: 'Just a little',
    detail: 'smile.',
    story:
      'This time there are four of them. Amma takes the cane chair. The children tuck in beside her, and a smile slips through.',
    pose: 'The family sitting',
    alt: 'The same couple pose with their two children against a painted backdrop in soft colour.',
  },
  {
    year: '2005',
    format: 'Digital capture',
    camera: 'Digital SLR',
    model: 'Canon EOS 5D',
    source: 'https://global.canon/en/c-museum/product/dslr791.html',
    title: 'Look at',
    detail: 'Amma.',
    story:
      'The little girl beside Amma’s chair is a bride now. Amma straightens her garland and they both start laughing.',
    pose: 'Between the poses',
    alt: 'The parents and their grown daughter share a laugh as her mother adjusts the wedding garland.',
  },
  {
    year: '2020',
    format: 'Digital + AI',
    camera: 'Mirrorless',
    model: 'Canon EOS R5',
    source: 'https://global.canon/en/c-museum/product/dslr894.html',
    title: 'No one said',
    detail: 'pose.',
    story:
      'A granddaughter sneaks up behind Paati for a hug. The camera follows their faces. Neither of them looks our way.',
    pose: 'The unplanned frame',
    alt: 'In the courtyard the granddaughter hugs her silver-haired grandmother from behind. They laugh together.',
  },
  {
    year: '2027',
    format: 'Front camera',
    camera: 'Smartphone',
    title: 'Closer,',
    detail: 'Paati!',
    story:
      'Her granddaughter holds the phone at arm’s length. Thatha brings their first portrait. This time, Paati has a pose of her own.',
    pose: 'The family selfie',
    alt: 'A granddaughter takes a selfie with her grandparents, who hold their first black-and-white portrait.',
  },
]

const tamilEras = [
  {
    format: '120 ஃபிலிம்',
    camera: 'இரட்டை லென்ஸ்',
    title: 'அசையாமல்',
    detail: 'நில்லுங்க!',
    story: 'மன்னார்குடியில் தங்கம் தொடங்கிய ஆண்டு. புதுமணத் தம்பதி தோளோடு தோள் நின்று சிரிப்பை அடக்க முயல்கிறார்கள்.',
    pose: 'முதல் படம்',
    alt: 'கருப்பு வெள்ளைப் படத்தில் நேராக நிற்கும் இளம் தம்பதி.',
  },
  {
    format: '35 மிமீ ஃபிலிம்',
    camera: 'ஃபிலிம் SLR',
    title: 'இப்போது',
    detail: 'நால்வர்.',
    story: 'பிரம்பு நாற்காலியில் அம்மா. இருபுறமும் ஒட்டிக்கொண்டு குழந்தைகள். இந்த முறை சிரிப்பை அடக்க முடியவில்லை.',
    pose: 'குடும்பப் படம்',
    alt: 'வண்ணத் திரைக்கு முன்னால் இரு குழந்தைகளுடன் அதே தம்பதி.',
  },
  {
    format: 'டிஜிட்டல்',
    camera: 'டிஜிட்டல் SLR',
    title: 'மாலை',
    detail: 'சரியா?',
    story: 'அம்மா அருகில் நின்ற சிறுமிதான் இன்றைய மணப்பெண். அம்மா மாலையைச் சரி செய்ய, இருவருக்கும் சிரிப்பு வருகிறது.',
    pose: 'இயல்பான சிரிப்பு',
    alt: 'மணமகளின் மாலையை அம்மா சரிசெய்யும்போது சிரிக்கும் குடும்பம்.',
  },
  {
    format: 'டிஜிட்டல் + AI',
    camera: 'மிரர்லெஸ்',
    title: 'பாட்டிக்கு',
    detail: 'ஒரு கட்டிப்பிடி.',
    story: 'முற்றத்தில் நிற்கும் பாட்டியைத் திடீரெனப் பின்னாலிருந்து அணைக்கிறாள் பேத்தி. கேமராவை இருவரும் மறந்தே போனார்கள்.',
    pose: 'எதிர்பாராத தருணம்',
    alt: 'நரைத்த முடியுடன் நிற்கும் பாட்டியைப் பின்னாலிருந்து அணைக்கும் பேத்தி.',
  },
  {
    format: 'முன் கேமரா',
    camera: 'ஸ்மார்ட்போன்',
    title: 'பக்கத்தில்',
    detail: 'வாங்க பாட்டி!',
    story: 'பேத்தி கைபேசியை நீட்டுகிறாள். தாத்தா முதல் படத்தைக் காட்டுகிறார். இம்முறை பாட்டியே போஸ் கொடுக்கிறார்!',
    pose: 'குடும்ப செல்ஃபி',
    alt: 'முதல் கருப்பு வெள்ளைப் படத்தைக் கையில் வைத்திருக்கும் தாத்தா பாட்டியுடன் பேத்தியின் செல்ஃபி.',
  },
].map((text, i) => ({ ...englishEras[i]!, ...text }))

const last = englishEras.length - 1
const clamp = (i: number) => Math.max(0, Math.min(last, i))
const frame = (index: number) => String(index + 1).padStart(2, '0')

// Each blade shares a curved edge with its neighbour. The opening is
// animated independently of the print so the image changes under cover.
function Shutter() {
  return (
    <div className="portrait-shutter" aria-hidden="true">
      <svg viewBox="-100 -100 200 200" fill="none">
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 45})`}
            d="M0 0 Q53 -9 132 0 L93.34 93.34 Q43.84 31.11 0 0Z"
            fill={i % 2 ? '#171614' : '#1c1b18'}
            stroke="#847356"
            strokeWidth=".25"
          />
        ))}
      </svg>
    </div>
  )
}

export function StudioHistory() {
  const { t, ta } = useLocale()
  const eras = ta ? tamilEras : englishEras
  const sound = useStorySound()
  const [{ current, previous }, setTake] = useState({ current: 0, previous: 0 })
  const section = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const touch = useRef<HTMLElement>(null)
  const drag = useRef<{ x: number; y: number; id: number } | null>(null)
  const nav = useRef<HTMLDivElement>(null)
  const choose = useRef<(i: number) => void>(() => {})

  useEffect(() => {
    const track = section.current!
    const stage = scene.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const range = () => track.offsetHeight - stage.offsetHeight
    let selected = 0
    function show(i: number) {
      if (i === selected) return
      const bounds = stage.getBoundingClientRect()
      if (bounds.top < window.innerHeight * 0.6 && bounds.bottom > window.innerHeight * 0.4) {
        sound.capture(i, motion.matches)
      }
      setTake({ current: i, previous: selected })
      selected = i
    }
    function read() {
      const length = range()
      if (length <= 0) return
      const progress = (-track.getBoundingClientRect().top / length) * eras.length
      // A small dead band prevents a trackpad settling on a boundary
      // from firing the shutter twice in opposite directions.
      if (progress < selected - 0.035 || progress > selected + 1.035) {
        show(clamp(Math.floor(progress)))
      }
    }
    choose.current = (i) => {
      const next = clamp(i)
      show(next)
      if (range() <= 0) return
      const top = window.scrollY + track.getBoundingClientRect().top + (range() * (next + 0.5)) / eras.length
      window.scrollTo({ top, behavior: 'instant' })
    }
    let warmed = false
    const visibility = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-visible', entry.isIntersecting)
        if (entry.target === stage && !entry.isIntersecting) sound.stop('camera')
        // The first four eras share two image sheets. Warm the final pair
        // when the timeline arrives, well after the album and film load.
        if (entry.target === stage && entry.isIntersecting && !warmed) {
          warmed = true
          for (const file of ['phone-art', 'selfie-era']) {
            const image = new Image()
            image.fetchPriority = 'low'
            image.src = `/story/${file}.webp`
          }
        }
      }
    })
    visibility.observe(stage)
    visibility.observe(touch.current!)
    const observer = new ResizeObserver(read)
    observer.observe(track)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => {
      visibility.disconnect()
      observer.disconnect()
      window.removeEventListener('scroll', read)
    }
  }, [sound])

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const to = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last }[event.key]
    if (to === undefined || event.altKey || event.ctrlKey || event.metaKey) return
    event.preventDefault()
    choose.current(to)
    nav.current?.querySelectorAll('button')[clamp(to)]?.focus({ preventScroll: true })
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest('a')) return
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (!start || start.id !== event.pointerId) return
    drag.current = null
    const dx = start.x - event.clientX
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(start.y - event.clientY) * 1.3) {
      choose.current(current + Math.sign(dx))
    }
  }

  const direction = current > previous ? 1 : -1
  const changing = previous !== current
  const era = eras[current]!
  const layers = changing ? [previous, current] : [current]
  const style = {
    '--travel': direction,
    '--selected': current,
    '--count': eras.length,
  } as CSSProperties

  return (
    <>
      <section
        id="studio"
        ref={section}
        className="studio-history"
        aria-label={t('Our story since 1971', '1971 முதல் எங்கள் கதை')}
        style={style}
      >
        <div className="history-stage" ref={scene}>
          <div className="page-width history-layout">
            <div className="history-heading">
              <p className="eyebrow">{t('Thangam Studio · Through the years', 'தங்கம் · காலப் பயணம்')}</p>
              <a href="#our-touch">
                {t('Our personal touch', 'எங்கள் தனித்துவம்')} <ArrowDown size={14} />
              </a>
            </div>
            <div
              className="era-spread"
              onPointerDown={startSwipe}
              onPointerUp={finishSwipe}
              onPointerCancel={() => {
                drag.current = null
              }}
            >
              <figure className="era-camera">
                <div className="era-instrument" aria-hidden="true">
                  <div className="lens-dial" />
                  {layers.map((i) => (
                    <div
                      key={i}
                      className={`camera-art camera-${i} ${!changing ? '' : i === current ? 'arriving' : 'departing'}`}
                    />
                  ))}
                </div>
                <figcaption key={era.year}>
                  <span>{era.camera}</span>
                  {era.source ? (
                    <a href={era.source} target="_blank" rel="noreferrer">
                      {t('Era example ·', 'அன்றைய மாடல் ·')} {era.model} <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <small>{t('Front-facing camera', 'முன்பக்கக் கேமரா')}</small>
                  )}
                </figcaption>
              </figure>

              <div className="era-words" aria-live="polite" aria-atomic="true">
                <div className="era-date" aria-hidden="true">
                  {era.year.split('').map((digit, i) => (
                    <span key={i} className="year-window">
                      <span className="year-wheel" style={{ '--digit': digit } as CSSProperties}>
                        {'0123456789'.split('').map((n) => (
                          <span key={n}>{n}</span>
                        ))}
                      </span>
                    </span>
                  ))}
                </div>
                <div className="era-story" key={era.year}>
                  <h2 className="section-title">
                    <span className="sr-only">{era.year}. </span>
                    {era.title} <em>{era.detail}</em>
                  </h2>
                  <p className="section-copy">{era.story}</p>
                </div>
              </div>

              <figure className="era-print">
                <div className="portrait-mount">
                  <div className="portrait-film" role="img" aria-label={era.alt}>
                    {layers.map((i) => (
                      <div
                        key={i}
                        className={`portrait-frame portrait-${i} ${!changing ? '' : i === current ? 'arriving' : 'departing'}`}
                      />
                    ))}
                    {changing && <Shutter key={current} />}
                  </div>
                </div>
                <figcaption key={era.pose}>
                  <span>{frame(current)}</span>
                  <i />
                  {era.pose}
                </figcaption>
              </figure>
            </div>

            <div className="history-navigation" onKeyDown={onKey}>
              <button
                type="button"
                className="era-arrow"
                disabled={!current}
                onClick={() => choose.current(current - 1)}
                aria-label={t('Previous era', 'முந்தைய காலம்')}
              >
                <ArrowLeft size={20} strokeWidth={1.35} />
              </button>
              <div
                className="era-controls"
                ref={nav}
                role="group"
                aria-label={t('Visit a camera era', 'காலத்தைத் தேர்ந்தெடுக்க')}
              >
                <div className="era-ruler" aria-hidden="true">
                  <span />
                </div>
                {eras.map((item, i) => (
                  <button
                    key={item.year}
                    onClick={() => choose.current(i)}
                    type="button"
                    aria-pressed={i === current}
                    aria-label={item.year + ' · ' + item.format}
                  >
                    <span>{item.year}</span>
                    <small>{item.format}</small>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="era-arrow"
                disabled={current === last}
                onClick={() => choose.current(current + 1)}
                aria-label={t('Next era', 'அடுத்த காலம்')}
              >
                <ArrowRight size={20} strokeWidth={1.35} />
              </button>
            </div>
            <p className="history-credit">
              {t('An illustrated family story', 'ஒரு குடும்பக் கதை')} <i /> {t('AI portraits', 'AI படங்கள்')}
            </p>
          </div>
        </div>
      </section>

      <section ref={touch} className="personal-touch" id="our-touch" aria-labelledby="touch-heading">
        <div className="page-width touch-layout">
          <div
            className="then-now"
            aria-label={t(
              'The couple at their wedding and celebrating with their granddaughter at sixty',
              'திருமண நாளிலும் அறுபதாம் கல்யாணத்தில் பேத்தியுடனும் அதே தம்பதி',
            )}
          >
            <figure className="then-print">
              <div />
              <figcaption>{t('Day one', 'முதல் நாள்')}</figcaption>
            </figure>
            <figure className="now-print">
              <div />
              <figcaption>{t('Together at sixty', 'அறுபதிலும் இணைந்து')}</figcaption>
            </figure>
            <span>{t('From our illustrated family album', 'எங்கள் குடும்பக் கதையிலிருந்து')}</span>
          </div>
          <div className="touch-copy scroll-reveal">
            <p className="eyebrow">{t('The Thangam touch', 'தங்கத்தின் தனித்துவம்')}</p>
            <h2 id="touch-heading" className="section-title">
              {t('AI can draw a smile.', 'AI சிரிப்பை வரையும்.')}
              <br />
              <em>{t('We wait for hers.', 'நாங்கள் காத்திருப்போம்.')}</em>
            </h2>
            <p className="section-copy">
              {t(
                'An AI portrait can look beautiful at first glance. It can’t tell you what Appa whispered under the wedding garlands, or why Amma still laughs when he says it.',
                'AI உருவாக்கும் படம் பார்க்க அழகாக இருக்கும். ஆனால் மணமேடையில் அப்பா என்ன கிசுகிசுத்தார், இன்றும் அதைக் கேட்டு அம்மா ஏன் சிரிக்கிறாள் என்று அதற்குத் தெரியாது.',
              )}
            </p>
            <p className="section-copy">
              {t(
                'Before we pick up a camera, we ask about your people. We plan the shoot around them, wait for the real laugh and help you choose the frame that feels like home.',
                'கேமராவைக் கையில் எடுக்கும் முன் உங்கள் குடும்பத்தைப் பற்றிக் கேட்கிறோம். அவர்களுக்கு வசதியாகப் படப்பிடிப்பை அமைத்து, அந்த இயல்பான சிரிப்புக்காகக் காத்திருக்கிறோம். உங்களுக்குப் பிடித்த படத்தைச் சேர்ந்து தேர்ந்தெடுக்கிறோம்.',
              )}
            </p>
            <p className="touch-tamil" lang="ta">
              காலங்கள் மாறினாலும்… நினைவுகள் என்றும் மாறாது!
            </p>
            <a className="text-link text-gold" href="#contact">
              {t('Tell us your family’s story', 'உங்கள் குடும்பக் கதையைச் சொல்லுங்கள்')} <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
